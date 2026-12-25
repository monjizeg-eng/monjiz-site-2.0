-- ============================================================
--  منجز Monjiz 2.0 — Rich Profile Update for 6 Website Developers
--  Adds extended bios, skills/tools, live project & GitHub links
--  while keeping all local portfolio carousel images.
--  Run this once in Supabase -> SQL Editor
-- ============================================================

update public.freelancers
set
  bio = 'Full-Stack Architect / Founder — Full-stack Developer with 3+ years of experience specializing in building scalable SaaS products and web applications using Node.js and Next.js, focused on delivering high-performance solutions for startups and businesses. I architect scalable web infrastructure and build high-conversion SaaS applications.',
  skills = 'Node.js, Next.js, System Architecture, AWS, SaaS, Web Development',
  portfolio = '[{"title":"Portfolio Gallery","description":"Selected project screenshots and interfaces.","link":"","images":[{"url":"img/freelancers/yousef-elhamaki/01.jpg"},{"url":"img/freelancers/yousef-elhamaki/02.jpg"},{"url":"img/freelancers/yousef-elhamaki/03.jpg"},{"url":"img/freelancers/yousef-elhamaki/04.jpg"},{"url":"img/freelancers/yousef-elhamaki/05.jpg"},{"url":"img/freelancers/yousef-elhamaki/06.jpg"},{"url":"img/freelancers/yousef-elhamaki/07.jpg"},{"url":"img/freelancers/yousef-elhamaki/08.jpg"},{"url":"img/freelancers/yousef-elhamaki/09.jpg"},{"url":"img/freelancers/yousef-elhamaki/10.jpg"},{"url":"img/freelancers/yousef-elhamaki/11.jpg"},{"url":"img/freelancers/yousef-elhamaki/12.jpg"},{"url":"img/freelancers/yousef-elhamaki/13.jpg"},{"url":"img/freelancers/yousef-elhamaki/14.jpg"},{"url":"img/freelancers/yousef-elhamaki/15.jpg"},{"url":"img/freelancers/yousef-elhamaki/16.jpg"},{"url":"img/freelancers/yousef-elhamaki/17.jpg"}]},{"title":"GetClinio Triage","description":"High-compliance telemedicine platform handling high-volume appointment and provider search algorithms.","link":"https://www.getclinio.com/","images":[]},{"title":"Buildora Engine","description":"Multi-tenant SaaS platform enabling single-click eCommerce storefront deployments with dynamic isolated infrastructure.","link":"https://quickstore.live/en/features","images":[]},{"title":"Exits Advisory Pipeline","description":"MENA-region algorithmic advisory platform matching startups with M&A capital flows.","link":"https://exits.me/","images":[]},{"title":"Fawtr SaaS Billing","description":"Isolated multi-tenant invoice and automated revenue cycle management platform for agencies.","link":"https://fawtr.netlify.app/auth/login","images":[]}]'::jsonb
where lower(trim(name)) = lower(trim('Yousef Elhamaki'))
  and niche = 'web';

update public.freelancers
set
  bio = 'Dedicated Flutter Developer with a proven track record of building robust and scalable mobile applications. Proficient in Dart, Java, Flutter, Firebase, and Clean Architecture.

Experience:
• Freelancer — Flutter developer (8/2024 – present)
• Senior Code — Flutter developer (1/2023 – 9/2024)
• Aloha company — Flutter developer (11/2022 – 1/2023)
• Rvver company — Flutter developer (1/2022 – 6/2022)',
  skills = 'Flutter, Dart, Java, Firebase, Clean Architecture, SQLite, Mobile Apps',
  portfolio = '[{"title":"Portfolio Gallery","description":"App screens and previews.","link":"","images":[{"url":"img/freelancers/donia-mostafa/01.jpg"},{"url":"img/freelancers/donia-mostafa/02.jpg"},{"url":"img/freelancers/donia-mostafa/03.jpg"},{"url":"img/freelancers/donia-mostafa/04.jpg"},{"url":"img/freelancers/donia-mostafa/05.jpg"},{"url":"img/freelancers/donia-mostafa/06.jpg"},{"url":"img/freelancers/donia-mostafa/07.jpg"},{"url":"img/freelancers/donia-mostafa/08.jpg"},{"url":"img/freelancers/donia-mostafa/09.jpg"},{"url":"img/freelancers/donia-mostafa/10.jpg"},{"url":"img/freelancers/donia-mostafa/11.jpg"}]},{"title":"ORDEX APP (B2B Marketplace)","description":"B2B e-commerce ecosystem built with Flutter connecting suppliers with business buyers.","link":"https://play.google.com/store/apps/details?id=com.ordex_app.ordex_app_supplier","images":[]},{"title":"20M Teaching","description":"Educational platform connecting students, teachers, lecturers, parents, teaching assistants, and schools.","link":"https://play.google.com/store/apps/details?id=com.twentyMinueteaching.teachingapp.app.teachingapp","images":[]},{"title":"E-COMMERCE APP (GitHub)","description":"Open-source Flutter e-commerce application.","link":"https://github.com/DoniaMustafa/salla_app","images":[]},{"title":"Quran Karem App (GitHub)","description":"Open-source Quran mobile app built with Flutter.","link":"https://github.com/DoniaMustafa/quran_karem","images":[]},{"title":"Todo App with SQLite (GitHub)","description":"Task manager mobile app powered by local SQLite storage.","link":"https://github.com/DoniaMustafa/todo_app","images":[]}]'::jsonb
