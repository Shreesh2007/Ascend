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


/** Idempotent cleanup and defaults for the 3.3 workspace. */
export async function reconcileWorkspaceDefaults(){
  // Consolidate duplicate legacy records without losing their linked milestones or habit history.
  const allProjects=await db.projects.toArray();
  const flProjects=allProjects.filter(p=>/federated\s*learning/i.test(p.name)||/\bfl\b.*\b(research|internship)\b/i.test(p.name));
  if(flProjects.length>1){
    const keep=flProjects.find(p=>p.name.trim().toLowerCase()==="federated learning research")||flProjects[0];
    for(const duplicate of flProjects.filter(p=>p.id!==keep.id)){
      const sourceMilestones=await db.projectMilestones.where("projectId").equals(duplicate.id).toArray();
      for(const milestone of sourceMilestones){
        const targetMilestones=await db.projectMilestones.where("projectId").equals(keep.id).toArray();
        const match=targetMilestones.find(m=>m.title.trim().toLowerCase()===milestone.title.trim().toLowerCase());
        if(match){
          if(match.status!=="done"&&milestone.status==="done")await db.projectMilestones.update(match.id,{status:"done"});
          for(const task of await db.tasks.toArray())if(task.linkType==="milestone"&&task.linkId===milestone.id)await db.tasks.update(task.id,{linkId:match.id});
          for(const goal of await db.weeklyGoals.toArray())if(goal.milestoneId===milestone.id)await db.weeklyGoals.update(goal.id,{milestoneId:match.id,projectId:keep.id});
          await db.projectMilestones.delete(milestone.id);
        }else await db.projectMilestones.update(milestone.id,{projectId:keep.id});
      }
      for(const task of await db.tasks.toArray())if(task.linkType==="project"&&task.linkId===duplicate.id)await db.tasks.update(task.id,{linkId:keep.id});
      for(const goal of await db.weeklyGoals.toArray())if(goal.projectId===duplicate.id)await db.weeklyGoals.update(goal.id,{projectId:keep.id});
      await db.projects.delete(duplicate.id);
    }
  }
  const preHabits=await db.habits.toArray();const yogaHabit=preHabits.find(h=>h.name.trim().toLowerCase()==="yoga");if(yogaHabit)await db.habits.update(yogaHabit.id,{name:"Exercise",target:"15 minutes"});
  const allHabits=await db.habits.toArray();
  const habitGroups=new Map<string,typeof allHabits>();
  for(const habit of allHabits){const key=habit.name.trim().toLowerCase();habitGroups.set(key,[...(habitGroups.get(key)||[]),habit]);}
  for(const [key,group] of habitGroups){
    if(key==="reading"){for(const h of group){await db.habitLogs.where("habitId").equals(h.id).delete();await db.habits.delete(h.id);}continue;}
    if(group.length>1){const keep=group.find(h=>h.name==="Exercise")||group[0];for(const duplicate of group.filter(h=>h.id!==keep.id)){
      const logs=await db.habitLogs.where("habitId").equals(duplicate.id).toArray();
      for(const log of logs){const existing=await db.habitLogs.where({habitId:keep.id,date:log.date}).first();if(existing){if(log.done&&!existing.done)await db.habitLogs.update(existing.id,{done:true});await db.habitLogs.delete(log.id);}else await db.habitLogs.update(log.id,{habitId:keep.id});}
      await db.habits.delete(duplicate.id);
    }}
  }
  const legacyProject=(await db.projects.toArray()).filter(p=>p.name.trim().toLowerCase()==="ascend");
  for(const project of legacyProject){
    const projectMilestones=await db.projectMilestones.where("projectId").equals(project.id).toArray();
    const milestoneIds=new Set(projectMilestones.map(item=>item.id));
    const linkedTasks=await db.tasks.toArray();
    for(const task of linkedTasks)if(task.linkType==="milestone"&&task.linkId&&milestoneIds.has(task.linkId))await db.tasks.update(task.id,{linkType:undefined,linkId:undefined});
    for(const goal of await db.weeklyGoals.toArray())if(goal.projectId===project.id||goal.milestoneId&&milestoneIds.has(goal.milestoneId))await db.weeklyGoals.update(goal.id,{projectId:undefined,milestoneId:undefined});
    await db.projectMilestones.where("projectId").equals(project.id).delete();await db.projects.delete(project.id);
  }
  const dsaSkills=(await db.skills.toArray()).filter(skill=>/\bdsa\b/i.test(skill.name)||skill.id==="skill-dsa");
  for(const dsaSkill of dsaSkills){
    const dsaItems=await db.roadmapItems.where("skillId").equals(dsaSkill.id).toArray();
    const dsaItemIds=new Set(dsaItems.map(item=>item.id));
    for(const task of await db.tasks.toArray())if(task.linkType==="roadmap"&&task.linkId&&dsaItemIds.has(task.linkId))await db.tasks.update(task.id,{linkType:undefined,linkId:undefined});
    for(const goal of await db.weeklyGoals.toArray())if(goal.roadmapItemId&&dsaItemIds.has(goal.roadmapItemId))await db.weeklyGoals.update(goal.id,{roadmapItemId:undefined});
    await db.roadmapItems.where("skillId").equals(dsaSkill.id).delete();await db.skills.delete(dsaSkill.id);
  }
  if(!(await db.skills.get("skill-dsa-stats")))await db.skills.add({id:"skill-dsa-stats",name:"LeetCode Progress",category:"Problem Stats",status:"practicing",easySolved:0,mediumSolved:0,hardSolved:0,progressCurrent:133,progressTotal:250,progressUpdatedAt:"2026-11-19",progressNote:"Last reported baseline: 133+ solved; difficulty breakdown not captured."});
  for(const task of await db.tasks.toArray()){
    if(!["Academics","Technical Roadmap","Projects / Research"].includes(task.area as string)){
      const area=task.courseId?"Academics":task.linkType==="roadmap"?"Technical Roadmap":task.linkType==="milestone"||task.linkType==="project"?"Projects / Research":"Academics";
      await db.tasks.update(task.id,{area});
    }
  }
  for(const goal of await db.weeklyGoals.toArray()){
    if(!["Academics","Technical Roadmap","Projects / Research"].includes(goal.area as string)){
      const area=goal.courseId?"Academics":goal.roadmapItemId?"Technical Roadmap":goal.projectId?"Projects / Research":"Academics";
      await db.weeklyGoals.update(goal.id,{area});
    }
  }
  const topicRows=await db.academicTopics.toArray();
  for(const topic of topicRows)if("mastery" in topic)await db.academicTopics.update(topic.id,{mastery:undefined});
  const habits=await db.habits.toArray();
  const meditation=habits.find(h=>h.name.toLowerCase()==="meditation");if(meditation)await db.habits.update(meditation.id,{target:"10 minutes"});
  const latest=await db.habits.toArray();
  const defaults=[
    {name:"Exercise",target:"15 minutes"},{name:"Meditation",target:"10 minutes"},{name:"Bhagawad Gita",target:"Daily reading"},
    {name:"Waking up Early",target:"Wake up at 5:00 AM"},{name:"Sleeping on Time",target:"Sleep by 10:00 PM"},{name:"Naam Jaap (254)",target:"Daily practice · 254"}
  ];
  for(const item of defaults)if(!latest.some(h=>h.name.toLowerCase()===item.name.toLowerCase()))await db.habits.add({id:crypto.randomUUID(),...item});
}
