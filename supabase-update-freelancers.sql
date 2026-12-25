-- ============================================================
--  منجز Monjiz 2.0 — Update 14 Freelancers (Bios + Portfolio Photos)
--  Photos are served locally/on Vercel from img/freelancers/<slug>/
--  Run this once in Supabase -> SQL Editor
--  Note:
--    * Ahmed osama has 0 photos in the source folder (bio only updated)
--    * Shazli sddig had no bio provided (portfolio only updated)
-- ============================================================

-- Visual Content & Design (7)

update public.freelancers
set
  bio = 'professional social media graphic designer',
  portfolio = '[{"title":"Portfolio","link":"","images":[{"url":"img/freelancers/zain-eldin/01.jpg"},{"url":"img/freelancers/zain-eldin/02.jpg"},{"url":"img/freelancers/zain-eldin/03.jpg"},{"url":"img/freelancers/zain-eldin/04.jpg"},{"url":"img/freelancers/zain-eldin/05.jpg"},{"url":"img/freelancers/zain-eldin/06.jpg"},{"url":"img/freelancers/zain-eldin/07.jpg"},{"url":"img/freelancers/zain-eldin/08.jpg"},{"url":"img/freelancers/zain-eldin/09.jpg"},{"url":"img/freelancers/zain-eldin/10.jpg"},{"url":"img/freelancers/zain-eldin/11.jpg"},{"url":"img/freelancers/zain-eldin/12.jpg"},{"url":"img/freelancers/zain-eldin/13.jpg"},{"url":"img/freelancers/zain-eldin/14.jpg"},{"url":"img/freelancers/zain-eldin/15.jpg"},{"url":"img/freelancers/zain-eldin/16.jpg"},{"url":"img/freelancers/zain-eldin/17.jpg"},{"url":"img/freelancers/zain-eldin/18.jpg"},{"url":"img/freelancers/zain-eldin/19.jpg"},{"url":"img/freelancers/zain-eldin/20.jpg"},{"url":"img/freelancers/zain-eldin/21.jpg"},{"url":"img/freelancers/zain-eldin/22.jpg"},{"url":"img/freelancers/zain-eldin/23.jpg"},{"url":"img/freelancers/zain-eldin/24.jpg"},{"url":"img/freelancers/zain-eldin/25.jpg"},{"url":"img/freelancers/zain-eldin/26.jpg"},{"url":"img/freelancers/zain-eldin/27.jpg"},{"url":"img/freelancers/zain-eldin/28.jpg"},{"url":"img/freelancers/zain-eldin/29.jpg"},{"url":"img/freelancers/zain-eldin/30.jpg"},{"url":"img/freelancers/zain-eldin/31.jpg"},{"url":"img/freelancers/zain-eldin/32.jpg"},{"url":"img/freelancers/zain-eldin/33.jpg"},{"url":"img/freelancers/zain-eldin/34.jpg"},{"url":"img/freelancers/zain-eldin/35.jpg"},{"url":"img/freelancers/zain-eldin/36.jpg"},{"url":"img/freelancers/zain-eldin/37.jpg"},{"url":"img/freelancers/zain-eldin/38.jpg"}]}]'::jsonb
where lower(trim(name)) = lower(trim('Zain-Eldin'))
  and niche = 'design';

update public.freelancers
set
  bio = 'عايز ترفع مستوى البراند بتاعك وتخليه يبان بشكل احترافي فعلاً؟
