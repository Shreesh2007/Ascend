import Dexie, { type Table } from "dexie";
import type { Task, Subject, Project, Skill, Habit, HabitLog, Reflection, DailyNote, AcademicCourse, AcademicUnit, AcademicTopic, WeeklyGoal, RoadmapItem, ProjectMilestone, SyncMetadata, StudySession, AcademicAssessment, DsaProblem } from "./types";

class AscendDB extends Dexie {
  academicCourses!: Table<AcademicCourse, string>;
  academicUnits!: Table<AcademicUnit, string>;
  academicTopics!: Table<AcademicTopic, string>;
  tasks!: Table<Task, string>;
  subjects!: Table<Subject, string>;
  projects!: Table<Project, string>;
  skills!: Table<Skill, string>;
  habits!: Table<Habit, string>;
  habitLogs!: Table<HabitLog, string>;
  reflections!: Table<Reflection, string>;
  dailyNotes!: Table<DailyNote, string>;
  weeklyGoals!: Table<WeeklyGoal, string>;
  roadmapItems!: Table<RoadmapItem, string>;
  projectMilestones!: Table<ProjectMilestone, string>;
  syncMetadata!: Table<SyncMetadata, string>;
  studySessions!: Table<StudySession, string>;
  academicAssessments!: Table<AcademicAssessment, string>;
  problems!: Table<DsaProblem, string>;

  constructor() {
    super("ASCEND_Local");
    this.version(1).stores({
      tasks: "id, area, status, dueDate, createdAt",
      subjects: "id, semester, name",
      projects: "id, status, name",
      skills: "id, category, status, name",
      habits: "id, name",
      habitLogs: "id, habitId, date, [habitId+date]",
      reflections: "id, date",
      dailyNotes: "id, date"
    });
    this.version(2).stores({
      tasks: "id, area, status, dueDate, createdAt",
      subjects: "id, semester, name",
      projects: "id, status, name",
      skills: "id, category, status, name",
      habits: "id, name",
      habitLogs: "id, habitId, date, [habitId+date]",
      reflections: "id, date",
      dailyNotes: "id, date",
      academicCourses: "id, code, semester",
      academicUnits: "id, courseId, number",
      academicTopics: "id, unitId, completed"
    });
    this.version(3).stores({
      tasks: "id, area, status, dueDate, plannedDate, createdAt, linkType, linkId",
      subjects: "id, semester, name",
      projects: "id, status, name",
      skills: "id, category, status, name",
      habits: "id, name",
      habitLogs: "id, habitId, date, [habitId+date]",
      reflections: "id, date",
      dailyNotes: "id, date",
      academicCourses: "id, code, semester",
      academicUnits: "id, courseId, number",
      academicTopics: "id, unitId, completed",
      weeklyGoals: "id, weekStart, area, status",
      roadmapItems: "id, skillId, parentId, status, kind",
      projectMilestones: "id, projectId, dueDate, status"
    });
    this.version(4).stores({
      tasks: "id, area, status, dueDate, plannedDate, createdAt, linkType, linkId",
      subjects: "id, semester, name",
      projects: "id, status, name",
      skills: "id, category, status, name",
      habits: "id, name",
      habitLogs: "id, habitId, date, [habitId+date]",
      reflections: "id, date",
      dailyNotes: "id, date",
      academicCourses: "id, code, semester",
      academicUnits: "id, courseId, number",
      academicTopics: "id, unitId, completed",
      weeklyGoals: "id, weekStart, area, status",
      roadmapItems: "id, skillId, parentId, status, kind",
      projectMilestones: "id, projectId, dueDate, status",
      syncMetadata: "userId, syncedAt"
    });
    this.version(5).stores({
      tasks: "id, area, status, dueDate, plannedDate, createdAt, linkType, linkId",
      subjects: "id, semester, name",
      projects: "id, status, name",
      skills: "id, category, status, name",
      habits: "id, name",
      habitLogs: "id, habitId, date, [habitId+date]",
      reflections: "id, date",
      dailyNotes: "id, date",
      academicCourses: "id, code, semester",
      academicUnits: "id, courseId, number",
      academicTopics: "id, unitId, completed, mastery, nextReviewAt",
      weeklyGoals: "id, weekStart, area, status",
      roadmapItems: "id, skillId, parentId, status, kind",
      projectMilestones: "id, projectId, dueDate, status",
      syncMetadata: "userId, syncedAt",
      studySessions: "id, date, courseId, unitId, topicId, activity",
      academicAssessments: "id, courseId, dueDate, status, kind",
      problems: "id, platform, externalId, difficulty, topic, status, nextReviewAt"
    });
    this.version(6).stores({
      tasks: "id, area, status, dueDate, plannedDate, createdAt, linkType, linkId, courseId, unitId, *topicIds",
      subjects: "id, semester, name",
      projects: "id, status, name",
      skills: "id, category, status, name",
      habits: "id, name",
      habitLogs: "id, habitId, date, [habitId+date]",
      reflections: "id, date",
      dailyNotes: "id, date",
      academicCourses: "id, code, semester",
      academicUnits: "id, courseId, number",
      academicTopics: "id, unitId, completed, nextReviewAt",
      weeklyGoals: "id, weekStart, area, status, courseId, unitId, *topicIds",
      roadmapItems: "id, skillId, parentId, status, kind",
      projectMilestones: "id, projectId, dueDate, status",
      syncMetadata: "userId, syncedAt",
      studySessions: "id, date, courseId, unitId, topicId, *topicIds, activity",
      academicAssessments: "id, courseId, dueDate, status, kind",
      problems: "id, platform, externalId, difficulty, topic, status, nextReviewAt"
    });
        this.version(7).stores({
      tasks: "id, area, status, dueDate, plannedDate, createdAt, linkType, linkId, courseId, unitId, *topicIds",
      subjects: "id, semester, name",
      projects: "id, status, name",
      skills: "id, category, status, name",
      habits: "id, name, archivedAt",
      habitLogs: "id, habitId, date, [habitId+date]",
      reflections: "id, date",
      dailyNotes: "id, date",
      academicCourses: "id, code, semester",
      academicUnits: "id, courseId, number",
      academicTopics: "id, unitId, completed, nextReviewAt",
      weeklyGoals: "id, weekStart, area, status, courseId, unitId, *topicIds",
      roadmapItems: "id, skillId, parentId, status, kind",
      projectMilestones: "id, projectId, dueDate, status",
      syncMetadata: "userId, syncedAt",
      studySessions: "id, date, courseId, unitId, topicId, *topicIds, activity",
      academicAssessments: "id, courseId, dueDate, status, kind",
      problems: "id, platform, externalId, difficulty, topic, status, nextReviewAt"
    });
    this.version(7).stores({
      tasks: "id, area, status, dueDate, plannedDate, createdAt, linkType, linkId, courseId, unitId, *topicIds",
      subjects: "id, semester, name",
      projects: "id, status, name",
      skills: "id, category, status, name",
      habits: "id, name, archivedAt",
      habitLogs: "id, habitId, date, [habitId+date]",
      reflections: "id, date",
      dailyNotes: "id, date",
      academicCourses: "id, code, semester",
      academicUnits: "id, courseId, number",
      academicTopics: "id, unitId, completed, nextReviewAt",
      weeklyGoals: "id, weekStart, area, status, courseId, unitId, *topicIds",
      roadmapItems: "id, skillId, parentId, status, kind",
      projectMilestones: "id, projectId, dueDate, status",
      syncMetadata: "userId, syncedAt",
      studySessions: "id, date, courseId, unitId, topicId, *topicIds, activity",
      academicAssessments: "id, courseId, dueDate, status, kind",
      problems: "id, platform, externalId, difficulty, topic, status, nextReviewAt"
    });
  }
}
export const db = new AscendDB();

