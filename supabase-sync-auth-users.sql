-- ==============================================================================
-- GANACUTS VISUALS — SYNC ALL AUTH USERS & AUTO-IMPORT FUTURE GOOGLE SIGN-INS
-- Run this in your Supabase Dashboard:
-- 1. Open: https://supabase.com/dashboard/project/urrvvmmurxjwqocrpxct/sql
-- 2. Click 'New query'
-- 3. Paste this script and click 'Run'
-- ==============================================================================

-- 1. Ensure all columns exist on public.applicants table
ALTER TABLE public.applicants ADD COLUMN IF NOT EXISTS phone TEXT;
ALTER TABLE public.applicants ADD COLUMN IF NOT EXISTS city TEXT DEFAULT 'Remote';
ALTER TABLE public.applicants ADD COLUMN IF NOT EXISTS tools TEXT DEFAULT '';
ALTER TABLE public.applicants ADD COLUMN IF NOT EXISTS languages TEXT DEFAULT 'English, Telugu';
ALTER TABLE public.applicants ADD COLUMN IF NOT EXISTS portfolio TEXT DEFAULT '';
ALTER TABLE public.applicants ADD COLUMN IF NOT EXISTS specialization TEXT DEFAULT 'Video Editing';
ALTER TABLE public.applicants ADD COLUMN IF NOT EXISTS rate TEXT DEFAULT 'Negotiable';
ALTER TABLE public.applicants ADD COLUMN IF NOT EXISTS password TEXT DEFAULT '1234';
ALTER TABLE public.applicants ADD COLUMN IF NOT EXISTS status TEXT DEFAULT 'pending';
ALTER TABLE public.applicants ADD COLUMN IF NOT EXISTS admin_feedback TEXT DEFAULT '';
ALTER TABLE public.applicants ADD COLUMN IF NOT EXISTS applied_at TEXT;
ALTER TABLE public.applicants ADD COLUMN IF NOT EXISTS assigned_project JSONB DEFAULT NULL;
ALTER TABLE public.applicants ADD COLUMN IF NOT EXISTS submitted_draft JSONB DEFAULT NULL;
ALTER TABLE public.applicants ADD COLUMN IF NOT EXISTS avatar_url TEXT DEFAULT NULL;
ALTER TABLE public.applicants ADD COLUMN IF NOT EXISTS role TEXT DEFAULT 'editor';
ALTER TABLE public.applicants ADD COLUMN IF NOT EXISTS is_manager BOOLEAN DEFAULT FALSE;
ALTER TABLE public.applicants ADD COLUMN IF NOT EXISTS editor_tier TEXT DEFAULT 'normal';
ALTER TABLE public.applicants ADD COLUMN IF NOT EXISTS admin_description TEXT DEFAULT '';
ALTER TABLE public.applicants ADD COLUMN IF NOT EXISTS is_approved BOOLEAN DEFAULT FALSE;
ALTER TABLE public.applicants ADD COLUMN IF NOT EXISTS is_deleted BOOLEAN DEFAULT FALSE;
ALTER TABLE public.applicants ADD COLUMN IF NOT EXISTS payouts JSONB DEFAULT '[]'::jsonb;
ALTER TABLE public.applicants ADD COLUMN IF NOT EXISTS updated_at TIMESTAMPTZ DEFAULT NOW();

-- 2. Ensure RLS allows full read and write access for multi-device sync
ALTER TABLE public.applicants ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS "Allow all on applicants" ON public.applicants;
CREATE POLICY "Allow all on applicants" 
ON public.applicants 
FOR ALL 
TO public, anon, authenticated 
USING (true) 
WITH CHECK (true);

-- 3. ONE-TIME MIGRATION / BACKFILL:
-- Import all existing users from auth.users (Google & email logins) into public.applicants
INSERT INTO public.applicants (
  id,
  name,
  email,
  city,
  tools,
  languages,
  portfolio,
  specialization,
  rate,
  status,
  is_approved,
  editor_tier,
  avatar_url,
  applied_at,
  created_at
)
SELECT
  'app_' || replace(u.id::text, '-', ''),
  COALESCE(
    NULLIF(u.raw_user_meta_data->>'full_name', ''),
    NULLIF(u.raw_user_meta_data->>'name', ''),
    NULLIF(split_part(u.email, '@', 1), ''),
    'Creative Editor'
  ),
  u.email,
  'Remote',
  'Premiere Pro, After Effects',
  'English, Telugu',
  '',
  'Video Editing',
  'Negotiable',
  'pending',
  false,
  'normal',
  COALESCE(u.raw_user_meta_data->>'avatar_url', u.raw_user_meta_data->>'picture', NULL),
  to_char(COALESCE(u.created_at, NOW()), 'DD Mon YYYY'),
  COALESCE(u.created_at, NOW())
