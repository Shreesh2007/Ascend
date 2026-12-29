import { db } from "./db";
import type { RoadmapItem, Skill } from "./types";

// Imported from the user's existing Notion course trackers on 28 Dec 2026.
// The completed historical Full Stack course is kept separate from active roadmap work.
const historicalCourses: Array<{skill:Skill;items:Array<{title:string;kind:RoadmapItem["kind"]}>}> = [
  { skill:{id:"skill-mern-course",name:"MERN Stack",category:"Completed Course",status:"complete",progressCurrent:182,progressTotal:182,progressUpdatedAt:"2026-11-19",progressNote:"lectures completed"}, items:[
    ...["Getting Started with Tutedude Platform","Intro to Web Development","Fundamentals of Web Technology","HTML","CSS","HTML CSS Project","Javascript","The Killer Website (Frontend Project)","Tailwind CSS","ReactJs","NodeJs","ExpressJs","MongoDB","Bootstrap","MERN Fullstack project","MERN Authentication & Security"].map(title=>({title,kind:"module" as const})),
    ...Array.from({length:9},(_,i)=>({title:`Assignment ${i+1}`,kind:"assignment" as const})),
    {title:"Final Assessment — Passed",kind:"assignment"}
  ]}
];

export async function consolidateDuplicateTracks(){
 const aliases:[string,string[]][]=[["React",["react"]],["Python",["python"]],["TypeScript",["typescript"]],["Next.js",["next.js","nextjs"]],["Cybersecurity",["cybersecurity"]]];
 for(const [canonical,needles] of aliases){
  const all=await db.skills.toArray();
  const matches=all.filter(skill=>needles.some(n=>skill.name.toLowerCase().includes(n)));
  if(matches.length<2)continue;
  const keeper=matches.find(skill=>skill.id===`skill-${canonical.toLowerCase().replace(/[^a-z]/g,"")}`)||matches[0];
  for(const duplicate of matches){if(duplicate.id===keeper.id)continue;
   const rows=await db.roadmapItems.where("skillId").equals(duplicate.id).toArray();
   for(const row of rows)await db.roadmapItems.update(row.id,{skillId:keeper.id});
   if(!keeper.progressTotal&&duplicate.progressTotal)await db.skills.update(keeper.id,{progressCurrent:duplicate.progressCurrent,progressTotal:duplicate.progressTotal,progressUpdatedAt:duplicate.progressUpdatedAt,progressNote:duplicate.progressNote});
   await db.skills.delete(duplicate.id);
  }
 }
}

export async function seedHistoricalRoadmaps(){
 for(const course of historicalCourses){
  const existingSkill=await db.skills.get(course.skill.id);
  if(!existingSkill) await db.skills.add(course.skill);
  else {
   const patch:Partial<Skill>={};
   if(existingSkill.name==="Full Stack Web Development")patch.name="MERN Stack";
   if(existingSkill.category!=="Completed Course")patch.category="Completed Course";
   if(course.skill.progressTotal&&!existingSkill.progressTotal){patch.progressCurrent=course.skill.progressCurrent;patch.progressTotal=course.skill.progressTotal;patch.progressUpdatedAt=course.skill.progressUpdatedAt;patch.progressNote=course.skill.progressNote;}
   if(Object.keys(patch).length)await db.skills.update(course.skill.id,patch);
  }
  const existingRows=await db.roadmapItems.where("skillId").equals(course.skill.id).toArray();
  if(existingRows.length){
   let moduleNumber=0;
   for(let index=0;index<course.items.length;index++){
    const source=course.items[index];const row=existingRows.find(item=>item.id===`${course.skill.id}-${index+1}`);
    if(!row)continue;
    if(source.kind==="module"){
     moduleNumber++;
     if(row.title===source.title)await db.roadmapItems.update(row.id,{title:`Module ${moduleNumber} — ${source.title}`});
    }
   }
   continue;
  }
  let moduleNumber=0;
  const rows:RoadmapItem[]=course.items.map((item,index)=>{const title=item.kind==="module"?`Module ${++moduleNumber} — ${item.title}`:item.title;return {id:`${course.skill.id}-${index+1}`,skillId:course.skill.id,title,kind:item.kind,status:"done"};});
  await db.roadmapItems.bulkAdd(rows);
 }
}

