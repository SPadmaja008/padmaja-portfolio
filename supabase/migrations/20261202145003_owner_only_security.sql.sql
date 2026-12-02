/*
# Owner-only security: disable public signup, lock all writes to the owner account

1. Overview
This migration hardens the portfolio's security model. It does NOT change any
table structure, delete data, or alter credentials.

Two changes:
  A. Public signup is disabled at the database level. A trigger on the auth
     users table rejects any attempt to create a new user account through the
     public API. The existing owner account (created 2026-11-25) is untouched
     and can continue to sign in normally.
  B. All write operations (INSERT / UPDATE / DELETE) on portfolio content are
     restricted to the single owner account. Previously any authenticated user
     could write; now only the owner can. Public read access is unchanged:
     visitors can still view and download everything intended to be public.

2. New database objects
  - `public.is_portfolio_owner()` (function, SECURITY DEFINER)
      Returns true only when the current session belongs to the owner account
      (the first user in the auth users table). Used by every write policy.
      EXECUTE is revoked from PUBLIC and anon; granted to authenticated only.
  - `reject_new_signups()` + trigger `reject_new_signups_trigger` on auth.users
      Raises an error for any INSERT into auth.users, which blocks public
      sign-up through the Supabase Auth API.

3. Security changes (Row Level Security)
  For tables: profile, skills, projects, experience, platforms, certificates,
  achievements, documents, settings:
    - SELECT policies ("public_read_*") are UNCHANGED: anon + authenticated
      can read (public visitors can view the portfolio).
    - INSERT/UPDATE/DELETE policies ("owner_*") are RECREATED to require
      `public.is_portfolio_owner()` instead of `true`. A visitor without an
      authenticated owner session can no longer create, edit, replace, or
      delete content. RLS remains ENABLED on every table (never disabled).
  For the `messages` table (contact form):
    - Public INSERT stays open (visitors must be able to send messages).
    - SELECT/DELETE (reading and removing messages) now require the owner.
  For storage (bucket `portfolio-documents`):
    - Public read of stored files is UNCHANGED (visitors can view/download).
    - INSERT / UPDATE / DELETE of stored files now require the owner.
      Only the authenticated owner can upload, replace, or delete files.

4. Important notes
  - No existing rows, tables, or columns are modified or dropped.
  - The owner's existing account, email, and password are untouched.
  - If a second admin were ever needed, the owner would need to change the
    policies or temporarily disable the signup trigger — by design.
  - This migration is safe to re-run (DROP POLICY IF EXISTS / DROP TRIGGER IF
    EXISTS / CREATE OR REPLACE pattern throughout).
*/

-- ============================================================
-- A. Helper: identify the owner account
-- ============================================================
CREATE OR REPLACE FUNCTION public.is_portfolio_owner()
RETURNS boolean
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT auth.uid() IS NOT NULL
    AND auth.uid() = (
      SELECT id FROM auth.users
      ORDER BY created_at ASC
      LIMIT 1
    );
$$;

REVOKE EXECUTE ON FUNCTION public.is_portfolio_owner() FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.is_portfolio_owner() TO authenticated;

-- ============================================================
-- B. Disable public signup at the database level
-- ============================================================
CREATE OR REPLACE FUNCTION public.reject_new_signups()
RETURNS trigger
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
BEGIN
  RAISE EXCEPTION 'Public sign-up is disabled on this project. Only the owner account may sign in.';
END;
$$;

DROP TRIGGER IF EXISTS reject_new_signups_trigger ON auth.users;
CREATE TRIGGER reject_new_signups_trigger
BEFORE INSERT ON auth.users
FOR EACH ROW EXECUTE FUNCTION public.reject_new_signups();

-- ============================================================
-- C. Owner-only write policies for all content tables
--    (public read policies are recreated unchanged for idempotency)
-- ============================================================

-- ---- profile ----
DROP POLICY IF EXISTS "public_read_profile" ON profile;
CREATE POLICY "public_read_profile" ON profile FOR SELECT TO anon, authenticated USING (true);
DROP POLICY IF EXISTS "owner_insert_profile" ON profile;
CREATE POLICY "owner_insert_profile" ON profile FOR INSERT TO authenticated WITH CHECK (public.is_portfolio_owner());
DROP POLICY IF EXISTS "owner_update_profile" ON profile;
CREATE POLICY "owner_update_profile" ON profile FOR UPDATE TO authenticated USING (public.is_portfolio_owner()) WITH CHECK (public.is_portfolio_owner());
DROP POLICY IF EXISTS "owner_delete_profile" ON profile;
CREATE POLICY "owner_delete_profile" ON profile FOR DELETE TO authenticated USING (public.is_portfolio_owner());