where lower(trim(name)) = lower(trim('Donia Mostafa'))
  and niche = 'web';

update public.freelancers
set
  bio = 'I build polished web products that feel premium. Hi, I’m Tarek Ahmed — I design and develop complete web experiences, from modern interfaces to scalable backend APIs, with a strong focus on smooth UX, refined visuals, and production-ready quality.',
  skills = 'React, TypeScript, Node.js, Express, MongoDB, REST APIs, Tailwind CSS, HTML, CSS, JavaScript, Git & GitHub, Deployment',
  portfolio = '[{"title":"Portfolio Gallery","description":"Selected web interface screenshots.","link":"","images":[{"url":"img/freelancers/tarek-ahmed/01.jpg"},{"url":"img/freelancers/tarek-ahmed/02.jpg"},{"url":"img/freelancers/tarek-ahmed/03.jpg"},{"url":"img/freelancers/tarek-ahmed/04.jpg"},{"url":"img/freelancers/tarek-ahmed/05.jpg"},{"url":"img/freelancers/tarek-ahmed/06.jpg"}]},{"title":"StyleSphere","description":"Modern e-commerce web storefront.","link":"https://stylesphere.store/welcome","images":[]},{"title":"InsightBoard","description":"Live web platform.","link":"https://insightboard.org/","images":[]},{"title":"GEM Opening Project","description":"Grand Egyptian Museum Opening 2025 web showcase.","link":"https://taroouk.github.io/GEM-OpeningProject/#schedule","images":[]},{"title":"Dream Key Partners","description":"Business & partners web experience.","link":"https://dreamkeypartners.org/","images":[]}]'::jsonb
where lower(trim(name)) = lower(trim('Tarek Ahmed'))
  and niche = 'web';

update public.freelancers
set
  bio = 'I’d love to help you build a store that actually converts, not just looks good.

Starting price: 4,400 EGP
What you get:
• Best theme setup for your niche
• Conversion-focused apps integration
• Clear plan + timeline customized for your brand

To get started, share:
• What type of products do you sell
• Whether you have a logo, colors, or brand identity
• Launching a new store or improving an existing one
• Any stores you like as inspiration',
  skills = 'Shopify, E-Commerce, Conversion Optimization, Store Setup, Theme Customization',
  portfolio = '[{"title":"Portfolio Gallery","description":"Selected e-commerce store previews.","link":"","images":[{"url":"img/freelancers/mohamed-eldaly/01.jpg"},{"url":"img/freelancers/mohamed-eldaly/02.jpg"},{"url":"img/freelancers/mohamed-eldaly/03.jpg"},{"url":"img/freelancers/mohamed-eldaly/04.jpg"},{"url":"img/freelancers/mohamed-eldaly/05.jpg"},{"url":"img/freelancers/mohamed-eldaly/06.jpg"},{"url":"img/freelancers/mohamed-eldaly/07.jpg"},{"url":"img/freelancers/mohamed-eldaly/08.jpg"},{"url":"img/freelancers/mohamed-eldaly/09.jpg"},{"url":"img/freelancers/mohamed-eldaly/10.jpg"}]},{"title":"SADA","description":"Live Shopify e-commerce store.","link":"https://sadaeg.myshopify.com/","images":[]},{"title":"LX7","description":"Live e-commerce storefront.","link":"https://lxseven.com/","images":[]},{"title":"Gmen zone","description":"Live e-commerce storefront.","link":"https://www.gmenzone.com/","images":[]}]'::jsonb
where lower(trim(name)) = lower(trim('Mohamed Eldaly'))
  and niche = 'web';

update public.freelancers
set
  bio = 'Mohamed Helmy Rashed — Software Engineer | Cairo, Egypt.
.NET Backend Developer with a degree in Computers and Control Systems (Faculty of Engineering, Mansoura University, Sep. 2020 – Jul. 2025 · Excellent with Honors, GPA 3.44).

Expert in building scalable, high-performance APIs using ASP.NET Core, C#, and Entity Framework Core. Proven track record in Clean Architecture, SOLID principles, Design Patterns, Docker, Redis, and secure authentication (JWT/Identity).',
  skills = 'ASP.NET Core, C#, Entity Framework Core, Clean Architecture, SOLID, Design Patterns, Docker, Redis, JWT & Identity, RBAC, Stripe API',
  portfolio = '[{"title":"Portfolio Gallery","description":"Profile showcase.","link":"","images":[{"url":"img/freelancers/mohamed-helmy/01.jpg"}]},{"title":"The Programming Basics Learning Platform (LMS) — Graduation Project","description":"ASP.NET Core Clean Architecture Web API with JWT/RBAC Identity, structured roadmaps, interactive quizzes, subscription model, and Repository & Unit of Work patterns.","link":"https://github.com/Mohamedhelmii/LMS","images":[]},{"title":"Library Online System Web API","description":"ASP.NET Core Web API with Repository & Unit of Work patterns, Dockerized setup, global search with soft-delete logic, and standardized DTOs.","link":"https://github.com/Mohamedhelmii/LMS","images":[]},{"title":"E-Commerce Platform Web API","description":"ASP.NET Core API with EF Core, Redis shopping basket caching, JWT/Refresh Tokens/Email OTP & RBAC, Stripe payment integration, and real-time order tracking.","link":"https://github.com/Mohamedhelmii/E-Commerce","images":[]}]'::jsonb
where lower(trim(name)) = lower(trim('Mohamed Helmy'))
  and niche = 'web';
