# ASCEND integration status

Updated: 2026-12-28

## Supabase

- Project URL: `https://fiuanxkoetkwxkksehjp.supabase.co`
- Project ref: `fiuanxkoetkwxkksehjp`
- Vercel project: `ascend` (`prj_gz5hI1JoNSMgaeGKPySyeMaF36Bw`)
- `VITE_SUPABASE_URL` is configured in the ASCEND Vercel project for production, preview and development.
- `VITE_SUPABASE_ANON_KEY` is configured with the supplied `sb_publishable_…` key for production, preview and development. It is browser-safe; never use a service-role key in the frontend.
- The Supabase schema has **not** been verified as applied. For a fresh project, run `supabase/schema.sql` in the Supabase SQL Editor. For a compatible existing ASCEND database, use the documented snapshot migration instead.
- After the deployment URL is known, add it to Supabase Auth's allowed redirect URLs and Site URL.

## GitHub

- Intended repository: `https://github.com/Shreesh2007/Ascend`
- Repository metadata was verified; it is empty and uses `main` as its default branch.
- The GitHub connector can read repository metadata but its write request returned HTTP 403 (`Resource not accessible by integration`) when attempting to create a temporary test file. No test file was created and no source was pushed.
- The connected GitHub app/integration therefore still needs write access to this repository before the source can be committed. Do not confuse the Vercel GitHub App installation with the separate ChatGPT GitHub connector permission.

## Vercel

- A separate Vercel project named `ascend` exists and is configured for Vite, `npm run build`, `npm install`, and `dist` output.
- Node.js is pinned to 22.x.
- Vercel SSO/Deployment Protection was disabled for this project so the eventual public app URL is not hidden behind team-member login. The app's own Supabase authentication remains the user-access control.
- The project has no deployment or domain yet. It is not linked to `Shreesh2007/Ascend`; the Vercel GitHub namespace is visible, but the project remains unlinked.
- No production deployment is claimed.

## Sync model

- IndexedDB remains the local-first source while offline.
- Authenticated workspace snapshots sync automatically on app wake/online and every 45 seconds while visible.
- Revision checks stop stale writes; simultaneous changes still require explicit conflict resolution.
- Private reflections are not included in cloud sync; JSON backups include them.
- Live authentication and cross-device sync remain unverified until the schema is applied and the app is deployed.
