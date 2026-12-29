# ASCEND — Personal Operating System

ASCEND brings planning and execution for academics, technical learning, projects, research, routines, and personal progress into one workspace.

> Product principle: ASCEND should adapt to your life, not make your life revolve around maintaining the app.

## What it includes

- **Overview** — daily priorities and a compact growth snapshot.
- **Planner** — weekly planning, daily execution, task estimates, and actual time.
- **Academics** — course, unit, and topic-level syllabus tracking.
- **Roadmap** — skills, modules, lectures, and learning progress.
- **LeetCode** — problem tracking and progress statistics.
- **Review** — weekly reflection and review.
- **Projects** — projects, milestones, and GitHub links.
- **Routine** — flexible habit tracking and history.
- **Reflections** — private journal entries.
- **Settings** — local backup/restore and optional cloud sync.

## Technology

- React 19 + TypeScript + Vite
- Dexie / IndexedDB for local-first persistence
- Supabase Auth and account-private JSONB workspace snapshots
- Recharts and Lucide icons
- Vite PWA service worker

## Run locally

Requirements: Node.js 22 and npm.

```bash
npm ci
npm run dev
```

Create a `.env.local` file when using Supabase:

```env
VITE_SUPABASE_URL=your_supabase_project_url
VITE_SUPABASE_ANON_KEY=your_supabase_publishable_or_anon_key
```

Only a Supabase publishable/anon key belongs in browser configuration. Never expose a service-role key in a Vite environment variable.

## Cloud setup

1. Configure the two Vite environment variables in your local environment and deployment provider.
2. Apply the appropriate SQL from `supabase/schema.sql` for a fresh project, or the supported snapshot migration for an existing compatible ASCEND database.
3. Configure Supabase Auth site URL and allowed redirect URLs for your app's deployed origin.
4. Sign in from ASCEND and inspect the cloud status in **Settings → Cloud & sync**.
5. On first sync, explicitly choose which workspace is the source of truth. Review the record counts before confirming.

The source repository cannot verify whether SQL has been applied to a live Supabase project. Confirm the table, RLS policy, and RPC exist in the Supabase dashboard before relying on cross-device sync.

## Data and sync model

- IndexedDB stores the working workspace locally and supports offline use.
- Authenticated cloud sync uses a single versioned workspace snapshot per Supabase user.
- Revision compare-and-swap prevents a stale device from silently overwriting a newer cloud revision.
- If both local and cloud copies changed since the last successful sync, automatic sync pauses for an explicit choice.
- Reflections are excluded from cloud sync by default and remain local to the device.
- JSON backups include reflections and other local records. Export a backup before restoring another workspace.

**Account boundary note:** this release uses one local IndexedDB workspace per browser profile, not a separate local database per signed-in account. If sync metadata from another account is present, ASCEND blocks uploading that local workspace to a different account. This is intentional protection against cross-account data leakage. Use the intended account's cloud restore on a clean browser profile/device until account-scoped local storage is implemented.

## Development checks

```bash
npm ci
npm run build
```

GitHub Actions runs the lockfile-based install and production TypeScript/Vite build for pushes and pull requests targeting `main`.

## Project structure

```
src/
  App.tsx                 Main application shell and workspace orchestration
  db.ts                   IndexedDB schema, seed data, safe defaults
  sync.ts                 Supabase auth, snapshots, revision conflict handling
  types.ts                Shared domain types
  academic.ts             Academic syllabus seed data
  roadmapSeed.ts          Technical roadmap seed data
  AcademicOperations.tsx  Academic study operations
  RoadmapWorkspace.tsx    Technical roadmap workspace
  ProblemTracker.tsx      DSA problem tracker
  DsaStatsWorkspace.tsx   DSA progress statistics
  WeeklyReviewWorkspace.tsx
  styles.css
supabase/
  schema.sql
  migrations/
public/
  sw.js
  manifest.webmanifest
docs/
```

## Current reliability priorities

1. Validate local backup and restore paths with real user data.
2. Verify Supabase schema, RLS, and RPC against the live project.
3. Test first sync, same-account multi-device sync, conflict resolution, offline recovery, and account switching.
4. Add automated tests for snapshot validation and reconciliation before expanding features.
5. Continue modularizing the application shell without changing user-facing behavior unexpectedly.
