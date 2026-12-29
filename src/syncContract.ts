export const tableNames = [
  "academicCourses", "academicUnits", "academicTopics", "tasks", "subjects", "projects",
  "skills", "habits", "habitLogs", "reflections", "dailyNotes", "weeklyGoals",
  "roadmapItems", "projectMilestones", "studySessions", "academicAssessments", "problems"
] as const;

export type TableName = typeof tableNames[number];
export type WorkspaceSnapshot = {
  app: "ASCEND";
  schemaVersion: 2;
  createdAt: string;
  tables: Record<TableName, unknown[]>;
};

export function fingerprint(snapshot: WorkspaceSnapshot): string {
  // Table rows are read in primary-key order by IndexedDB, producing a stable local fingerprint.
  return JSON.stringify(snapshot.tables);
}

export function recordCount(snapshot: WorkspaceSnapshot): number {
  return tableNames.reduce((count, name) => count + snapshot.tables[name].length, 0);
}

export function normalizeSnapshot(value: unknown): WorkspaceSnapshot {
  if (!value || typeof value !== "object") throw new Error("Cloud workspace data is invalid.");
  const snapshot = value as { app?: unknown; schemaVersion?: unknown; createdAt?: unknown; tables?: Record<string, unknown> };
  if (snapshot.app !== "ASCEND" || (snapshot.schemaVersion !== 1 && snapshot.schemaVersion !== 2) || !snapshot.tables || typeof snapshot.tables !== "object") {
    throw new Error("This cloud workspace uses an unsupported ASCEND data version.");
  }
  const tables = {} as Record<TableName, unknown[]>;
  for (const name of tableNames) {
    const rows = snapshot.tables[name];
    // Version 1 predates study sessions, assessments and the DSA problem tracker.
    if (rows === undefined && snapshot.schemaVersion === 1 && ["studySessions", "academicAssessments", "problems"].includes(name)) {
      tables[name] = [];
      continue;
    }
    if (!Array.isArray(rows)) throw new Error(`Cloud workspace is missing ${name}.`);
    const ids = rows.map((row) => row && typeof row === "object" ? (row as { id?: unknown }).id : undefined);
    if (ids.some((id) => typeof id !== "string") || new Set(ids).size !== ids.length) {
      throw new Error(`Cloud workspace contains invalid or duplicate records in ${name}.`);
    }
    tables[name] = rows;
  }
  return { app: "ASCEND", schemaVersion: 2, createdAt: typeof snapshot.createdAt === "string" ? snapshot.createdAt : new Date().toISOString(), tables };
}

export function validateSnapshotReferences(snapshot: WorkspaceSnapshot): void {
  const rows = (name: TableName) => snapshot.tables[name] as Record<string, unknown>[];
  const ids = (name: TableName) => new Set(rows(name).map((row) => row.id as string));
  const links: [TableName, string, TableName][] = [
    ["academicUnits", "courseId", "academicCourses"], ["academicTopics", "unitId", "academicUnits"],
    ["roadmapItems", "skillId", "skills"], ["projectMilestones", "projectId", "projects"],
    ["habitLogs", "habitId", "habits"], ["studySessions", "courseId", "academicCourses"],
    ["studySessions", "unitId", "academicUnits"], ["academicAssessments", "courseId", "academicCourses"]
  ];
  for (const [child, field, parent] of links) {
    if (rows(child).some((row) => typeof row[field] !== "string" || !ids(parent).has(row[field] as string))) {
      throw new Error(`Cloud workspace has a broken ${field} reference in ${child}.`);
    }
  }
  if (rows("studySessions").some((row) => (typeof row.topicId === "string" && !ids("academicTopics").has(row.topicId)) || (Array.isArray(row.topicIds) && row.topicIds.some((id) => typeof id !== "string" || !ids("academicTopics").has(id))))) {
    throw new Error("Cloud workspace has a broken topic reference in studySessions.");
  }
  if (rows("tasks").some((row) => Array.isArray(row.topicIds) && row.topicIds.some((id) => typeof id !== "string" || !ids("academicTopics").has(id)))) {
    throw new Error("Cloud workspace has a broken topic reference in tasks.");
  }
  if (rows("weeklyGoals").some((row) => Array.isArray(row.topicIds) && row.topicIds.some((id) => typeof id !== "string" || !ids("academicTopics").has(id)))) {
    throw new Error("Cloud workspace has a broken topic reference in weeklyGoals.");
  }
  if (rows("weeklyGoals").some((row) =>
    (typeof row.roadmapItemId === "string" && !ids("roadmapItems").has(row.roadmapItemId)) ||
    (typeof row.projectId === "string" && !ids("projects").has(row.projectId)) ||
    (typeof row.milestoneId === "string" && !ids("projectMilestones").has(row.milestoneId)))) {
    throw new Error("Cloud workspace has a broken roadmap or project reference in weeklyGoals.");
  }
}
