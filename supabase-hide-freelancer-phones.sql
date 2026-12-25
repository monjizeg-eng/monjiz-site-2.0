-- ============================================================
--  منجز Monjiz — Hide Freelancer Phone & Email from Public (anon)
--  Run this AFTER pushing the updated js/supabase-config.js!
-- ============================================================

-- Revoke table-wide SELECT from anonymous (public) visitors
revoke select on public.freelancers from anon;

-- Grant SELECT ONLY on safe public columns (NO phone, NO email, NO auth_id)
grant select (
  id,
  name,
  niche,
  skills,
  bio,
  rate,
  experience,
  portfolio,
  avatar_url,
  approved,
  created_at
) on public.freelancers to anon;
