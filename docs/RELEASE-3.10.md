# ASCEND 3.10 — Roadmap Repair

## Fixed
- Corrected startup ordering: active skill tracks are created before course catalogue seeding.
- Course seeding resolves tracks by their visible names, not hard-coded IDs.
- Duplicate visible tracks are consolidated into one track, with roadmap records reassigned to the retained track.
- Legacy generic placeholders are removed before detailed course entries are seeded.
- Existing roadmap lecture progress is preserved when catalogue metadata is refreshed.
- Package version updated to 3.10.0.

## Roadmap content
- React: Modules 3–18; assignments 1–9.
- Python: Modules 2–28; 10 assignments.
- TypeScript: five focused learning/project checkpoints.
- Next.js: 14 modules; four assignments.
- Cybersecurity: Modules 2–13; 19 assignments.

Python and Cybersecurity Module 1 are intentionally omitted because their course screenshots were not supplied. Some course screenshots provided only module-level lecture totals, not individual lecture names; those are tracked as counts rather than invented lecture records.

## Upgrade and validation
The repair is idempotent and does not ask users to clear IndexedDB or reset the workspace. Back up the workspace before upgrading. Run `npm install` and `npm run build` before deployment.

A production build was not verified in the packaging environment because `npm install` did not complete within the available execution window.