أنا هنا أساعدك تحقق ده ✨',
  portfolio = '[{"title":"Portfolio","link":"","images":[{"url":"img/freelancers/abdallah-atef/01.jpg"},{"url":"img/freelancers/abdallah-atef/02.jpg"},{"url":"img/freelancers/abdallah-atef/03.jpg"},{"url":"img/freelancers/abdallah-atef/04.jpg"},{"url":"img/freelancers/abdallah-atef/05.jpg"},{"url":"img/freelancers/abdallah-atef/06.jpg"},{"url":"img/freelancers/abdallah-atef/07.jpg"},{"url":"img/freelancers/abdallah-atef/08.jpg"},{"url":"img/freelancers/abdallah-atef/09.jpg"},{"url":"img/freelancers/abdallah-atef/10.jpg"},{"url":"img/freelancers/abdallah-atef/11.jpg"},{"url":"img/freelancers/abdallah-atef/12.jpg"},{"url":"img/freelancers/abdallah-atef/13.jpg"},{"url":"img/freelancers/abdallah-atef/14.jpg"},{"url":"img/freelancers/abdallah-atef/15.jpg"},{"url":"img/freelancers/abdallah-atef/16.jpg"},{"url":"img/freelancers/abdallah-atef/17.jpg"},{"url":"img/freelancers/abdallah-atef/18.jpg"},{"url":"img/freelancers/abdallah-atef/19.jpg"},{"url":"img/freelancers/abdallah-atef/20.jpg"},{"url":"img/freelancers/abdallah-atef/21.jpg"},{"url":"img/freelancers/abdallah-atef/22.jpg"},{"url":"img/freelancers/abdallah-atef/23.jpg"}]}]'::jsonb
where lower(trim(name)) = lower(trim('AbdAllah Atef'))
  and niche = 'design';

update public.freelancers
set
  bio = 'نحول رؤية علامتك التجارية إلى واقع بصري متكامل يجمع بين الإبداع الرقمي ودقة الطباعة لجذب عملائك المستهدفين',
  portfolio = '[{"title":"Portfolio","link":"","images":[{"url":"img/freelancers/eman-mohamed/01.jpg"},{"url":"img/freelancers/eman-mohamed/02.jpg"},{"url":"img/freelancers/eman-mohamed/03.jpg"},{"url":"img/freelancers/eman-mohamed/04.jpg"},{"url":"img/freelancers/eman-mohamed/05.jpg"},{"url":"img/freelancers/eman-mohamed/06.jpg"},{"url":"img/freelancers/eman-mohamed/07.jpg"},{"url":"img/freelancers/eman-mohamed/08.jpg"},{"url":"img/freelancers/eman-mohamed/09.jpg"},{"url":"img/freelancers/eman-mohamed/10.jpg"},{"url":"img/freelancers/eman-mohamed/11.jpg"},{"url":"img/freelancers/eman-mohamed/12.jpg"},{"url":"img/freelancers/eman-mohamed/13.jpg"},{"url":"img/freelancers/eman-mohamed/14.jpg"},{"url":"img/freelancers/eman-mohamed/15.jpg"},{"url":"img/freelancers/eman-mohamed/16.jpg"},{"url":"img/freelancers/eman-mohamed/17.jpg"},{"url":"img/freelancers/eman-mohamed/18.jpg"},{"url":"img/freelancers/eman-mohamed/19.jpg"},{"url":"img/freelancers/eman-mohamed/20.jpg"},{"url":"img/freelancers/eman-mohamed/21.jpg"},{"url":"img/freelancers/eman-mohamed/22.jpg"},{"url":"img/freelancers/eman-mohamed/23.jpg"},{"url":"img/freelancers/eman-mohamed/24.jpg"},{"url":"img/freelancers/eman-mohamed/25.jpg"},{"url":"img/freelancers/eman-mohamed/26.jpg"},{"url":"img/freelancers/eman-mohamed/27.jpg"},{"url":"img/freelancers/eman-mohamed/28.jpg"},{"url":"img/freelancers/eman-mohamed/29.jpg"},{"url":"img/freelancers/eman-mohamed/30.jpg"},{"url":"img/freelancers/eman-mohamed/31.jpg"},{"url":"img/freelancers/eman-mohamed/32.jpg"},{"url":"img/freelancers/eman-mohamed/33.jpg"},{"url":"img/freelancers/eman-mohamed/34.jpg"},{"url":"img/freelancers/eman-mohamed/35.jpg"},{"url":"img/freelancers/eman-mohamed/36.jpg"},{"url":"img/freelancers/eman-mohamed/37.jpg"},{"url":"img/freelancers/eman-mohamed/38.jpg"},{"url":"img/freelancers/eman-mohamed/39.jpg"},{"url":"img/freelancers/eman-mohamed/40.jpg"}]}]'::jsonb
