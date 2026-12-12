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
- Public navbar includes an Achievements link (between Certifications and Contact) on desktop and mobile; it smooth-scrolls to the standalone Achievements section and inherits the existing active-highlight link system.
- Contact section entries: icon + plain-text line, styled identically across items (email, LinkedIn, phone). Phone stays plain text, never a clickable call link.
- Achievement cards (public section): trophy icon, title, event name, description, event date; View Proof accent button, Download, and Verify (when verification URL exists); proof preview opens in a modal (inline images, embedded PDF viewer) consistent with certificate/document previews.
- Public Documents section grid: Certifications, Internship Proofs, Achievements, and Projects boxes (replaced "Other Documents"). Projects box shares the same card styling, showing title, description, and links (Code/GitHub, Live, Demo opening the same video modal as the Projects section, Docs — shown only when set).
- Tech stack: Vite + React (JSX), Tailwind CSS, Lucide React icons; `@/` alias maps to `src/`.

## Decisions, constraints & rationale

- Use the user's existing Supabase database and schema; no new database, no data deletion, no dummy/hardcoded content. Additive schema changes acceptable when user-requested.
- Admin sign-in restricted to the single owner account; public registration blocked at the database level; preserve existing admin credentials.
- Storage: public read for visitors, owner-only write; prior security tightening must remain intact.
- Never expose the service-role key in frontend code.
- Documents "Projects" box reads directly from the existing Projects table (single source of truth with the Featured Projects section) — no duplicate records; admin edits propagate to both.
- Admin sidebar reordered per user priority: Projects, Certifications, Achievements, Experience (which contains internship proofs) at top, then Dashboard, Home Page, Skills, Platforms, Documents, Settings. Existing managers and CRUD behavior unchanged.
- Experience section's label kept (covers education); internship proofs live under Experience in admin.
- Achievements data fetching was always correct (right `achievements` table, ordered by `sort_order`); the original gap was that no public component rendered them — a public Achievements section (after Certifications) now exists. Documents-section "Achievements" card shows only that *document category*.
- Root cause of live-site failures (confirmed via DNS + live bundle inspection): Supabase host `moxvgiowercnbnoemjbg.supabase.co` no longer resolves — project paused/deleted on Supabase's side. No code fix possible; user must restore/reconnect in the Supabase dashboard. If restored from pause, same URL returns and Vercel site recovers without redeploy.
- Bolt-side DB access intermittently unavailable; when unreachable, make code changes first and flag the pending DB step with a runnable SQL snippet.
- Deployment target: Vercel; requires Supabase URL and anon key in Vercel's environment settings.

## Open questions & assumptions

- Profile `phone` field implemented in code; pending: `ALTER TABLE profile ADD COLUMN IF NOT EXISTS phone text NOT NULL DEFAULT ''`.
- Awaiting user confirmation the Supabase project is restored/reconnected (paused vs deleted unknown; data recoverability depends on it).
- Documents Projects box, admin nav reorder, and navbar Achievements link verified by build only — need end-to-end verification (live data, smooth scroll, active highlight, video demo modal) once DB connectivity returns.
- New public Achievements section also still needs live-data rendering verification (proof modal, Verify/Download buttons).
- After restoration: full end-to-end verification — all sections load live data (including phone save/display, achievements, Documents Projects box), admin sign-in and session persistence, auth redirect URLs, document preview/view/download, admin upload/replace/remove, RLS policies (public read-only vs admin write), and a fresh production build for Vercel.
- Exact table/column names and RLS policy details not yet captured in memory (verify against migrations if needed).