# Project memory

## Product intent & audience

- Personal developer portfolio for Padmaja S. with an integrated admin dashboard.
- Backend: the user's existing Supabase project (project ref `moxvgiowercnbnoemjbg`) — dynamic content plus document management via Supabase Storage (`portfolio-documents` bucket).
- Sections: profile, skills, projects, experience, platforms, certificates, achievements, documents — each mapped to its own database table with defined ordering.
- Target audience: potential employers, clients, and professional network; public pages must stay visitor-accessible.
- Live deployment: https://padmaja-dev.vercel.app

## Brand personality & voice

- Professional, polished, production-grade presentation.
- Branding name: "Padmaja S."

## Visual design & UX direction

- Navbar: top-left text logo with blue gradient, animation, consistent font/size/positioning — preserve existing design, colors, animations, responsive layout; avoid rebuilding what works.
- Contact section entries follow a consistent pattern: icon + plain-text line, styled identically across items (email, LinkedIn, now phone). Phone must remain plain text, never a clickable call link.
- Tech stack: Vite + React (JSX), Tailwind CSS, Lucide React icons; `@/` alias maps to `src/`.

## Decisions, constraints & rationale

- Use the user's existing Supabase database and schema; no new database, no data deletion, no dummy/hardcoded content. Additive schema changes are acceptable when user-requested (e.g., new `phone` column via `ALTER TABLE ... ADD COLUMN IF NOT EXISTS`).
- Admin sign-in restricted to the single owner account; public registration blocked at the database level; preserve existing admin credentials.
- Storage: public read for visitors, owner-only write; prior security tightening must remain intact.
- Never expose the service-role key in frontend code.
- Verified (2025 inspection pass): connection config, section-to-table mappings, auth flow, storage permissions/RLS, and migrations are all correct — the failure is infrastructure, not code.
- Root cause of live-site failures (confirmed via DNS + live bundle inspection): the Supabase host `moxvgiowercnbnoemjbg.supabase.co` no longer resolves — project paused or deleted on Supabase's side. Live Vercel build points at that same dead address, causing blank sections and failed admin login. No code fix can resolve it; user must restore/reconnect the project in the Supabase dashboard.
- If restored from pause, the same project URL returns, so the Vercel site should recover without redeploy.
- Bolt-side DB access has been intermittently unavailable (asks to reconnect via Supabase panel); when unreachable, make code changes first and flag the pending DB step to the user with a SQL snippet they can run themselves.
- Deployment target is Vercel; requires Supabase URL and anon key set in Vercel's own environment settings (Vercel doesn't share Bolt's).

## Open questions & assumptions

- Profile now includes a `phone` field (type, admin form below Email, loaded/saved in both update and insert paths, plain-text display with phone icon in Contact). Pending: the `phone` column must be added to the Supabase `profile` table (`ALTER TABLE profile ADD COLUMN IF NOT EXISTS phone text NOT NULL DEFAULT ''`) — user may run it or ask again after reconnecting.
- Awaiting user confirmation that the Supabase project has been restored/reconnected (paused vs deleted status unknown; data recoverability depends on this).
- After restoration: run full end-to-end verification — all sections load live data (including phone field save/display), admin sign-in and session persistence, auth redirect URLs, document preview/view/download, admin upload/replace/remove, RLS policies (public read-only vs admin write), and a fresh production build for Vercel.
- Exact table/column names and RLS policy details not yet captured in memory (verify against migrations if needed).
`