# ASCEND — Personal Operating System

ASCEND 3.9 is a local-first personal operating system for academics, technical learning, projects/research, daily execution, routines and reflection.

## Included in this build

### Phase 5 — course reconciliation and cross-device sync readiness
- Reconciled React Modules 3–11 as complete from the latest course screenshots; Module 12 onward remains open.
- Added the five completed React assignment checkpoints and retained Assignments 6–9 as outstanding.
- Kept the course platform checkpoint of 33/57 lectures (58%) as a dated aggregate reference; module-level counters remain editable and preserve future progress.
- Confirmed the planner has one daily execution surface and one weekly outcomes surface; the redundant Week at a Glance list is removed.
- ASCEND has no AI feature, AI dependency or AI API by design. The core app remains useful offline and locally.
- Course catalogues are seeded for Python (Modules 2–28, 386 visible lectures), Next.js (Modules 1–14, 68 lectures), and Cybersecurity (visible Modules 2–13 plus all 19 assignment titles, including Assignment 6).
- Cybersecurity Module 7 (2h39, 3 lectures) and Module 10 (1h14, 2 lectures) have their screenshot details restored.
- React Modules 3–11 are marked complete from the screenshots; Module 12 onward remains outstanding. The course platform checkpoint of 33/57 is retained as a separate aggregate from the 55 visible module lectures.

### Planner refinement — 3.5
- Reworked the seven-day selector into compact day cards with completion meters and planned-hour summaries; today's date receives a distinct marker.
- Strengthened the visual hierarchy between daily execution, work areas, courses, units and topic tickers.
- Improved weekly outcomes with clearer grouping, progress presentation and a sticky desktop panel that returns to normal flow on smaller screens.
- Added responsive spacing and typography refinements across the planner.

### Planner refinement — 3.4
- Reduced repeated course/unit titles inside academic task rows; the course and unit headings provide the context once.
- Added per-course selected-syllabus progress and clearer distinction between syllabus-topic completion and task-block completion.
- Expanded daily metrics to show scheduled blocks, completed blocks, planned focus and actual logged focus.
- Improved mobile layout for the four daily metrics.



### Data safety and workspace settings
- Full JSON export for every user-data table, including private reflections. Internal sync metadata is intentionally regenerated after restore. New backups use format v2; restore remains compatible with v1 backups from earlier ASCEND builds.
- Full-replacement restore with format, record-ID, duplicate-ID and relationship validation; confirmation required before replacing local data.
- Restore clears the prior sync baseline so imported local data cannot be mistaken for an already-synchronized copy.

### Supabase account and cloud workspace
- Email/password account creation, sign-in, persistent session and sign-out.
- Versioned per-user workspace snapshot stored in Supabase JSONB behind Row Level Security.
- Compare-and-swap revision writes prevent a stale device from silently overwriting a newer cloud snapshot.
- First-sync source choice: explicitly keep the current device or restore the cloud copy.
- Later sync detects local-only changes, cloud-only changes and simultaneous edits; simultaneous edits pause for an explicit choice.
- Personal reflections are excluded from cloud sync by default and remain on the device. They are included in manual JSON backups.
- After sign-in and first-sync source selection, snapshot sync runs on app wake/online and every 45 seconds while the app is visible. It is not a realtime subscription or guaranteed background sync service.

### Academics
- Semester 4 canonical course list and supplied topic-level syllabus for PQT, Social Engineering, AI, DAA, DBMS and IoT.
- Unit/topic checklists and automatic topic, unit, course and semester syllabus progress.
- DAA Unit 1 pre-marked complete, based on the user's stated progress.
- DBMS labelled internal-only/no end-semester exam.
- Academic tasks can include multiple syllabus subtopics; completing the task updates all selected topic completion states.

