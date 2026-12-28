# ASCEND Phase 5 — product and deployment readiness

## Product decisions

- ASCEND is a focused personal operating system, not an AI assistant. No AI API, chatbot, or autonomous agent is included or required.
- IndexedDB remains the local-first source of truth while offline.
- Supabase is the cloud bridge for the same account's devices. After first-sync source selection, snapshot sync runs on app wake/online and every 45 seconds while the app is visible. It is conflict-aware, but is not realtime and is not guaranteed to run while the browser is closed.
- Weekly planning uses one daily execution view and one weekly outcomes view. The redundant Week at a Glance list is removed.
- Semester 4 assessment dates remain user-entered when the official calendar is available.
- Federated Learning progress remains user-maintained; the existing project and milestones are retained.

## Course catalogue provenance

- React Modules 3–11 and Assignments 1–5 are marked complete from screenshots supplied on 28 Dec 2026. Module 12 onward and Assignments 6–9 remain outstanding.
- Python Modules 2–28 are captured. Module 1 was not visible.
- Next.js Modules 1–14 and four assignments are captured.
- Cybersecurity Modules 2–13 and the visible assignments are captured. Missing module/assignment fields remain unknown rather than guessed.
- TypeScript is a lightweight, self-directed essentials track. The user plans to learn from short videos and practise rather than follow a mapped course.

## Current integration state — 28 Dec 2026

- Vercel project `ascend` exists, is configured for Vite with Node.js 22, `npm run build`, and `dist` output.
- The Vercel project has the Supabase project URL and browser-safe publishable key configured for production, preview, and development.
- Vercel deployment protection/SSO is disabled so the eventual public app URL will not be hidden behind team-member login. Supabase remains the app's own account authentication layer.
- The GitHub repository `Shreesh2007/Ascend` exists but is empty. The connected ChatGPT GitHub integration returned HTTP 403 when a temporary write-access check was attempted; no file was created and no source was pushed.
- The Supabase SQL schema has not been verified as applied. No production deployment exists yet. Live authentication and cross-device sync have not been smoke-tested.

## Remaining activation steps

1. Grant the connected ChatGPT GitHub integration write access to `Shreesh2007/Ascend` (this is separate from installing the Vercel GitHub App).
2. Run `supabase/schema.sql` in the existing Supabase project's SQL Editor.
3. After deployment, add the production app URL to Supabase Auth's allowed redirect URLs and set the Site URL.
4. Create an ASCEND account on the first device and choose the correct first-sync source; sign into the same account on the second device.
5. Export a JSON backup before the first cloud sync and before resolving a conflict.

Only the public anon/publishable key belongs in the browser. Never use a service-role key in the frontend.
