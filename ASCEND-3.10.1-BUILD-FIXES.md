# ASCEND 3.10.1 — Build fixes

This is the corrected 3.10 source package following the user's TypeScript build log.

Fixes included:
- Dexie transactions with many tables now use the supported table-array overload.
- Vite client environment typings added.
- Obsolete impossible Area comparisons removed.
- Unused roadmap destructuring removed.
- Roadmap initialization/seed ordering from 3.10 retained.

No user database reset is required. Existing browser data and Supabase settings are not intentionally cleared by these changes.

Verification limitation: dependency installation timed out in the build environment, so the full TypeScript/Vite build remains to be run locally (`npm install`, then `npm run build`).
