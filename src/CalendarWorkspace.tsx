import { useMemo, useState } from "react";
import { ArrowLeft, ArrowRight, CalendarDays, ChevronLeft, ChevronRight, Plus, CheckCircle2, Circle, BookOpen, Flag, Layers3 } from "lucide-react";
import type { AcademicAssessment, AcademicCourse, ProjectMilestone, Task } from "./types";

type Props = {
  tasks: Task[];
  assessments: AcademicAssessment[];
  courses: AcademicCourse[];
  milestones: ProjectMilestone[];
  onToggleTask: (task: Task) => void;
  onAddTask: (date: string) => void;
  onOpenPlanner: (date: string) => void;
};

const iso = (date: Date) => `${date.getFullYear()}-${String(date.getMonth()+1).padStart(2,"0")}-${String(date.getDate()).padStart(2,"0")}`;
const parse = (value: string) => new Date(`${value}T12:00:00`);
const monthName = (year: number, month: number) => new Date(year, month, 1).toLocaleDateString(undefined,{month:"long"});
const weekday = ["Mon","Tue","Wed","Thu","Fri","Sat","Sun"];

export default function CalendarWorkspace({tasks,assessments,courses,milestones,onToggleTask,onAddTask,onOpenPlanner}:Props) {
  const [year,setYear] = useState(()=>new Date().getFullYear());
  const [month,setMonth] = useState<number|null>(null);
  const [selectedDate,setSelectedDate] = useState(()=>iso(new Date()));
  const today = iso(new Date());
  const taskEvents = useMemo(()=>tasks.map(task=>({date:task.plannedDate||task.dueDate,kind:"task" as const,task})).filter((x):x is {date:string;kind:"task";task:Task}=>!!x.date),[tasks]);
  const events = useMemo(()=>[
    ...taskEvents.map(x=>({date:x.date,kind:"task" as const,title:x.task.title,detail:x.task.area,status:x.task.status,task:x.task})),
    ...assessments.filter(x=>x.dueDate).map(x=>({date:x.dueDate!,kind:"assessment" as const,title:x.title,detail:`${courses.find(c=>c.id===x.courseId)?.code||"Academic"} · ${x.kind}`,status:x.status})),
    ...milestones.filter(x=>x.dueDate).map(x=>({date:x.dueDate!,kind:"milestone" as const,title:x.title,detail:"Project milestone",status:x.status}))
  ],[taskEvents,assessments,courses,milestones]);
  const daysInYear = useMemo(()=>Array.from({length:12},(_,m)=>({month:m,days:new Date(year,m+1,0).getDate(),offset:(new Date(year,m,1).getDay()+6)%7})),[year]);
  const selectedEvents = events.filter(e=>e.date===selectedDate).sort((a,b)=>{const rank=(kind:string)=>kind==="assessment"?0:kind==="milestone"?1:2;return rank(a.kind)-rank(b.kind)||a.title.localeCompare(b.title);});
  const yearEvents = events.filter(e=>e.date.startsWith(String(year)+"-"));
  const overdueCount=events.filter(event=>event.date<today&&event.status!=="done"&&event.status!=="completed"&&event.status!=="submitted").length;
  const dateLabel = parse(selectedDate).toLocaleDateString(undefined,{weekday:"long",month:"long",day:"numeric",year:"numeric"});
  const openMonth = (m:number) => {setMonth(m);setSelectedDate(iso(new Date(year,m,1)));};
  const moveMonth = (delta:number) => {
    const next = new Date(year, (month??0)+delta, 1);
    setYear(next.getFullYear());setMonth(next.getMonth());setSelectedDate(iso(next));
  };
  const dayEvents = (date:string) => events.filter(e=>e.date===date);
  const monthTasks = month===null?[]:events.filter(e=>e.date.startsWith(`${year}-${String(month+1).padStart(2,"0")}-`));
  return <section className="year-calendar-workspace">
    <div className="year-calendar-hero">
      <div className="year-calendar-hero-copy">
        <div className="eyebrow"><CalendarDays size={13}/> YOUR YEAR, IN MOTION</div>
        <h1>{year}<span> / COMMAND CALENDAR</span></h1>
        <p>A living view of your academics, technical roadmap, projects and the time in between.</p>
      </div>
      <div className="year-calendar-hero-side"><span>YEAR AT A GLANCE</span><b>{yearEvents.length}</b><small>scheduled items</small>{overdueCount>0&&<small className="calendar-overdue-count">{overdueCount} overdue across your workspace</small>}</div>
    </div>
    <div className="calendar-toolbar panel">
      <div className="calendar-view-label"><span className="eyebrow">{month===null?"ANNUAL OVERVIEW":"MONTHLY VIEW"}</span><b>{month===null?`January — December ${year}`: `${monthName(year,month)} ${year}`}</b></div>
      <div className="calendar-toolbar-actions">
        {month!==null&&<button className="secondary-btn" onClick={()=>setMonth(null)}><ArrowLeft size={14}/> Year overview</button>}
        <button className="icon-btn calendar-nav-btn" aria-label="Previous year or month" onClick={()=>month===null?setYear(y=>y-1):moveMonth(-1)}><ChevronLeft size={18}/></button>
        <button className="secondary-btn calendar-today-btn" onClick={()=>{setYear(new Date().getFullYear());setMonth(new Date().getMonth());setSelectedDate(today);}}>Today</button>
        <button className="icon-btn calendar-nav-btn" aria-label="Next year or month" onClick={()=>month===null?setYear(y=>y+1):moveMonth(1)}><ChevronRight size={18}/></button>
      </div>
    </div>
    {month===null?<div className="year-month-grid">{daysInYear.map(({month:m,days,offset})=>{
      const count=yearEvents.filter(e=>e.date.startsWith(`${year}-${String(m+1).padStart(2,"0")}-`)).length;
      return <button className="year-month-card panel" key={m} onClick={()=>openMonth(m)}>
        <div className="year-month-card-head"><b>{monthName(year,m)}</b><span>{count||"—"} <small>items</small></span></div>
        <div className="mini-month-grid">{weekday.map(d=><span className="mini-weekday" key={d}>{d[0]}</span>)}{Array.from({length:offset},(_,i)=><i key={`blank-${i}`}/>)}{Array.from({length:days},(_,i)=>{const date=iso(new Date(year,m,i+1));const count=dayEvents(date).length;return <span key={date} className={`mini-day ${date===today?"is-today":""} ${count?"has-event":""}`} title={count?`${count} scheduled item(s)`:undefined}>{i+1}</span>;})}</div>
        <div className="year-month-footer"><span>{count? `${count} scheduled`:"No scheduled items yet"}</span><ArrowRight size={13}/></div>
      </button>;
    })}</div>:<div className="calendar-month-layout">
      <div className="calendar-month-panel panel">
        <div className="calendar-weekday-head">{weekday.map(d=><span key={d}>{d}</span>)}</div>
        <div className="calendar-day-grid">
          {Array.from({length:daysInYear[month].offset},(_,i)=><div className="calendar-day empty" key={`empty-${i}`}/>)}
          {Array.from({length:daysInYear[month].days},(_,i)=>{const date=iso(new Date(year,month,i+1));const count=dayEvents(date).length;return <button key={date} className={`calendar-day ${date===selectedDate?"selected":""} ${date===today?"is-today":""} ${count?"has-events":""}`} onClick={()=>setSelectedDate(date)}><span>{i+1}</span>{count>0&&<i className="calendar-day-dots">{Array.from({length:Math.min(count,3)},(_,n)=><b key={n}/>)}</i>}</button>;})}
        </div>
        <div className="calendar-legend"><span><i className="task-dot"/> Tasks</span><span><i className="assessment-dot"/> Assessments</span><span><i className="milestone-dot"/> Milestones</span></div>
      </div>
      <aside className="calendar-agenda panel">
        <div className="calendar-agenda-head"><div><span className="eyebrow">DAY AGENDA</span><h2>{dateLabel}</h2></div><button className="icon-btn" onClick={()=>onAddTask(selectedDate)} title="Add task"><Plus size={17}/></button></div>
        <div className="calendar-agenda-list">
          {selectedEvents.length?selectedEvents.map((event,index)=><article className="calendar-event-row" key={`${event.kind}-${event.title}-${index}`}>
            <span className={`calendar-event-icon ${event.kind}`}>{event.kind==="task"?<CheckCircle2 size={15}/>:event.kind==="assessment"?<BookOpen size={15}/>:<Flag size={15}/>}</span>
            <div><b>{event.title}</b><small>{event.detail}</small><span className={`calendar-event-status ${event.status}`}>{event.status.replace("-"," ")}</span></div>
            {event.kind==="task"&&<button className={`calendar-event-check ${event.status==="done"?"done":""}`} onClick={()=>onToggleTask(event.task)} aria-label="Toggle task completion">{event.status==="done"?<CheckCircle2 size={17}/>:<Circle size={17}/>}</button>}
          </article>):<div className="calendar-agenda-empty"><CalendarDays size={22}/><b>Nothing scheduled here.</b><span>Keep this day open, or add something that matters.</span></div>}
        </div>
        <div className="calendar-agenda-actions"><button className="primary-btn" onClick={()=>onAddTask(selectedDate)}><Plus size={14}/> Add work</button><button className="secondary-btn" onClick={()=>onOpenPlanner(selectedDate)}><Layers3 size={14}/> Open day planner</button></div>
        <div className="calendar-month-summary"><span>{monthTasks.length} items this month</span><span>{monthTasks.filter(e=>e.status==="done"||e.status==="completed"||e.status==="submitted").length} completed / submitted</span></div>
      </aside>
    </div>}
    <div className="calendar-import-teaser panel"><div className="calendar-import-icon"><BookOpen size={18}/></div><div><b>Semester timetable integration</b><p>Coming later: upload your class timetable and let ASCEND place recurring lectures and labs around your existing plans. Your personal tasks stay yours.</p></div><span className="tag">PLANNED</span></div>
  </section>;
}