FROM auth.users u
WHERE u.email IS NOT NULL
  AND NOT EXISTS (
    SELECT 1 FROM public.applicants a
    WHERE (a.email IS NOT NULL AND LOWER(a.email) = LOWER(u.email))
       OR a.id = ('app_' || replace(u.id::text, '-', ''))
       OR a.id = u.id::text
  );

-- Update existing records if avatar or name was missing
UPDATE public.applicants a
SET 
  avatar_url = COALESCE(a.avatar_url, u.raw_user_meta_data->>'avatar_url', u.raw_user_meta_data->>'picture'),
  name = CASE 
    WHEN (a.name IS NULL OR a.name = '' OR a.name = 'Editor' OR a.name = 'Creative Editor')
    THEN COALESCE(NULLIF(u.raw_user_meta_data->>'full_name', ''), NULLIF(u.raw_user_meta_data->>'name', ''), a.name)
    ELSE a.name 
  END
FROM auth.users u
WHERE a.email IS NOT NULL AND LOWER(a.email) = LOWER(u.email);

-- 4. AUTOMATIC DATABASE TRIGGER:
-- Any future user who signs in with Google will INSTANTLY be inserted into public.applicants
CREATE OR REPLACE FUNCTION public.handle_new_auth_user()
RETURNS TRIGGER 
SECURITY DEFINER
SET search_path = public
LANGUAGE plpgsql
AS $$
DECLARE
  v_name TEXT;
  v_avatar TEXT;
  v_app_id TEXT;
BEGIN
  IF new.email IS NULL THEN
    RETURN new;
  END IF;

  v_name := COALESCE(
    NULLIF(new.raw_user_meta_data->>'full_name', ''),
    NULLIF(new.raw_user_meta_data->>'name', ''),
    NULLIF(split_part(new.email, '@', 1), ''),
    'Creative Editor'
  );

  v_avatar := COALESCE(
    new.raw_user_meta_data->>'avatar_url',
    new.raw_user_meta_data->>'picture',
    NULL
  );

  v_app_id := 'app_' || replace(new.id::text, '-', '');

  IF NOT EXISTS (
    SELECT 1 FROM public.applicants 
    WHERE (email IS NOT NULL AND LOWER(email) = LOWER(new.email))
       OR id = v_app_id
       OR id = new.id::text
  ) THEN
    INSERT INTO public.applicants (
      id,
      name,
      email,
      city,
      tools,
      languages,
      portfolio,
      specialization,
      rate,
      status,
      is_approved,
      editor_tier,
      avatar_url,
      applied_at,
      created_at
    ) VALUES (
      v_app_id,
      v_name,
      new.email,
      'Remote',
      'Premiere Pro, After Effects',
      'English, Telugu',
      '',
      'Video Editing',
      'Negotiable',
      'pending',
      false,
      'normal',
      v_avatar,
      to_char(NOW(), 'DD Mon YYYY'),
      NOW()
    );
  END IF;

  RETURN NEW;
END;
$$;

DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users;
CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW
  EXECUTE FUNCTION public.handle_new_auth_user();

DROP TRIGGER IF EXISTS on_auth_user_updated ON auth.users;
CREATE TRIGGER on_auth_user_updated
  AFTER UPDATE OF raw_user_meta_data ON auth.users
  FOR EACH ROW
  EXECUTE FUNCTION public.handle_new_auth_user();

-- 5. Realtime Notification
DO $$
BEGIN
  IF NOT EXISTS (SELECT 1 FROM pg_publication_tables WHERE pubname = 'supabase_realtime' AND tablename = 'applicants') THEN
    ALTER PUBLICATION supabase_realtime ADD TABLE public.applicants;
  END IF;
END $$;