export async function seedIfEmpty() {
  if (await db.subjects.count()) {
    if (!(await db.habits.count())) await db.habits.bulkAdd([
      { id: crypto.randomUUID(), name: "Exercise", target: "15 minutes" },
      { id: crypto.randomUUID(), name: "Meditation", target: "10 minutes" },
      { id: crypto.randomUUID(), name: "Bhagawad Gita", target: "Daily reading" },
      { id: crypto.randomUUID(), name: "Waking up Early", target: "Wake up at 5:00 AM" },
      { id: crypto.randomUUID(), name: "Sleeping on Time", target: "Sleep by 10:00 PM" },
      { id: crypto.randomUUID(), name: "Naam Jaap (254)", target: "Daily practice · 254" }
    ]);
    if (!(await db.projects.count())) await db.projects.bulkAdd([
      { id: crypto.randomUUID(), name: "Federated Learning Research", description: "Privacy-aware federated learning research", status: "active", nextMilestone: "Organise experiments and report" }
    ]);
    if (!(await db.skills.count())) await db.skills.bulkAdd([
      {id:"skill-react",name:"React",category:"Frontend",status:"learning"},{id:"skill-python",name:"Python",category:"Programming",status:"learning"},{id:"skill-typescript",name:"TypeScript",category:"Frontend",status:"not-started"},{id:"skill-nextjs",name:"Next.js",category:"Full Stack",status:"not-started"},{id:"skill-cyber",name:"Cybersecurity",category:"Security",status:"not-started"}
    ]);
    return;
  }
  await db.transaction("rw", [db.subjects, db.projects, db.skills, db.habits, db.tasks, db.roadmapItems], async () => {
    await db.subjects.bulkAdd([
      { id: crypto.randomUUID(), name: "Semester 4", semester: "Semester 4", progress: 0, color: "#8b9cff" }
    ]);
    await db.projects.bulkAdd([
      { id: crypto.randomUUID(), name: "Federated Learning Research", description: "Privacy-aware federated learning exploration", status: "active", nextMilestone: "Organise research notes and experiments" }
    ]);
    await db.skills.bulkAdd([
      { id: "skill-react", name: "React", category: "Frontend", status: "learning" },
      { id: "skill-python", name: "Python", category: "Programming", status: "learning" },
      { id: "skill-typescript", name: "TypeScript", category: "Frontend", status: "not-started" },
      { id: "skill-nextjs", name: "Next.js", category: "Full Stack", status: "not-started" },
      { id: "skill-cyber", name: "Cybersecurity", category: "Security", status: "not-started" }
    ]);
    await db.roadmapItems.bulkAdd([
      {id:"react-foundations",skillId:"skill-react",title:"React foundations and core concepts",kind:"module",status:"doing"},
      {id:"react-essentials",skillId:"skill-react",title:"React Essentials",kind:"module",status:"doing",parentId:"react-foundations"},
      {id:"react-styling",skillId:"skill-react",title:"Styling React Components",kind:"module",status:"todo",parentId:"react-foundations"},
      {id:"python-foundations",skillId:"skill-python",title:"Python foundations",kind:"module",status:"doing"},
      {id:"ts-foundations",skillId:"skill-typescript",title:"TypeScript fundamentals",kind:"module",status:"todo"},
      {id:"next-foundations",skillId:"skill-nextjs",title:"Next.js fundamentals",kind:"module",status:"todo"},
      {id:"cyber-foundations",skillId:"skill-cyber",title:"Cybersecurity foundations",kind:"module",status:"todo"}
    ]);
    await db.habits.bulkAdd([
      { id: crypto.randomUUID(), name: "Exercise", target: "15 minutes" },
      { id: crypto.randomUUID(), name: "Meditation", target: "10 minutes" },
      { id: crypto.randomUUID(), name: "Bhagawad Gita", target: "Daily reading" },
      { id: crypto.randomUUID(), name: "Waking up Early", target: "Wake up at 5:00 AM" },
      { id: crypto.randomUUID(), name: "Sleeping on Time", target: "Sleep by 10:00 PM" },
      { id: crypto.randomUUID(), name: "Naam Jaap (254)", target: "Daily practice · 254" }
    ]);
  });
}


