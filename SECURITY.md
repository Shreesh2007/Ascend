# Security policy

ASCEND is a personal, single-user workspace. Please do not commit personal exports, `.env` files, passwords, access tokens, service-role keys, or private reflections.

## Secrets

- Browser builds may contain only the Supabase project URL and public anon/publishable key.
- Never place a Supabase service-role key in `.env`, `.env.local`, source code, screenshots, issues, or pull requests.
- Keep `.env.local` out of Git. The repository includes `.env.example` with empty placeholders.

## Personal data

- Local IndexedDB contains the workspace data for that browser profile.
- JSON backups can include reflections and routine logs; store them privately.
- Cloud snapshots are account-scoped and protected by Supabase Row Level Security. Do not disable RLS.

## Reporting

For a private security concern, contact the repository owner directly rather than opening a public issue with sensitive details.
