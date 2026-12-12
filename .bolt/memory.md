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
- Contact section entries follow a consistent pattern: icon + plain-text line, styled identically across items (email, LinkedIn, phone). Phone must remain plain text, never a clickable call link.
- Achievement cards (new public section): trophy icon, title, event name, description, event date; View Proof accent button, Download, and Verify (when verification URL exists); proof preview opens in a modal (inline images, embedded PDF viewer) consistent with certificate/document previews.
- Tech stack: Vite + React (JSX), Tailwind CSS, Lucide React icons; `@/` alias maps to `src/`.

## Decisions, constraints & rationale

- Use the user's existing Supabase database and schema; no new database, no data deletion, no dummy/hardcoded content. Additive schema changes are acceptable when user-requested.
- Admin sign-in restricted to the single owner account; public registration blocked at the database level; preserve existing admin credentials.
- Storage: public read for visitors, owner-only write; prior security tightening must remain intact.
- Never expose the service-role key in frontend code.
- Achievements data fetching was always correct (right `achievements` table, ordered by `sort_order`, no filters); the root cause of missing achievements was that no public component rendered them. A public Achievements section (placed after Certifications) was added, rendering all records; Documents-section "Achievements" card only shows that *document category*, which is separate. Preserve admin Achievements manager and existing records untouched.
- Verified (2025 inspection pass): connection config, section-to-table mappings, auth flow, storage permissions/RLS, and migrations are all correct — the failure is infrastructure, not code.
- Root cause of live-site failures (confirmed via DNS + live bundle inspection): the Supabase host `moxvgiowercnbnoemjbg.supabase.co` no longer resolves — project paused or deleted on Supabase's side. Live Vercel build points at that same dead address, causing blank sections and failed admin login. No code fix can resolve it; user must restore/reconnect the project in the Supabase dashboard.
- If restored from pause, the same project URL returns, so the Vercel site should recover without redeploy.
- Bolt-side DB access has been intermittently unavailable; when unreachable, make code changes first and flag the pending DB step to the user with a SQL snippet they can run themselves.
- Deployment target is Vercel; requires Supabase URL and anon key set in Vercel's own environment settings.

## Open questions & assumptions

- Profile `phone` field implemented in code (admin form below Email, plain-text display with phone icon); pending: add column via `ALTER TABLE profile ADD COLUMN IF NOT EXISTS phone text NOT NULL DEFAULT ''`.
- Awaiting user confirmation that the Supabase project has been restored/reconnected (paused vs deleted status unknown; data recoverability depends on this).
- New public Achievements section verified by build only — live-data rendering (including proof modal, Verify/Download buttons) still needs end-to-end verification once DB connectivity returns.
- After restoration: run full end-to-end verification — all sections load live data (including phone save/display and achievements), admin sign-in and session persistence, auth redirect URLs, document preview/view/download, admin upload/replace/remove, RLS policies (public read-only vs admin write), and a fresh production build for Vercel.
- Exact table/column names and RLS policy details not yet captured in memory (verify against migrations if needed).