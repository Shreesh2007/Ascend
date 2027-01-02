import { createClient, type Session, type SupabaseClient, type User } from "@supabase/supabase-js";
import { db } from "./db";
import { fingerprint, normalizeSnapshot, recordCount, tableNames, validateSnapshotReferences, type TableName, type WorkspaceSnapshot } from "./syncContract";


const url = import.meta.env.VITE_SUPABASE_URL as string | undefined;
const key = import.meta.env.VITE_SUPABASE_ANON_KEY as string | undefined;

export const supabase: SupabaseClient | null = url && key ? createClient(url, key, {
  auth: { persistSession: true, autoRefreshToken: true, detectSessionInUrl: true }
}) : null;

export const cloudStatus = supabase
  ? "Supabase credentials configured"
  : "Local-only — add Supabase credentials to enable cloud sync";

type RemoteSnapshot = { user_id: string; data: WorkspaceSnapshot; revision: number; updated_at: string };
type SyncMetadata = { userId: string; revision: number; localFingerprint: string; syncedAt: string };
export type SyncResult =
  | { status: "synced"; revision: number; direction: "uploaded" | "downloaded" | "unchanged" }
  | { status: "first-sync"; localRecords: number; cloudRecords: number; revision: number }
  | { status: "conflict"; localChanged: boolean; cloudChanged: boolean; revision: number }
  | { status: "not-configured" }
  | { status: "signed-out" };

function clientOrThrow(): SupabaseClient {
  if (!supabase) throw new Error("Add your Supabase project URL and anon key to .env.local first.");
  return supabase;
}

export async function getSession(): Promise<Session | null> {
  if (!supabase) return null;
  const { data, error } = await supabase.auth.getSession();
  if (error) throw error;
  return data.session;
}

export async function signIn(email: string, password: string): Promise<User> {
  const client = clientOrThrow();
  const { data, error } = await client.auth.signInWithPassword({ email, password });
  if (error) throw error;
  if (!data.user) throw new Error("Supabase did not return an authenticated user.");
  return data.user;
}

export async function signUp(email: string, password: string): Promise<{ user: User | null; needsEmailConfirmation: boolean }> {
  const client = clientOrThrow();
  const { data, error } = await client.auth.signUp({ email, password });
  if (error) throw error;
  return { user: data.user, needsEmailConfirmation: !data.session };
}

export async function signOut(): Promise<void> {
  const client = clientOrThrow();
  const { error } = await client.auth.signOut();
  if (error) throw error;
}

export async function updateAccountEmail(email: string): Promise<void> {
  const client = clientOrThrow();
  const { data: sessionData, error: sessionError } = await client.auth.getSession();
  if (sessionError) throw sessionError;
  if (!sessionData.session) throw new Error("Sign in before changing your email.");
  const { error } = await client.auth.updateUser({ email });
  if (error) throw error;
}

export async function updateAccountPassword(password: string): Promise<void> {
  const client = clientOrThrow();
  const { data: sessionData, error: sessionError } = await client.auth.getSession();
  if (sessionError) throw sessionError;
  if (!sessionData.session) throw new Error("Sign in before changing your password.");
  const { error } = await client.auth.updateUser({ password });
  if (error) throw error;
}

async function readLocalSnapshot(): Promise<WorkspaceSnapshot> {
  const tables = {} as Record<TableName, unknown[]>;
  for (const name of tableNames) {
    const table = (db as unknown as Record<TableName, { toArray: () => Promise<unknown[]> }>)[name];
    tables[name] = await table.toArray();
  }
  // Personal reflections are intentionally excluded from cloud sync by default.
  // They remain on this device even when another device's workspace is restored.
  tables.reflections = [];
  return { app: "ASCEND", schemaVersion: 2, createdAt: new Date().toISOString(), tables };
}

async function replaceLocalSnapshot(snapshot: WorkspaceSnapshot, expectedLocalFingerprint?: string): Promise<void> {
  snapshot = normalizeSnapshot(snapshot);
  validateSnapshotReferences(snapshot);
  await db.transaction("rw", [db.academicCourses, db.academicUnits, db.academicTopics, db.tasks, db.subjects,
    db.projects, db.skills, db.habits, db.habitLogs, db.reflections, db.dailyNotes, db.weeklyGoals,
    db.roadmapItems, db.projectMilestones, db.studySessions, db.academicAssessments, db.problems], async () => {
    // A download is destructive to the local workspace. Re-check inside the
    // write transaction so edits made while the network request was in flight
    // cannot be silently replaced by a stale cloud snapshot.
    if (expectedLocalFingerprint !== undefined) {
      const current = await readLocalSnapshot();
      if (fingerprint(current) !== expectedLocalFingerprint) {
        throw new Error("Local data changed while cloud sync was running. Nothing was replaced; run sync again to review the latest state.");
      }
    }
    for (const name of tableNames) {
      const table = (db as unknown as Record<TableName, { clear: () => Promise<void>; bulkPut: (records: unknown[]) => Promise<unknown> }>)[name];
      if (name === "reflections") continue;
      await table.clear();
      await table.bulkPut(snapshot.tables[name]);
    }
  });
}

async function getRemote(userId: string): Promise<RemoteSnapshot | null> {
  const client = clientOrThrow();
  const { data, error } = await client.from("workspace_snapshots").select("user_id,data,revision,updated_at").eq("user_id", userId).maybeSingle();
  if (error) throw error;
  if (!data) return null;
  const remote = data as RemoteSnapshot;
  remote.data = normalizeSnapshot(remote.data);
  return remote;
}