### Daily and weekly planning
- Seven-day week strip with day selection and previous/next week navigation. Daily execution has a four-part pulse: scheduled blocks, completion, planned focus and logged actual focus.
- Course-first daily planning: Area → Course → Unit → multi-select subtopics; description is optional. Technical Roadmap and Projects / Research use their own linked track/milestone selectors.
- Weekly outcomes use the same hierarchy and are grouped around the Monday–Sunday week. Auto-planning uses a fixed five-hour planning cap and never asks for an energy rating.
- Each planner record belongs to exactly one of the three Areas. Academic entries require a course and unit; roadmap entries require a track and item; project entries require a project and can optionally name a milestone.
- Log actual minutes and compare planned vs actual time.
- Weekly outcomes and scheduled work grouped by course/unit, roadmap track or project. Daily academic cards show per-course task completion and a syllabus-topic progress bar. Topic tickers are explicitly labelled as syllabus completion; the separate task control marks the scheduled work block complete.
- Private weekly review with actual task/study/academic/roadmap/habit metrics and reflection prompts.
- Reschedule tasks to another date; preserve task completion state and history.

### Technical roadmap
- Seeded learning tracks for React, Python, GenAI Prompting, TypeScript, Next.js and Cybersecurity. DSA practice is summarised separately in the LeetCode page; DSA remains outside the roadmap and is tracked only through LeetCode counts.
- Add modules, lectures, assignments, problem sets, concepts and projects; import full catalogues from CSV or JSON and mark each item to-do, in progress or done.
- Skill progress is calculated from completed roadmap items, with a dated course-level checkpoint used only where lecture-level completion records are not yet available.

### Projects and research
- Project records and per-project milestones.
- Add and complete milestones; progress is derived from milestone completion.
- Optional GitHub URL and target date; project status can be changed.
- The Federated Learning Research record and its milestone sequence are seeded on a fresh install. ASCEND itself is not listed as a project.

### Discipline and reflection
- Daily habit check-ins for Exercise (15 minutes), Meditation (10 minutes), Bhagawad Gita, waking early, sleeping on time and Naam Jaap (254). Reading is not a habit.
- Add habits and keep daily logs; the weekly review can inspect the full habit history.
- Private reflections stored in local IndexedDB by this build.

## Tech stack
- React + TypeScript + Vite
- Dexie / IndexedDB for local persistence
- Supabase Auth + Postgres JSONB workspace snapshots with revision-checked writes
- PWA manifest and service worker

## Run locally

```bash
npm install
npm run dev
```

Build:

```bash
npm run build
```

## Backup and restore

Open **Settings** in the sidebar to export a complete JSON backup of all local tables or restore from a previous ASCEND backup. Restore is a full replacement, not a merge: the app validates the backup structure and record IDs, then asks for confirmation before replacing the current local dataset. Export a fresh backup before restoring if you want to preserve the current state. Backups include private reflections and routine logs, so keep the downloaded file somewhere secure.

## Supabase

Copy `.env.example` to `.env.local` and fill in the public project URL and anon key:

```env
VITE_SUPABASE_URL=https://YOUR_PROJECT.supabase.co
VITE_SUPABASE_ANON_KEY=YOUR_PUBLIC_ANON_KEY
```

For a fresh Supabase project, run the complete `supabase/schema.sql` in the SQL editor. For any existing ASCEND 2.2 or 3.0 Supabase project, run `supabase/migrations/20261228_workspace_snapshot_v2.sql`. It creates the snapshot table if needed and installs the schema-v2 RPC. Do not put a service-role key in frontend environment variables.

After adding `.env.local` and restarting the app, open **Settings → Cloud & sync**, create an account or sign in, then choose **Use this device** or **Use cloud copy** for the first sync. Later, use **Sync now**. If both local and cloud copies have changed since the last sync, ASCEND pauses and asks which full syncable workspace to keep. Export a backup before choosing either side in a conflict. Email confirmation may be required depending on the Supabase Auth settings.

Cloud sync is snapshot-based and runs automatically when the app wakes or reconnects, plus every 45 seconds while the app is visible. It is not a realtime push subscription; hidden tabs pause periodic sync. Revision checks prevent silent stale writes. If both devices have changed, sync pauses for an explicit whole-workspace choice. Reflections are deliberately excluded from cloud snapshots and remain local; manual backups include them. There is no field-level merge, durable retry queue or multi-user collaboration.

## Progress rules
- Academic syllabus percentages are derived from completed syllabus topics.
- Roadmap percentages are derived from completed roadmap milestones.
- Project percentages are derived from completed project milestones.
- Weekly planner completion is derived from task status.
- Habit completion is a daily log, not a permanent task completion metric.

