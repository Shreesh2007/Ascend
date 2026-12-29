import test from "node:test";
import assert from "node:assert/strict";
import {
  tableNames,
  fingerprint,
  normalizeSnapshot,
  recordCount,
  validateSnapshotReferences
} from "../src/syncContract.ts";

function emptySnapshot(schemaVersion = 2) {
  const tables = Object.fromEntries(tableNames.map((name) => [name, []]));
  return { app: "ASCEND", schemaVersion, createdAt: "2026-12-29T00:00:00.000Z", tables };
}

test("normalizes a complete v2 workspace without changing its records", () => {
  const snapshot = emptySnapshot();
  snapshot.tables.tasks.push({ id: "task-1", title: "Study" });
  const normalized = normalizeSnapshot(snapshot);
  assert.equal(normalized.schemaVersion, 2);
  assert.equal(normalized.tables.tasks.length, 1);
  assert.equal(normalized.tables.tasks[0].id, "task-1");
});

test("migrates v1 snapshots missing v2-only tables", () => {
  const snapshot = emptySnapshot(1);
  delete snapshot.tables.studySessions;
  delete snapshot.tables.academicAssessments;
  delete snapshot.tables.problems;
  const normalized = normalizeSnapshot(snapshot);
  assert.equal(normalized.schemaVersion, 2);
  assert.deepEqual(normalized.tables.studySessions, []);
  assert.deepEqual(normalized.tables.academicAssessments, []);
  assert.deepEqual(normalized.tables.problems, []);
});

test("rejects unsupported snapshot versions and missing required tables", () => {
  assert.throws(() => normalizeSnapshot(emptySnapshot(3)), /unsupported ASCEND data version/);
  const missing = emptySnapshot();
  delete missing.tables.tasks;
  assert.throws(() => normalizeSnapshot(missing), /missing tasks/);
});

test("rejects rows without string IDs and duplicate IDs", () => {
  const missingId = emptySnapshot();
  missingId.tables.tasks.push({ title: "No ID" });
  assert.throws(() => normalizeSnapshot(missingId), /invalid or duplicate records in tasks/);

  const duplicate = emptySnapshot();
  duplicate.tables.tasks.push({ id: "same" }, { id: "same" });
  assert.throws(() => normalizeSnapshot(duplicate), /invalid or duplicate records in tasks/);
});

test("fingerprints workspace records but ignores snapshot timestamps", () => {
  const first = emptySnapshot();
  const second = { ...emptySnapshot(), createdAt: "2027-01-01T00:00:00.000Z" };
  assert.equal(fingerprint(normalizeSnapshot(first)), fingerprint(normalizeSnapshot(second)));
  second.tables.tasks.push({ id: "task-1" });
  assert.notEqual(fingerprint(normalizeSnapshot(first)), fingerprint(normalizeSnapshot(second)));
});

test("counts records across all syncable tables", () => {
  const snapshot = emptySnapshot();
  snapshot.tables.tasks.push({ id: "t1" }, { id: "t2" });
  snapshot.tables.habits.push({ id: "h1" });
  assert.equal(recordCount(normalizeSnapshot(snapshot)), 3);
});

test("accepts a workspace whose cross-table references are valid", () => {
  const snapshot = emptySnapshot();
  snapshot.tables.academicCourses.push({ id: "course-1" });
  snapshot.tables.academicUnits.push({ id: "unit-1", courseId: "course-1" });
  snapshot.tables.academicTopics.push({ id: "topic-1", unitId: "unit-1" });
  snapshot.tables.skills.push({ id: "skill-1" });
  snapshot.tables.projects.push({ id: "project-1" });
  snapshot.tables.habits.push({ id: "habit-1" });
  snapshot.tables.roadmapItems.push({ id: "roadmap-1", skillId: "skill-1" });
  snapshot.tables.projectMilestones.push({ id: "milestone-1", projectId: "project-1" });
  snapshot.tables.habitLogs.push({ id: "log-1", habitId: "habit-1" });
  snapshot.tables.studySessions.push({ id: "session-1", courseId: "course-1", unitId: "unit-1", topicId: "topic-1" });
  snapshot.tables.academicAssessments.push({ id: "assessment-1", courseId: "course-1" });
  snapshot.tables.tasks.push({ id: "task-1", topicIds: ["topic-1"] });
  snapshot.tables.weeklyGoals.push({ id: "goal-1", topicIds: ["topic-1"], roadmapItemId: "roadmap-1", projectId: "project-1", milestoneId: "milestone-1" });
  assert.doesNotThrow(() => validateSnapshotReferences(normalizeSnapshot(snapshot)));
});

test("rejects broken parent and topic references before a restore", () => {
  const brokenUnit = emptySnapshot();
  brokenUnit.tables.academicUnits.push({ id: "unit-1", courseId: "missing-course" });
  assert.throws(() => validateSnapshotReferences(normalizeSnapshot(brokenUnit)), /broken courseId reference/);

  const brokenTopic = emptySnapshot();
  brokenTopic.tables.tasks.push({ id: "task-1", topicIds: ["missing-topic"] });
  assert.throws(() => validateSnapshotReferences(normalizeSnapshot(brokenTopic)), /broken topic reference in tasks/);
});

test("rejects weekly goals linked to missing roadmap or project records", () => {
  const snapshot = emptySnapshot();
  snapshot.tables.weeklyGoals.push({ id: "goal-1", roadmapItemId: "missing-roadmap" });
  assert.throws(() => validateSnapshotReferences(normalizeSnapshot(snapshot)), /broken roadmap or project reference/);
});