async function writeRemote(snapshot: WorkspaceSnapshot, expectedRevision: number): Promise<number> {
  const client = clientOrThrow();
  const { data, error } = await client.rpc("save_workspace_snapshot", {
    p_data: snapshot,
    p_expected_revision: expectedRevision
  });
  if (error) {
    if (error.message.toLowerCase().includes("revision_conflict")) throw new Error("The cloud workspace changed on another device. Refresh the cloud status before trying again.");
    throw error;
  }
  const result = data as { revision?: number } | null;
  if (!result || typeof result.revision !== "number") throw new Error("Cloud save completed without a valid revision response.");
  return result.revision;
}

async function saveMetadata(userId: string, revision: number, localFingerprint: string): Promise<void> {
  await db.syncMetadata.put({ userId, revision, localFingerprint, syncedAt: new Date().toISOString() } satisfies SyncMetadata);
}

export async function inspectSync(): Promise<SyncResult> {
  if (!supabase) return { status: "not-configured" };
  const session = await getSession();
  if (!session?.user) return { status: "signed-out" };
  const [local, remote, metadata] = await Promise.all([
    readLocalSnapshot(), getRemote(session.user.id), db.syncMetadata.get(session.user.id)
  ]);
  const localCount = recordCount(local);
  const cloudCount = remote ? recordCount(remote.data) : 0;
  if (!remote) return { status: "first-sync", localRecords: localCount, cloudRecords: 0, revision: 0 };
  if (!metadata) return { status: "first-sync", localRecords: localCount, cloudRecords: cloudCount, revision: remote.revision };
  const localChanged = fingerprint(local) !== metadata.localFingerprint;
  const cloudChanged = remote.revision !== metadata.revision;
  if (localChanged && cloudChanged) return { status: "conflict", localChanged, cloudChanged, revision: remote.revision };
  if (localChanged) return { status: "synced", revision: remote.revision, direction: "uploaded" };
  if (cloudChanged) return { status: "synced", revision: remote.revision, direction: "downloaded" };
  return { status: "synced", revision: remote.revision, direction: "unchanged" };
}

export async function syncWorkspace(): Promise<SyncResult> {
  if (!supabase) return { status: "not-configured" };
  const session = await getSession();
  if (!session?.user) return { status: "signed-out" };
  const [local, remote, metadata] = await Promise.all([
    readLocalSnapshot(), getRemote(session.user.id), db.syncMetadata.get(session.user.id)
  ]);
  if (!remote || !metadata) {
    return { status: "first-sync", localRecords: recordCount(local), cloudRecords: remote ? recordCount(remote.data) : 0, revision: remote?.revision ?? 0 };
  }
  const localChanged = fingerprint(local) !== metadata.localFingerprint;
  const cloudChanged = remote.revision !== metadata.revision;
  if (localChanged && cloudChanged) return { status: "conflict", localChanged, cloudChanged, revision: remote.revision };
  if (localChanged) {
    const revision = await writeRemote(local, remote.revision);
    await saveMetadata(session.user.id, revision, fingerprint(local));
    return { status: "synced", revision, direction: "uploaded" };
  }
  if (cloudChanged) {
    await replaceLocalSnapshot(remote.data, fingerprint(local));
    const downloaded = await readLocalSnapshot();
    await saveMetadata(session.user.id, remote.revision, fingerprint(downloaded));
    return { status: "synced", revision: remote.revision, direction: "downloaded" };
  }
  return { status: "synced", revision: remote.revision, direction: "unchanged" };
}

export async function chooseLocalAsCloud(): Promise<number> {
  clientOrThrow();
  const session = await getSession();
  if (!session?.user) throw new Error("Sign in before synchronizing.");
  // IndexedDB is shared by browser profiles, while cloud snapshots are account-private.
  // Never offer one account's local workspace as another account's first-sync baseline.
  const previousAccounts = (await db.syncMetadata.toArray())
    .map(entry => entry.userId)
    .filter(userId => userId !== session.user.id);
  if (previousAccounts.length > 0) {
    throw new Error("This device has sync history for a different ASCEND account. Export a backup and restore the intended account's cloud copy before linking this device; local data will not be uploaded across accounts.");
  }
  const [local, remote] = await Promise.all([readLocalSnapshot(), getRemote(session.user.id)]);
  const revision = await writeRemote(local, remote?.revision ?? 0);
  await saveMetadata(session.user.id, revision, fingerprint(local));
  return revision;
}

export async function chooseCloudAsLocal(): Promise<number> {
  clientOrThrow();
  const session = await getSession();
  if (!session?.user) throw new Error("Sign in before synchronizing.");
  // Capture local state before the network read. If the user edits while
  // the cloud snapshot is being fetched, the restore is aborted rather than
  // silently discarding those newer local changes.
  const localBeforeRestore = await readLocalSnapshot();
  const remote = await getRemote(session.user.id);
  if (!remote) throw new Error("There is no cloud workspace to restore.");
  await replaceLocalSnapshot(remote.data, fingerprint(localBeforeRestore));
  const local = await readLocalSnapshot();
  await saveMetadata(session.user.id, remote.revision, fingerprint(local));
  return remote.revision;
}

export function watchAuth(callback: (session: Session | null) => void): (() => void) | undefined {
  if (!supabase) return undefined;
  const { data } = supabase.auth.onAuthStateChange((_event, session) => callback(session));
  return () => data.subscription.unsubscribe();
}