-- ---- skills ----
DROP POLICY IF EXISTS "public_read_skills" ON skills;
CREATE POLICY "public_read_skills" ON skills FOR SELECT TO anon, authenticated USING (true);
DROP POLICY IF EXISTS "owner_insert_skills" ON skills;
CREATE POLICY "owner_insert_skills" ON skills FOR INSERT TO authenticated WITH CHECK (public.is_portfolio_owner());
DROP POLICY IF EXISTS "owner_update_skills" ON skills;
CREATE POLICY "owner_update_skills" ON skills FOR UPDATE TO authenticated USING (public.is_portfolio_owner()) WITH CHECK (public.is_portfolio_owner());
DROP POLICY IF EXISTS "owner_delete_skills" ON skills;
CREATE POLICY "owner_delete_skills" ON skills FOR DELETE TO authenticated USING (public.is_portfolio_owner());

-- ---- projects ----
DROP POLICY IF EXISTS "public_read_projects" ON projects;
CREATE POLICY "public_read_projects" ON projects FOR SELECT TO anon, authenticated USING (true);
DROP POLICY IF EXISTS "owner_insert_projects" ON projects;
CREATE POLICY "owner_insert_projects" ON projects FOR INSERT TO authenticated WITH CHECK (public.is_portfolio_owner());
DROP POLICY IF EXISTS "owner_update_projects" ON projects;
CREATE POLICY "owner_update_projects" ON projects FOR UPDATE TO authenticated USING (public.is_portfolio_owner()) WITH CHECK (public.is_portfolio_owner());
DROP POLICY IF EXISTS "owner_delete_projects" ON projects;
CREATE POLICY "owner_delete_projects" ON projects FOR DELETE TO authenticated USING (public.is_portfolio_owner());

-- ---- experience ----
DROP POLICY IF EXISTS "public_read_experience" ON experience;
CREATE POLICY "public_read_experience" ON experience FOR SELECT TO anon, authenticated USING (true);
DROP POLICY IF EXISTS "owner_insert_experience" ON experience;
CREATE POLICY "owner_insert_experience" ON experience FOR INSERT TO authenticated WITH CHECK (public.is_portfolio_owner());
DROP POLICY IF EXISTS "owner_update_experience" ON experience;
CREATE POLICY "owner_update_experience" ON experience FOR UPDATE TO authenticated USING (public.is_portfolio_owner()) WITH CHECK (public.is_portfolio_owner());
DROP POLICY IF EXISTS "owner_delete_experience" ON experience;
CREATE POLICY "owner_delete_experience" ON experience FOR DELETE TO authenticated USING (public.is_portfolio_owner());

-- ---- platforms ----
DROP POLICY IF EXISTS "public_read_platforms" ON platforms;
CREATE POLICY "public_read_platforms" ON platforms FOR SELECT TO anon, authenticated USING (true);
DROP POLICY IF EXISTS "owner_insert_platforms" ON platforms;
CREATE POLICY "owner_insert_platforms" ON platforms FOR INSERT TO authenticated WITH CHECK (public.is_portfolio_owner());
DROP POLICY IF EXISTS "owner_update_platforms" ON platforms;
CREATE POLICY "owner_update_platforms" ON platforms FOR UPDATE TO authenticated USING (public.is_portfolio_owner()) WITH CHECK (public.is_portfolio_owner());
DROP POLICY IF EXISTS "owner_delete_platforms" ON platforms;
CREATE POLICY "owner_delete_platforms" ON platforms FOR DELETE TO authenticated USING (public.is_portfolio_owner());

-- ---- certificates ----
DROP POLICY IF EXISTS "public_read_certificates" ON certificates;
CREATE POLICY "public_read_certificates" ON certificates FOR SELECT TO anon, authenticated USING (true);
DROP POLICY IF EXISTS "owner_insert_certificates" ON certificates;
CREATE POLICY "owner_insert_certificates" ON certificates FOR INSERT TO authenticated WITH CHECK (public.is_portfolio_owner());
DROP POLICY IF EXISTS "owner_update_certificates" ON certificates;
CREATE POLICY "owner_update_certificates" ON certificates FOR UPDATE TO authenticated USING (public.is_portfolio_owner()) WITH CHECK (public.is_portfolio_owner());
DROP POLICY IF EXISTS "owner_delete_certificates" ON certificates;
CREATE POLICY "owner_delete_certificates" ON certificates FOR DELETE TO authenticated USING (public.is_portfolio_owner());