## Data safety
- Data is stored in this browser's IndexedDB. Clearing browser site data can remove it.
- Keep periodic JSON backups. Restore replaces the current local dataset; it does not merge records.
- Do not enter passwords, API secrets, or highly sensitive information.

## Known boundaries in this build
- No AI API or autonomous planning assistant is included by design.
- No background/realtime sync, automatic retry queue, field-level merge or multi-user collaboration is implemented. Conflict resolution is whole-workspace source selection.
- Python Modules 2–28, Next.js Modules 1–14 and visible Cybersecurity Modules 2–13 are seeded from the supplied course screenshots; missing details are not fabricated.
- Time logs are a single actual-minutes value per task rather than a start/stop timer or multi-session time ledger.
- The production build has not yet been verified locally in this environment because `npm install` timed out. Vercel previously built the app once after dependencies installed but failed on a later build because npm blocked the esbuild install script; `package.json` now explicitly permits only esbuild install scripts. Re-run CI/build after the repository is populated. The Supabase SQL schema and auth/sync workflow have not yet been exercised against the supplied live project.


## ASCEND 3.5 — Planner visual refinement

## ASCEND 3.4 — Course-first planner and workspace cleanup

### Academics
- Syllabus completion remains the sole topic-progress signal. Topic confidence/mastery controls have been removed.
- Study sessions support multiple selected syllabus subtopics, a chosen study date (including past dates), activity and notes. The history is grouped by month and day, and lifetime study time is displayed above the log.
- When a session includes multiple subtopics, its minutes are apportioned across them for topic-level study-time summaries.
- A simple spaced-revision reminder queue schedules the first revisit one day after a logged session; the user can defer the next reminder by 1, 3 or 7 days. This is a reminder queue, not an AI memory model.
- Assessments support assignment, quiz, internal, project and exam types, due dates and status. Dated assessments create preparation tasks.

### Planner
- The week always starts Monday and ends Sunday; the displayed date range is calculated automatically.
- The only planner Areas are Academics, Technical Roadmap and Projects / Research. Academic work follows Course → Unit → multi-select subtopics; technical work follows Roadmap track → item; project work follows Project → optional milestone. Descriptions are optional. Daily work is grouped by course and unit, and weekly outcomes plus scheduled work are grouped by course/track/project. The daily intention and energy controls are removed.
- Task descriptions and linked syllabus/roadmap item names are visible directly on task cards.

### Technical roadmap and LeetCode
- Roadmap items can represent modules, lectures, assignments, concepts and projects. CSV/JSON import is available for catalogues supplied later.
- DSA is not shown in the Roadmap. The LeetCode page is a summary only: Easy, Medium, Hard, calculated total, and next revision date. Individual problems stay on LeetCode.
- The LeetCode page uses manual count entry because the previous unofficial stats endpoint was unreliable and no stable supported public API is available to depend on. The total and 250-problem progress are calculated automatically.
- Existing Notion course records were imported as completed historical tracks: Full Stack has 182/182 lectures, 16 modules, 9 approved assignments and a passed final assessment.
- The separate React course is seeded with Modules 3–18 and supplied durations/lecture counts. Modules 3–11 are marked complete from the 28 Dec screenshots; Module 12 onward remains open. The course platform also showed an aggregate checkpoint of 33/57 lectures (58%); the app derives its live percentage from the 55 visible module lectures so future module updates change the percentage automatically. Assignments 1–5 are complete; Assignments 6–9 remain open. Python Modules 2–28 are seeded from the supplied catalogue; Module 1 was not visible in the screenshots.

### Weekly reviews, projects and routine
- Weekly reviews are saved once per week and archived in collapsible month groups. Existing December records are retained; January 2027 onward builds its own monthly archive.
- ASCEND is removed from Projects. Federated Learning remains as the research project.
- Routine defaults include Exercise (15 min), Meditation (10 min), Bhagawad Gita, waking early, sleeping on time and a simple daily Naam Jaap (254) check-in. Duplicate Federated Learning project records, duplicate habits and legacy DSA roadmap tracks are reconciled during startup.