export async function seedDsaCourse(){
 const name="Data Structures & Algorithms";
 let skill=(await db.skills.toArray()).find(s=>s.name.toLowerCase()===name.toLowerCase());
 if(!skill){skill={id:"skill-dsa-course",name,category:"Completed Course",status:"complete"};await db.skills.add(skill);}
 else if(skill.category!=="Completed Course"||skill.status!=="complete")await db.skills.update(skill.id,{category:"Completed Course",status:"complete"});
 const modules=[
  [1,"Getting Started with Tutedude Platform",1,1,5],
  [2,"Introduction",7,7,96],
  [3,"Recursion",18,18,213],
  [4,"Array Representations",10,10,88],
  [5,"Array ADT",27,27,196],
  [6,"Strings",10,10,51],
  [7,"Matrices",11,11,72],
  [8,"Sparse Matrix and Polynomial Representation",6,6,41],
  [9,"Linked List",41,41,162],
  [10,"Sparse Matrix Polynomial Expressions",2,2,9],
  [11,"Stack",10,10,68],
  [12,"Queue",9,9,49],
  [13,"Trees",17,17,86],
  [14,"Binary Search Tree",8,8,44],
  [15,"AVL Trees",6,6,35],
  [16,"Search Trees",6,6,32],
  [17,"Heap",8,8,42],
  [18,"Sorting Techniques",10,10,54],
  [19,"Hashing Techniques",6,6,33],
  [20,"Graphs",12,12,76],
  [21,"Asymptotic Notations",1,1,6]
 ] as const;
 for(const [number,title,lectures,total,minutes] of modules){
  const id=`dsa-course-module-${number}`;
  if(!await db.roadmapItems.get(id))await db.roadmapItems.add({id,skillId:skill.id,title:`Module ${number} — ${title}`,kind:"module",status:"done",progressCurrent:lectures,progressTotal:total,estimatedMinutes:minutes,completedAt:"2026-07-24T00:00:00.000Z"});
 }
 for(let number=1;number<=6;number++){
  const id=`dsa-course-assignment-${number}`;
  if(!await db.roadmapItems.get(id))await db.roadmapItems.add({id,skillId:skill.id,title:`Assignment ${number}`,kind:"assignment",status:"done",completedAt:"2026-07-24T00:00:00.000Z"});
 }
 const assessmentId="dsa-course-final-assessment";
 if(!await db.roadmapItems.get(assessmentId))await db.roadmapItems.add({id:assessmentId,skillId:skill.id,title:"Final Assessment — Passed",kind:"concept",status:"done",completedAt:"2026-07-24T00:00:00.000Z"});
}

export async function seedResearchMilestones(){
 const project=(await db.projects.toArray()).find(p=>p.name.toLowerCase().includes("federated learning"));
 if(!project||await db.projectMilestones.where("projectId").equals(project.id).count())return;
 const steps=[
  "Verify environment and run a minimal Flower example",
  "Prepare dataset and IID / Non-IID client partitions",
  "Implement local client training",
  "Implement server aggregation and complete FL rounds",
  "Measure baseline accuracy and training behaviour",
  "Investigate Non-IID behaviour and privacy risks",
  "Evaluate a privacy mechanism after the baseline works",
  "Compare utility, privacy, communication cost and complexity",
  "Prepare the final report and reproducible results"
 ];
 await db.projectMilestones.bulkAdd(steps.map((title,index)=>({id:`fl-research-step-${index+1}`,projectId:project.id,title,status:"todo" as const,createdAt:"2026-12-23T00:00:00.000Z"})));
}



async function findSkill(name:string):Promise<Skill|undefined>{
 const all=await db.skills.toArray();
 const normalized=name.toLowerCase().replace(/\s+/g," ").trim();
 return all.find(skill=>skill.name.toLowerCase().replace(/\s+/g," ").trim()===normalized);
}