where lower(trim(name)) = lower(trim('Eman Mohamed'))
  and niche = 'design';

update public.freelancers
set
  bio = 'أنا محمود عصمت – Graphic Designer، بقدم مجموعة متكاملة من خدمات التصميم لمساعدتك في بناء هوية قوية ومميزة لعملك.',
  portfolio = '[{"title":"Portfolio","link":"","images":[{"url":"img/freelancers/mahmoud-ismat/01.jpg"},{"url":"img/freelancers/mahmoud-ismat/02.jpg"},{"url":"img/freelancers/mahmoud-ismat/03.jpg"},{"url":"img/freelancers/mahmoud-ismat/04.jpg"},{"url":"img/freelancers/mahmoud-ismat/05.jpg"},{"url":"img/freelancers/mahmoud-ismat/06.jpg"},{"url":"img/freelancers/mahmoud-ismat/07.jpg"},{"url":"img/freelancers/mahmoud-ismat/08.jpg"},{"url":"img/freelancers/mahmoud-ismat/09.jpg"},{"url":"img/freelancers/mahmoud-ismat/10.jpg"},{"url":"img/freelancers/mahmoud-ismat/11.jpg"},{"url":"img/freelancers/mahmoud-ismat/12.jpg"},{"url":"img/freelancers/mahmoud-ismat/13.jpg"},{"url":"img/freelancers/mahmoud-ismat/14.jpg"}]}]'::jsonb
where lower(trim(name)) = lower(trim('Mahmoud ismat'))
  and niche = 'design';

update public.freelancers
set
  bio = 'احول علامتك التجارية إلى حكاية بصرية، حيث كل تفصيل يروي قصة فنية غارقة في الفخامة والجمال',
  portfolio = '[{"title":"Portfolio","link":"","images":[{"url":"img/freelancers/safa-adel/01.jpg"},{"url":"img/freelancers/safa-adel/02.jpg"},{"url":"img/freelancers/safa-adel/03.jpg"},{"url":"img/freelancers/safa-adel/04.jpg"},{"url":"img/freelancers/safa-adel/05.jpg"},{"url":"img/freelancers/safa-adel/06.jpg"},{"url":"img/freelancers/safa-adel/07.jpg"},{"url":"img/freelancers/safa-adel/08.jpg"},{"url":"img/freelancers/safa-adel/09.jpg"},{"url":"img/freelancers/safa-adel/10.jpg"},{"url":"img/freelancers/safa-adel/11.jpg"},{"url":"img/freelancers/safa-adel/12.jpg"},{"url":"img/freelancers/safa-adel/13.jpg"},{"url":"img/freelancers/safa-adel/14.jpg"},{"url":"img/freelancers/safa-adel/15.jpg"},{"url":"img/freelancers/safa-adel/16.jpg"},{"url":"img/freelancers/safa-adel/17.jpg"},{"url":"img/freelancers/safa-adel/18.jpg"},{"url":"img/freelancers/safa-adel/19.jpg"},{"url":"img/freelancers/safa-adel/20.jpg"},{"url":"img/freelancers/safa-adel/21.jpg"},{"url":"img/freelancers/safa-adel/22.jpg"},{"url":"img/freelancers/safa-adel/23.jpg"},{"url":"img/freelancers/safa-adel/24.jpg"},{"url":"img/freelancers/safa-adel/25.jpg"},{"url":"img/freelancers/safa-adel/26.jpg"},{"url":"img/freelancers/safa-adel/27.jpg"},{"url":"img/freelancers/safa-adel/28.jpg"},{"url":"img/freelancers/safa-adel/29.jpg"},{"url":"img/freelancers/safa-adel/30.jpg"},{"url":"img/freelancers/safa-adel/31.jpg"},{"url":"img/freelancers/safa-adel/32.jpg"},{"url":"img/freelancers/safa-adel/33.jpg"},{"url":"img/freelancers/safa-adel/34.jpg"},{"url":"img/freelancers/safa-adel/35.jpg"},{"url":"img/freelancers/safa-adel/36.jpg"},{"url":"img/freelancers/safa-adel/37.jpg"},{"url":"img/freelancers/safa-adel/38.jpg"},{"url":"img/freelancers/safa-adel/39.jpg"},{"url":"img/freelancers/safa-adel/40.jpg"},{"url":"img/freelancers/safa-adel/41.jpg"},{"url":"img/freelancers/safa-adel/42.jpg"}]}]'::jsonb