### Data and migration
- Dexie schema v6 adds the multi-topic/date indexes while retaining prior study sessions and records.
- Cloud snapshots remain schema v2 because the added fields are optional JSON properties within existing tables. Existing sync records are preserved.
- JSON backups include all current workspace tables and remain backward-compatible with v1/v2 backups. Reflections remain local-only and excluded from cloud sync.

### Current limitations
- Cross-device sync requires the Supabase schema to be applied and a user account on both devices. Sync is snapshot-based, runs while the app is active, and pauses on simultaneous edits for an explicit whole-workspace conflict choice; it is not realtime, does not run reliably while the browser is closed, and does not merge individual fields.
- The Vercel project and browser-safe Supabase environment variables are configured, but no production deployment exists yet. The Supabase SQL schema has not been confirmed as applied, and live authentication/cross-device sync have not been smoke-tested. A production build could not be verified in this environment because package installation timed out.
- Individual lecture titles were not supplied for Python, Next.js or Cybersecurity, so these courses use module-level lecture counters. Python and Cybersecurity screenshots omitted Module 1; Cybersecurity also omitted lecture counts for Modules 7 and 10 and the title of Assignment 6.


## ASCEND 3.8 — Phase 5 course reconciliation

- React progress now reflects the latest supplied screenshots: Modules 3–11 complete, Modules 12–18 remaining, Assignments 1–5 complete and Assignments 6–9 outstanding.
- Existing user progress on remaining React modules and assignments is preserved during startup reconciliation.
- Removed the duplicate React final-project row; Assignment 9 is the course project checkpoint.
- No AI service or AI API is required or included.

## ASCEND 3.7 — Course catalogue integration

- Replaced generic Python, Next.js and Cybersecurity roadmap placeholders with the supplied course modules, durations, lecture counts and assignment checkpoints.
- Added per-module lecture counters; course progress is calculated from completed lecture counts and assignment/project completion is shown separately.
- Missing screenshot details are explicitly left blank rather than inferred.

## ASCEND 3.6 — Planner simplification

- Removed the separate “Week at a Glance” task list. The seven-day selector, Daily Execution panel and Weekly Outcomes panel remain the single planner surfaces. This avoids a redundant list that duplicated scheduled tasks and could appear inconsistent with weekly outcomes.

### Course catalogue integration (28 Dec 2026)
Python Modules 2–28 are entered with recorded durations and lecture counts (386 visible lectures), plus 10 assignment checkpoints; Module 1 was not included in the screenshots. Next.js Modules 1–14 are entered with all 68 lecture counts and four assignments. Cybersecurity Modules 2–13 and 18 visible assignment checkpoints are entered; Module 1, Module 7/10 lecture counts, and Assignment 6 details were not visible and are not fabricated. Lecture progress uses per-module increment/decrement controls; course progress is calculated from visible lecture counts, while assignments and projects are tracked separately. Individual lecture titles were not supplied, so the app records counts instead of inventing lecture names.


## ASCEND 3.10 — Roadmap Repair

This release fixes roadmap initialization so detailed course catalogues are seeded only after their parent skill tracks exist. It resolves existing tracks by display name rather than assuming a fixed database ID, consolidates duplicate React/Python/TypeScript/Next.js/Cybersecurity tracks, removes legacy placeholder entries, and preserves existing item progress while refreshing catalogue metadata.

Included roadmap catalogues: React (Modules 3–18 and assignments), Python (Modules 2–28 and assignments), TypeScript essentials path, Next.js (14 modules and assignments), and Cybersecurity (Modules 2–13 and assignments). Module 1 for Python and Cybersecurity remains intentionally absent because it was not present in the supplied course screenshots.

**Upgrade note:** 3.10 runs an idempotent local database repair during startup. It does not require deleting browser data or resetting the workspace. Back up your workspace from Settings before upgrading as a general precaution.

**Verification note:** The release source was inspected and the roadmap bootstrap path repaired. A full production build could not be completed in this environment because dependency installation did not finish; verify with `npm install` followed by `npm run build` before deployment.


## Release 3.10.3
See [docs/RELEASE-3.10.3.md](docs/RELEASE-3.10.3.md) for the build corrections and verification status.
#   A s c e n d  
 