export async function seedReactCourse(){
 const skill=await findSkill("React");if(!skill)return;
 // Replace the original placeholder rows with the course catalogue while preserving task links.
 await removeLegacyRoadmapItems(["react-foundations","react-essentials","react-styling"]);
 const modules:Array<{number:number;title:string;minutes:number;lectures:number;done:boolean}>= [
  {number:3,title:"React Essentials",minutes:405,lectures:7,done:true},
  {number:4,title:"Styling React Components",minutes:78,lectures:1,done:true},
  {number:5,title:"Working with Refs and Portals",minutes:74,lectures:2,done:true},
  {number:6,title:"React's Context API and useReducer",minutes:135,lectures:5,done:true},
  {number:7,title:"Handling Side Effects and Working with useEffect",minutes:60,lectures:3,done:true},
  {number:8,title:"A Look Behind the Scenes of React",minutes:67,lectures:2,done:true},
  {number:9,title:"Class-Based Components",minutes:160,lectures:5,done:true},
  {number:10,title:"Sending Http Requests",minutes:136,lectures:2,done:true},
  {number:11,title:"Building Custom Hooks",minutes:160,lectures:5,done:true},
  {number:12,title:"Working with Forms and User Input",minutes:231,lectures:4,done:false},
  {number:13,title:"Handling Forms via Form Actions",minutes:231,lectures:4,done:false},
  {number:14,title:"Diving into Redux",minutes:227,lectures:4,done:false},
  {number:15,title:"Building a Multi-Page SPA with React Router",minutes:94,lectures:3,done:false},
  {number:16,title:"Adding Authentication to React Apps",minutes:116,lectures:3,done:false},
  {number:17,title:"Testing React Apps",minutes:111,lectures:3,done:false},
  {number:18,title:"Deploying React Apps",minutes:125,lectures:2,done:false}
 ];
 for(const module of modules){
  const id=`react-course-module-${module.number}`;
  const row:RoadmapItem={id,skillId:skill.id,title:`Module ${module.number} — ${module.title}`,kind:"module",status:module.done?"done":"todo",estimatedMinutes:module.minutes,progressCurrent:module.done?module.lectures:0,progressTotal:module.lectures,statusNote:module.done?"Confirmed complete from the user's course screenshots.":"Remaining module; lecture count and duration imported from the user's course screenshots."};
  const existing=await db.roadmapItems.get(id);
  // Existing rows may contain user-edited titles, progress and completion state.
  if(!existing) await db.roadmapItems.add(row);
 }
 // The first five assignment checkpoints are complete; preserve any later user updates to 6–9.
 for(let i=1;i<=9;i++){
  const id=`react-course-assignment-${i}`;
  const existing=await db.roadmapItems.get(id);
  const row:RoadmapItem={id,skillId:skill.id,title:i===9?"Assignment 9 — Project":`Assignment ${i}`,kind:i===9?"project":"assignment",status:i<=5?"done":"todo",statusNote:i<=5?"Shown as completed in the user's course progress screenshots.":"Not submitted in the latest supplied course screenshots."};
  if(!existing) await db.roadmapItems.add(row);
 }
 await removeLegacyRoadmapItems(["react-course-final-project"]);
 // Preserve the source course platform's aggregate checkpoint without overwriting later user edits.
 if(skill.progressCurrent===undefined||skill.progressTotal===undefined)await db.skills.update(skill.id,{progressCurrent:33,progressTotal:57,progressUpdatedAt:"2026-12-28",progressNote:"Course platform checkpoint: 33/57 lectures (58%). The live roadmap percentage is derived from the 55 visible module lectures so future updates remain dynamic."});
}

export async function seedTechnicalRoadmap(){
 const plans:Array<{skillName:string;items:Array<{id:string;title:string;kind:RoadmapItem["kind"];status?:RoadmapItem["status"]}>}>=[
  {skillName:"TypeScript",items:[
   {id:"ts-foundations",title:"Types, inference and narrowing",kind:"module"},
   {id:"ts-interfaces",title:"Interfaces and type aliases",kind:"module"},
   {id:"ts-functions",title:"Functions, unions and generics",kind:"module"},
   {id:"ts-react",title:"Typing React props, state and API responses",kind:"module"},
   {id:"ts-integration",title:"Apply TypeScript in a React feature",kind:"project"}
  ]},
 ];
 for(const plan of plans){const skill=await findSkill(plan.skillName);if(!skill)continue;for(const item of plan.items){const existing=await db.roadmapItems.get(item.id);if(existing) continue;await db.roadmapItems.add({id:item.id,skillId:skill.id,title:item.title,kind:item.kind,status:item.status||"todo"});}}
 await removeLegacyRoadmapItems(["seed-typescript","typescript-foundations"]);
 const placeholderTitles=new Set(["python foundations and practice","typescript fundamentals","next.js fundamentals","cybersecurity foundations"]);
 const placeholders=(await db.roadmapItems.toArray()).filter(item=>placeholderTitles.has(item.title.toLowerCase()));
 for(const item of placeholders)await removeLegacyRoadmapItems([item.id]);
 await seedPythonCourse();
 await seedNextJsCourse();
 await seedCybersecurityCourse();
}

