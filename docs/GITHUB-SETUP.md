# GitHub repository setup

Target repository: `https://github.com/Shreesh2007/Ascend` (already created, public, default branch `main`).

The repository metadata is readable from the current GitHub connection, but the connection cannot write to it: a harmless create-file permission check returned HTTP 403 `Resource not accessible by integration`. No test file was created and no source was pushed.

The Vercel GitHub App installation is separate from the ChatGPT GitHub connector. The repository must be granted write access to the ChatGPT GitHub connection before it can commit the local ASCEND source. Once write access is available, push the project root (the folder containing `package.json`, `src/`, `public/`, `supabase/`, and `.github/`) to `main`.

Never commit `.env.local`, personal JSON backups, exported reflections, or any service-role key. The checked-in `.env.example` contains empty placeholders only. The GitHub Actions workflow runs the production TypeScript/Vite build for pushes and pull requests to `main`.