-- ---- achievements ----
DROP POLICY IF EXISTS "public_read_achievements" ON achievements;
CREATE POLICY "public_read_achievements" ON achievements FOR SELECT TO anon, authenticated USING (true);
DROP POLICY IF EXISTS "owner_insert_achievements" ON achievements;
CREATE POLICY "owner_insert_achievements" ON achievements FOR INSERT TO authenticated WITH CHECK (public.is_portfolio_owner());
DROP POLICY IF EXISTS "owner_update_achievements" ON achievements;
CREATE POLICY "owner_update_achievements" ON achievements FOR UPDATE TO authenticated USING (public.is_portfolio_owner()) WITH CHECK (public.is_portfolio_owner());
DROP POLICY IF EXISTS "owner_delete_achievements" ON achievements;
CREATE POLICY "owner_delete_achievements" ON achievements FOR DELETE TO authenticated USING (public.is_portfolio_owner());

-- ---- documents ----
DROP POLICY IF EXISTS "public_read_documents" ON documents;
CREATE POLICY "public_read_documents" ON documents FOR SELECT TO anon, authenticated USING (true);
DROP POLICY IF EXISTS "owner_insert_documents" ON documents;
CREATE POLICY "owner_insert_documents" ON documents FOR INSERT TO authenticated WITH CHECK (public.is_portfolio_owner());
DROP POLICY IF EXISTS "owner_update_documents" ON documents;
CREATE POLICY "owner_update_documents" ON documents FOR UPDATE TO authenticated USING (public.is_portfolio_owner()) WITH CHECK (public.is_portfolio_owner());
DROP POLICY IF EXISTS "owner_delete_documents" ON documents;
CREATE POLICY "owner_delete_documents" ON documents FOR DELETE TO authenticated USING (public.is_portfolio_owner());

-- ---- settings ----
DROP POLICY IF EXISTS "public_read_settings" ON settings;
CREATE POLICY "public_read_settings" ON settings FOR SELECT TO anon, authenticated USING (true);
DROP POLICY IF EXISTS "owner_insert_settings" ON settings;
CREATE POLICY "owner_insert_settings" ON settings FOR INSERT TO authenticated WITH CHECK (public.is_portfolio_owner());
DROP POLICY IF EXISTS "owner_update_settings" ON settings;
CREATE POLICY "owner_update_settings" ON settings FOR UPDATE TO authenticated USING (public.is_portfolio_owner()) WITH CHECK (public.is_portfolio_owner());
DROP POLICY IF EXISTS "owner_delete_settings" ON settings;
CREATE POLICY "owner_delete_settings" ON settings FOR DELETE TO authenticated USING (public.is_portfolio_owner());

-- ---- messages (contact form: public may SEND, only owner may read/delete) ----
DROP POLICY IF EXISTS "public_insert_messages" ON messages;
CREATE POLICY "public_insert_messages" ON messages FOR INSERT TO anon, authenticated WITH CHECK (true);
DROP POLICY IF EXISTS "owner_read_messages" ON messages;
CREATE POLICY "owner_read_messages" ON messages FOR SELECT TO authenticated USING (public.is_portfolio_owner());
DROP POLICY IF EXISTS "owner_delete_messages" ON messages;
CREATE POLICY "owner_delete_messages" ON messages FOR DELETE TO authenticated USING (public.is_portfolio_owner());

-- ============================================================
-- D. Storage: only the owner may upload, replace, or delete files
--    (public read of stored files is unchanged)
-- ============================================================
DROP POLICY IF EXISTS "public_read_portfolio_docs" ON storage.objects;
CREATE POLICY "public_read_portfolio_docs"
ON storage.objects FOR SELECT
TO anon, authenticated
USING (bucket_id = 'portfolio-documents');

DROP POLICY IF EXISTS "auth_insert_portfolio_docs" ON storage.objects;
CREATE POLICY "auth_insert_portfolio_docs"
ON storage.objects FOR INSERT
TO authenticated
WITH CHECK (bucket_id = 'portfolio-documents' AND public.is_portfolio_owner());

DROP POLICY IF EXISTS "auth_update_portfolio_docs" ON storage.objects;
CREATE POLICY "auth_update_portfolio_docs"
ON storage.objects FOR UPDATE
TO authenticated
USING (bucket_id = 'portfolio-documents' AND public.is_portfolio_owner())
WITH CHECK (bucket_id = 'portfolio-documents' AND public.is_portfolio_owner());

DROP POLICY IF EXISTS "auth_delete_portfolio_docs" ON storage.objects;
CREATE POLICY "auth_delete_portfolio_docs"
ON storage.objects FOR DELETE
TO authenticated
USING (bucket_id = 'portfolio-documents' AND public.is_portfolio_owner());