const pythonModules:[number,string,number,number][]=[
 [2,"Introduction",28,3],[3,"Python Basics",207,15],[4,"Strings in Python",75,5],[5,"Lists in Python",79,6],[6,"Tuples, Sets & Dictionaries",172,11],[7,"Control Statements",48,5],[8,"Loops",177,15],[9,"Functions & Modules",214,16],[10,"File Handling & Exception Handling",164,14],[11,"Regular Expression",121,9],[12,"Object Oriented Programming",295,24],[13,"Tkinter",171,12],[14,"Calculator Using Tkinter",29,3],[15,"Building Database Apps with Python",73,15],[16,"Data Analysis",194,34],[17,"Django",872,64],[18,"Flask",462,31],[19,"REST APIs Using Django",85,12],[20,"Web Scraping",127,8],[21,"OpenCV Using Python",313,18],[22,"Automation Using Selenium",165,10],[23,"Tips and Tricks in Programming",17,4],[24,"Network Programming in Python",95,9],[25,"Miscellaneous Content",57,9],[26,"Regular Expressions Revisited",52,14],[27,"Conclusion",1,1],[28,"Placement-ready Module",318,19]
];
const pythonAssignments=[
 "Basic Python Concepts","Control Structures in Python","Functions & Modules in Python","Files, Exceptions, and Errors in Python","Data Structures and Strings in Python","Tkinter Calculator","Implementing Database Operations","Flask Registration Form","Implementation of REST API","Python Chat Application"
];
async function seedPythonCourse(){
 const skill=await findSkill("Python");if(!skill)return;
 // Remove the old generic roadmap milestones so the actual course catalogue is the single source of progress.
 const legacyIds=["python-foundations","python-files-exceptions","python-oop","python-data-db","python-rest","python-app","seed-python"];
 await removeLegacyRoadmapItems(legacyIds);
 for(const [number,title,minutes,lectures] of pythonModules){
  const id=`python-course-module-${number}`;const existing=await db.roadmapItems.get(id);
  if(!existing) await db.roadmapItems.add({id,skillId:skill.id,title:`Module ${number} — ${title}`,kind:"module",status:"todo",estimatedMinutes:minutes,progressCurrent:0,progressTotal:lectures,statusNote:"Lecture completion is tracked as a count; individual lecture titles were not included in the screenshots."});
 }
 for(let i=0;i<pythonAssignments.length;i++){
  const id=`python-course-assignment-${i+1}`;const existing=await db.roadmapItems.get(id);
  if(!existing)await db.roadmapItems.add({id,skillId:skill.id,title:`Assignment ${i+1} — ${pythonAssignments[i]}`,kind:"assignment",status:"todo"});
 }
}