where lower(trim(name)) = lower(trim('safa adel Hassan al-anwer'))
  and niche = 'design';

update public.freelancers
set
  bio = 'أنا جرافيك ديزاينر ومونتيرة، بقدملك كل خدمات التصميم والمونتاج',
  portfolio = '[{"title":"Portfolio","link":"","images":[{"url":"img/freelancers/rana-tarik/01.jpg"},{"url":"img/freelancers/rana-tarik/02.jpg"},{"url":"img/freelancers/rana-tarik/03.jpg"},{"url":"img/freelancers/rana-tarik/04.jpg"},{"url":"img/freelancers/rana-tarik/05.jpg"},{"url":"img/freelancers/rana-tarik/06.jpg"},{"url":"img/freelancers/rana-tarik/07.jpg"},{"url":"img/freelancers/rana-tarik/08.jpg"}]}]'::jsonb
where lower(trim(name)) = lower(trim('Rana Tarik Elfeel'))
  and niche = 'design';

update public.freelancers
set
  bio = 'مصمم باحتراف على برنامج فوتو شوب و الاستريتر',
  portfolio = '[{"title":"Portfolio","link":"","images":[{"url":"img/freelancers/haitham-shawaf/01.jpg"},{"url":"img/freelancers/haitham-shawaf/02.jpg"},{"url":"img/freelancers/haitham-shawaf/03.jpg"},{"url":"img/freelancers/haitham-shawaf/04.jpg"},{"url":"img/freelancers/haitham-shawaf/05.jpg"},{"url":"img/freelancers/haitham-shawaf/06.jpg"},{"url":"img/freelancers/haitham-shawaf/07.jpg"},{"url":"img/freelancers/haitham-shawaf/08.jpg"},{"url":"img/freelancers/haitham-shawaf/09.jpg"},{"url":"img/freelancers/haitham-shawaf/10.jpg"},{"url":"img/freelancers/haitham-shawaf/11.jpg"},{"url":"img/freelancers/haitham-shawaf/12.jpg"},{"url":"img/freelancers/haitham-shawaf/13.jpg"},{"url":"img/freelancers/haitham-shawaf/14.jpg"},{"url":"img/freelancers/haitham-shawaf/15.jpg"},{"url":"img/freelancers/haitham-shawaf/16.jpg"}]}]'::jsonb
where lower(trim(name)) = lower(trim('هيثم خليل محمد الشواف'))
  and niche = 'design';

-- Website Developers (6)

update public.freelancers
set
  bio = 'Full-stack Developer with 3+ years of experience',
  portfolio = '[{"title":"Portfolio","link":"","images":[{"url":"img/freelancers/yousef-elhamaki/01.jpg"},{"url":"img/freelancers/yousef-elhamaki/02.jpg"},{"url":"img/freelancers/yousef-elhamaki/03.jpg"},{"url":"img/freelancers/yousef-elhamaki/04.jpg"},{"url":"img/freelancers/yousef-elhamaki/05.jpg"},{"url":"img/freelancers/yousef-elhamaki/06.jpg"},{"url":"img/freelancers/yousef-elhamaki/07.jpg"},{"url":"img/freelancers/yousef-elhamaki/08.jpg"},{"url":"img/freelancers/yousef-elhamaki/09.jpg"},{"url":"img/freelancers/yousef-elhamaki/10.jpg"},{"url":"img/freelancers/yousef-elhamaki/11.jpg"},{"url":"img/freelancers/yousef-elhamaki/12.jpg"},{"url":"img/freelancers/yousef-elhamaki/13.jpg"},{"url":"img/freelancers/yousef-elhamaki/14.jpg"},{"url":"img/freelancers/yousef-elhamaki/15.jpg"},{"url":"img/freelancers/yousef-elhamaki/16.jpg"},{"url":"img/freelancers/yousef-elhamaki/17.jpg"}]}]'::jsonb
