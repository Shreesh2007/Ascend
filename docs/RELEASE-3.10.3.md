# ASCEND 3.10.3 — Build corrections

This release corrects the TypeScript build errors reported while building 3.10.2.

## Changes
- Dexie transactions that exceed the TypeScript overload's positional-table limit now pass their tables as an array. This covers backup restore, default seeding, and cloud snapshot replacement.
- Removed unreachable legacy `Projects & Research` comparisons; `Area` is already restricted to the canonical `Projects / Research` value.
- Removed an unused `isPython` destructured value from the roadmap card renderer.
- Retains the detailed course seeders and service-worker update/cache behavior from 3.10.2.

## Build verification
The previous user build log contained six TypeScript errors. The corresponding source locations have been corrected. A complete `npm run build` could not be run in this packaging environment because dependencies could not be installed (network/install timeout). Run `npm install` and `npm run build` locally before deploying.

## Data safety
No IndexedDB reset or database deletion is part of this release. Back up the workspace before deployment as a normal precaution.
