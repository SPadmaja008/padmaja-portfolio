# Project memory

## Product intent & audience

- Personal developer portfolio for Padmaja S. with an integrated admin dashboard.
- Backend: the user's existing Supabase project — dynamic content plus document management via Supabase Storage (`portfolio-documents` bucket).
- Sections: profile, skills, projects, experience, platforms, certificates, achievements, documents — each mapped to its own database table with defined ordering.
- Target audience: potential employers, clients, and professional network; public pages must stay visitor-accessible.

## Brand personality & voice

- Professional, polished, production-grade presentation.
- Branding name: "Padmaja S."

## Visual design & UX direction

- Navbar: top-left text logo with blue gradient, animation, consistent font/size/positioning — preserve existing design, colors, animations, responsive layout; avoid rebuilding what works.
- Tech stack: Vite + React (JSX), Tailwind CSS, Lucide React icons; `@/` alias maps to `src/`.

## Decisions, constraints & rationale

- Use the user's existing Supabase database and schema; no new database, no schema changes, no data deletion.
- Admin sign-in restricted to the single owner account; public registration is blocked at the database level.
- Storage: public read for visitors, owner-only write; storage rules from a prior security tightening must remain intact.
- Verified (2025 inspection pass): connection config, section-to-table mappings, auth flow, storage permissions/RLS, and migrations are all correct — no code fixes needed.
- Deployment target is Vercel; requires Supabase URL and anon key set in Vercel's own environment settings (Vercel doesn't share Bolt's).

## Open questions & assumptions

- Bolt-side Supabase connection was in a disconnected state ("Failed to fetch" network errors); user must reconnect the existing project via Bolt's Supabase panel — awaiting confirmation before final verification pass.
- After reconnection: re-verify queries, auth, storage permissions, RLS, and a production build for Vercel.
- Exact table/column names and RLS policy details not yet captured in memory (verify against migrations if needed).