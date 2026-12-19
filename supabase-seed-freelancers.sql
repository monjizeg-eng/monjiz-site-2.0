-- ============================================================
--  منجز Monjiz — Seed 14 Freelancers from old Google Sites
--  No photo URLs included (Google Sites image URLs return 403)
--  Run this once in Supabase -> SQL Editor
-- ============================================================

with seed (name, niche, skills, bio) as (
  values
    -- Visual Content & Design (7)
    ('Zain-Eldin',                'design',   'Visual Content, Design', ''),
    ('AbdAllah Atef',             'design',   'Visual Content, Design', ''),
    ('Eman Mohamed',              'design',   'Visual Content, Design', ''),
    ('Mahmoud ismat',             'design',   'Visual Content, Design', ''),
    ('safa adel Hassan al-anwer', 'design',   'Visual Content, Design', ''),
    ('Rana Tarik Elfeel',         'design',   'Visual Content, Design', ''),
    ('هيثم خليل محمد الشواف',      'design',   'Visual Content, Design', ''),

    -- Website Developers (6)
    ('Yousef Elhamaki',           'web',      'Web Development', ''),
    ('Donia Mostafa',             'web',      'Web Development', ''),
    ('Tarek Ahmed',               'web',      'Web Development', ''),
    ('Mohamed Eldaly',            'web',      'Web Development', ''),
    ('Mohamed Helmy',             'web',      'Web Development', ''),
    ('Ahmed osama',               'web',      'Web Development', ''),

    -- Business Support & Micro-Tasks (1)
    ('Shazli sddig',              'business', 'Business Support, Micro-Tasks', '')
)
insert into public.freelancers (name, niche, skills, bio, approved, avatar_url, portfolio)
select
  s.name,
  s.niche,
  s.skills,
  s.bio,
  true,
  null,
  '[]'::jsonb
from seed s
where not exists (
  select 1
  from public.freelancers f
  where lower(trim(f.name)) = lower(trim(s.name))
    and f.niche = s.niche
);