export async function seedAcademicSyllabus() {
  if (await db.academicCourses.count()) return;
  const { buildAcademicSeed } = await import("./academic");
  const { courseRows, unitRows, topicRows } = buildAcademicSeed();
  await db.transaction("rw", db.academicCourses, db.academicUnits, db.academicTopics, async () => {
    await db.academicCourses.bulkAdd(courseRows);
    await db.academicUnits.bulkAdd(unitRows);
    await db.academicTopics.bulkAdd(topicRows);
  });
}


/**
 * Idempotent, non-destructive defaults for the workspace.
 *
 * Bootstrap runs on every app install/open. It must never delete or silently
 * rewrite user-owned projects, skills, habits, logs, tasks, or progress.
 * Legacy cleanup belongs in an explicit, previewable user migration instead.
 */
export async function reconcileWorkspaceDefaults() {
  const defaults = [
    { name: "Exercise", target: "15 minutes" },
    { name: "Meditation", target: "10 minutes" },
    { name: "Bhagawad Gita", target: "Daily reading" },
    { name: "Waking up Early", target: "Wake up at 5:00 AM" },
    { name: "Sleeping on Time", target: "Sleep by 10:00 PM" },
    { name: "Naam Jaap (254)", target: "Daily practice · 254" }
  ];

  const existingHabits = await db.habits.toArray();
  const existingNames = new Set(existingHabits.map(habit => habit.name.trim().toLocaleLowerCase()));
  for (const habit of defaults) {
    if (!existingNames.has(habit.name.toLocaleLowerCase())) {
      await db.habits.add({ id: crypto.randomUUID(), ...habit });
      existingNames.add(habit.name.toLocaleLowerCase());
    }
  }

  if (!(await db.skills.get("skill-dsa-stats"))) {
    await db.skills.add({
      id: "skill-dsa-stats",
      name: "LeetCode Progress",
      category: "Problem Stats",
      status: "practicing",
      easySolved: 0,
      mediumSolved: 0,
      hardSolved: 0,
      progressCurrent: 133,
      progressTotal: 250,
      progressUpdatedAt: "2026-11-19",
      progressNote: "Last reported baseline: 133+ solved; difficulty breakdown not captured."
    });
  }
}
