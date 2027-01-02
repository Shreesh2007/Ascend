export type Area = "Academics" | "Technical Roadmap" | "Projects / Research";
export type TaskStatus = "todo" | "doing" | "done";
export interface Task {
  id: string; title: string; area: Area; status: TaskStatus; priority: "low" | "medium" | "high";
  dueDate?: string; plannedDate?: string; durationMinutes?: number; actualMinutes?: number; focusStartedAt?: string; focusElapsedSeconds?: number; focusSessionActive?: boolean; notes?: string; actualNotes?: string;
  courseId?: string; unitId?: string; topicIds?: string[];
  linkType?: "topic" | "roadmap" | "project" | "milestone"; linkId?: string; createdAt: string; completedAt?: string;
}
export interface Subject { id: string; name: string; semester: string; progress: number; color: string; }
export interface Project { id: string; name: string; description: string; status: "active" | "paused" | "completed"; nextMilestone: string; githubUrl?: string; deadline?: string; certificateDataUrl?:string; certificateFileName?:string; certificateMimeType?:string; certificateUploadedAt?:string; }
export interface ProjectMilestone { id:string; projectId:string; title:string; dueDate?:string; status:TaskStatus; createdAt:string; }
export interface Skill { id: string; name: string; category: string; status: "not-started" | "learning" | "practicing" | "complete"; easySolved?:number; mediumSolved?:number; hardSolved?:number; nextReviewAt?:string; leetcodeUsername?:string; statsUpdatedAt?:string; progressCurrent?:number; progressTotal?:number; progressUpdatedAt?:string; progressNote?:string; certificateDataUrl?:string; certificateFileName?:string; certificateMimeType?:string; certificateUploadedAt?:string; }
export interface RoadmapItem { id:string; skillId:string; title:string; kind:"module"|"lecture"|"assignment"|"problem"|"concept"|"project"; status:TaskStatus; parentId?:string; estimatedMinutes?:number; completedAt?:string; progressCurrent?:number; progressTotal?:number; statusNote?:string; order?:number; }
export interface WeeklyGoal { id:string; weekStart:string; title:string; area:Area; courseId?:string; unitId?:string; topicIds?:string[]; roadmapItemId?:string; projectId?:string; milestoneId?:string; notes?:string; targetCount?:number; status:"active"|"completed"; createdAt:string; }
export interface Habit { id: string; name: string; target: string; archivedAt?: string; }
export interface HabitLog { id: string; habitId: string; date: string; done: boolean; }
export interface Reflection { id: string; date: string; mood: string; text: string; }
export interface DailyNote { id: string; date: string; intention: string; energy: string; }
export interface AcademicCourse { id:string; code:string; name:string; semester:string; credits:number; totalHours?:number; assessment?:string; }
export interface AcademicUnit { id:string; courseId:string; title:string; number:number; hours?:number; }
export interface AcademicTopic { id:string; unitId:string; title:string; completed:boolean; completedAt?:string; mastery?:string; lastStudiedAt?:string; nextReviewAt?:string; studyMinutes?:number; notes?:string; }
export interface StudySession { id:string; date:string; courseId:string; unitId:string; topicId?:string; topicIds?:string[]; durationMinutes:number; activity:"learning"|"practice"|"revision"|"assignment"; notes?:string; createdAt:string; }
export interface AcademicAssessment { id:string; courseId:string; title:string; kind:"assignment"|"quiz"|"internal"|"project"|"exam"; dueDate?:string; status:"upcoming"|"in-progress"|"submitted"|"completed"; score?:number; totalMarks?:number; notes?:string; createdAt:string; }
export interface DsaProblem { id:string; title:string; platform?:string; externalId?:string; url?:string; difficulty:"easy"|"medium"|"hard"; topic:string; status:"todo"|"attempted"|"solved"; attempts:number; solvedAt?:string; nextReviewAt?:string; notes?:string; createdAt:string; }

export interface SyncMetadata { userId: string; revision: number; localFingerprint: string; syncedAt: string; }