where lower(trim(name)) = lower(trim('Yousef Elhamaki'))
  and niche = 'web';

update public.freelancers
set
  bio = 'Flutter Developer building robust and scalable mobile applications.',
  portfolio = '[{"title":"Portfolio","link":"","images":[{"url":"img/freelancers/donia-mostafa/01.jpg"},{"url":"img/freelancers/donia-mostafa/02.jpg"},{"url":"img/freelancers/donia-mostafa/03.jpg"},{"url":"img/freelancers/donia-mostafa/04.jpg"},{"url":"img/freelancers/donia-mostafa/05.jpg"},{"url":"img/freelancers/donia-mostafa/06.jpg"},{"url":"img/freelancers/donia-mostafa/07.jpg"},{"url":"img/freelancers/donia-mostafa/08.jpg"},{"url":"img/freelancers/donia-mostafa/09.jpg"},{"url":"img/freelancers/donia-mostafa/10.jpg"},{"url":"img/freelancers/donia-mostafa/11.jpg"}]}]'::jsonb
where lower(trim(name)) = lower(trim('Donia Mostafa'))
  and niche = 'web';

update public.freelancers
set
  bio = 'Full Stack Web Developer',
  portfolio = '[{"title":"Portfolio","link":"","images":[{"url":"img/freelancers/tarek-ahmed/01.jpg"},{"url":"img/freelancers/tarek-ahmed/02.jpg"},{"url":"img/freelancers/tarek-ahmed/03.jpg"},{"url":"img/freelancers/tarek-ahmed/04.jpg"},{"url":"img/freelancers/tarek-ahmed/05.jpg"},{"url":"img/freelancers/tarek-ahmed/06.jpg"}]}]'::jsonb
where lower(trim(name)) = lower(trim('Tarek Ahmed'))
  and niche = 'web';

update public.freelancers
set
  bio = 'I’d love to help you build a store that actually converts, not just looks good',
  portfolio = '[{"title":"Portfolio","link":"","images":[{"url":"img/freelancers/mohamed-eldaly/01.jpg"},{"url":"img/freelancers/mohamed-eldaly/02.jpg"},{"url":"img/freelancers/mohamed-eldaly/03.jpg"},{"url":"img/freelancers/mohamed-eldaly/04.jpg"},{"url":"img/freelancers/mohamed-eldaly/05.jpg"},{"url":"img/freelancers/mohamed-eldaly/06.jpg"},{"url":"img/freelancers/mohamed-eldaly/07.jpg"},{"url":"img/freelancers/mohamed-eldaly/08.jpg"},{"url":"img/freelancers/mohamed-eldaly/09.jpg"},{"url":"img/freelancers/mohamed-eldaly/10.jpg"}]}]'::jsonb
where lower(trim(name)) = lower(trim('Mohamed Eldaly'))
  and niche = 'web';

update public.freelancers
set
  bio = 'Software Engineer & .NET Backend Developer with a degree in Computers and Control Systems',
  portfolio = '[{"title":"Portfolio","link":"","images":[{"url":"img/freelancers/mohamed-helmy/01.jpg"}]}]'::jsonb
where lower(trim(name)) = lower(trim('Mohamed Helmy'))
  and niche = 'web';

-- Note: Ahmed osama has 0 photos in the source folder; updating bio only.
update public.freelancers
set
  bio = 'انا احمد اسامه محمد محمد فروند اند اقدر اعمل موقع ويب سايت ب كل سهوله بي اقل سعر و اسرع خدمه و أعلا جوده'
where lower(trim(name)) = lower(trim('Ahmed osama'))
  and niche = 'web';

-- Business Support & Micro-Tasks (1)
-- Note: Shazli sddig had no bio in the pasted descriptions; updating portfolio only.
update public.freelancers
set
  portfolio = '[{"title":"Portfolio","link":"","images":[{"url":"img/freelancers/shazli-sddig/01.jpg"}]}]'::jsonb
where lower(trim(name)) = lower(trim('Shazli sddig'))
  and niche = 'business';