const nextModules:[number,string,number,number][]=[
 [1,"Getting Started",89,2],[2,"NextJs Essentials",262,5],[3,"Routing & Page Rendering",186,6],[4,"Data Fetching",159,4],[5,"Mutating Data",135,11],[6,"Understanding and Configuring…",120,5],[7,"NextJs App Optimization",61,3],[8,"User Authentication",110,6],[9,"Pages and File Based Routing",134,11],[10,"Page Pre-Rendering and Data…",200,3],[11,"Adding Backend Code with API…",151,3],[12,"Working with App-wide State",142,3],[13,"Deploying NextJs Apps",54,1],[14,"Next.js Summary",183,5]
];
const nextAssignments=["Routing Assignment","Data Fetching & API Routes","State Management, Middleware…","Project: Expense Manager"];
async function seedNextJsCourse(){
 const skill=(await db.skills.toArray()).find(s=>["next.js","nextjs"].includes(s.name.toLowerCase()));if(!skill)return;
 await removeLegacyRoadmapItems(["next-foundations","next-data","next-config","next-auth","next-state","next-api","next-deploy","next-expense-project","seed-nextjs"]);
 for(const [number,title,minutes,lectures] of nextModules){const id=`nextjs-course-module-${number}`;const existing=await db.roadmapItems.get(id);if(!existing) await db.roadmapItems.add({id,skillId:skill.id,title:`Module ${number} — ${title}`,kind:"module",status:"todo",estimatedMinutes:minutes,progressCurrent:0,progressTotal:lectures,statusNote:"Lecture titles were not included in the supplied screenshots; completion is tracked by count."});}
 for(let i=0;i<nextAssignments.length;i++){const id=`nextjs-course-assignment-${i+1}`;if(!(await db.roadmapItems.get(id)))await db.roadmapItems.add({id,skillId:skill.id,title:`Assignment ${i+1} — ${nextAssignments[i]}`,kind:"assignment",status:"todo"});}
}
const cyberModules:Array<{number:number;title:string;minutes?:number;lectures?:number}>=[
 {number:2,title:"Introduction",minutes:137,lectures:5},{number:3,title:"Linux & Python Fundamentals",minutes:260,lectures:7},{number:4,title:"Foundations of Information Security",minutes:100,lectures:3},{number:5,title:"Application Security and Penetration Testing",minutes:336,lectures:11},{number:6,title:"Network Defense & Penetration Testing",minutes:400,lectures:11},{number:7,title:"Data Protection and Cryptography",minutes:159,lectures:3},{number:8,title:"Governance, Risk & Compliance",minutes:97,lectures:5},{number:9,title:"Securing Emerging Technologies",minutes:131,lectures:4},{number:10,title:"Security Operations Center: O…",minutes:74,lectures:2},{number:11,title:"RCA (Root Cause Analysis) & C…",minutes:173,lectures:3},{number:12,title:"SIEM Architecture & Hands-On…",minutes:146,lectures:3},{number:13,title:"Job Ready Module — How to g…",minutes:93,lectures:3}
];
const cyberAssignments:Array<[number,string]>=[
 [1,"Basic Linux Commands"],[2,"Linux Permissions"],[3,"File System Commands"],[4,"Bash Scripting"],[5,"Information Gathering"],[6,"Improper Session Management"],[7,"Admin Panel"],[8,"IDOR"],[9,"Reset Password"],[10,"Cross-Site Scripting"],[11,"SQL Injection"],[12,"Advanced Nmap"],[13,"GreyBox VAPT"],[14,"Network Traffic Analysis"],[15,"Investigating an Attack"],[16,"Fuzzing"],[17,"SSRF"],[18,"Log Analysis"],[19,"Capstone Project"]
];
async function seedCybersecurityCourse(){
 const skill=(await db.skills.toArray()).find(s=>s.name.toLowerCase().includes("cybersecurity"));if(!skill)return;
 await removeLegacyRoadmapItems(["cyber-foundations","cyber-info-sec","cyber-app-sec","cyber-network-sec","cyber-crypto","cyber-grc","cyber-soc","cyber-practice","seed-cyber"]);
 for(const module of cyberModules){const id=`cyber-course-module-${module.number}`;const existing=await db.roadmapItems.get(id);const patch={title:`Module ${module.number} — ${module.title}`,estimatedMinutes:module.minutes,progressTotal:module.lectures,statusNote:module.lectures?"Lecture completion is tracked by count; individual titles were not supplied.":"Lecture count and duration were not visible in the supplied screenshots."};if(!existing) await db.roadmapItems.add({id,skillId:skill.id,...patch,kind:"module",status:"todo",progressCurrent:0});}
 for(const [number,title] of cyberAssignments){const id=`cyber-course-assignment-${number}`;if(!(await db.roadmapItems.get(id)))await db.roadmapItems.add({id,skillId:skill.id,title:`Assignment ${number} — ${title}`,kind:number===19?"project":"assignment",status:"todo"});}
}
async function removeLegacyRoadmapItems(_ids:string[]){
 // Deliberately retain legacy records during automatic bootstrap. Removing a
 // roadmap row can orphan user tasks/goals; cleanup needs an explicit migration.
}
