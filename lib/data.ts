export const projects = [
  {
    id: 1,
    title: "Kata Alpaca",
    description: "Multilingual landing page with dynamic blog CMS integration.",
    image: "/projects/kataalpaca/kataalpaca.png",
    features: ["Multi-language (EN/ES)", "Headless CMS", "Lazy loading", "SEO optimized"],
    tech: ["Next.js", "React", "Hygraph CMS", "i18n", "Tailwind CSS"],
    gallery: [
      { src: "/projects/kataalpaca/detalle.png", caption: "Details" },
      { src: "/projects/kataalpaca/programacion.png", caption: "Schedule" },
      { src: "/projects/kataalpaca/noticiaES.png", caption: "Blog post (ES)" },
      { src: "/projects/kataalpaca/noticiaEN.png", caption: "Blog post (EN)" },
    ],
    github: "https://github.com/FranksVilca/kata_alpaca_web.git",
    live: "https://www.kataalpaca.com/es",
    problem: "Needed a scalable landing page supporting multiple languages with dynamic content management for blog entries.",
    solution: "Built with Next.js and Hygraph headless CMS, implementing i18n for ES/EN support and lazy loading for performance.",
    context: "Production landing page deployed on cPanel with seamless content updates via Hygraph dashboard.",
  },
  {
    id: 2,
    title: "PanicShield 2.0",
    description: "Intelligent mobile emergency panic alert system with dual SMS & cloud sync.",
    image: "/projects/panicshield/panicshield.png",
    features: ["Dual SMS Alerts", "Real-time Geolocation", "Heat Maps", "Emergency Contacts", "Offline Resilience"],
    tech: ["Kotlin", "Jetpack Compose", "Android SDK", "Supabase", "Room Database", "Hilt", "Coroutines", "Mapbox"],
    gallery: [
      { src: "/projects/panicshield/home.png", caption: "Home" },
      { src: "/projects/panicshield/detalles.png", caption: "Alert details" },
      { src: "/projects/panicshield/historial.png", caption: "Alert history" },
      { src: "/projects/panicshield/config.png", caption: "Settings" },
    ],
    github: "https://github.com/AndreRH09/PanicShield2.0.git",
    live: null,
    problem: "Critical need for immediate, reliable panic alert mechanism capable of operating with both Internet connectivity and SMS-only cellular network.",
    solution: "Developed resilient Android app using Jetpack Compose and MVVM + Clean Architecture with parallel dual-alert system (SMS + cloud sync) and real-time geolocation.",
    context: "University advanced systems engineering project (UNSA) focused on secure, responsive, high-impact social platforms.",
  },
  {
    id: 3,
    title: "SENSES Psicólogos v2.0",
    description: "Clinical management platform with QA strategy, testing & quality metrics.",
    image: "/projects/senses/senses.png",
    features: ["QA & Unit Testing", "Clinical Records", "Real-time Comms", "Financial Module", "Role-based Access", "Analytics Dashboard"],
    tech: ["React", "Vite.js", "TypeScript", "Jest/Vitest", "Node.js 22", "Express 5", "Prisma 6.8", "PostgreSQL", "Socket.IO", "GCS"],
    github: "https://github.com/AndreRH09/senses-frontend",
    live: "https://senses-frontend-five.vercel.app/auth",
    problem: "Multi-branch psychological centers lacked centralized clinical/financial management, audit trails, and software quality assurance before deployment.",
    solution: "Built modular monolith SPA (React/Vite) with rigorous QA strategy, unit testing, quality metrics, and backend API (Node/Express/PostgreSQL) supporting 43 Prisma models for clinic, financial, and inventory management.",
    context: "Led QA engineering, unit testing strategy, quality metrics analysis, and frontend optimization for multi-role clinical-administrative platform.",
  },
  {
    id: 4,
    title: "Clientele Manager",
    description: "Full-stack employee management system with real-time reactive search.",
    image: "/projects/clientelemanager/clientelemanager.png",
    features: ["Full CRUD operations", "Real-time reactive search", "REST API + CORS", "Layered backend (Controller → Service → Repository)", "Docker Compose (API + MySQL)"],
    tech: ["Angular", "Spring Boot", "Java", "TypeScript", "Bootstrap", "MySQL", "Docker"],
    gallery: [
      { src: "/projects/clientelemanager/General.png", caption: "Overview" },
      { src: "/projects/clientelemanager/search.png", caption: "Real-time search" },
      { src: "/projects/clientelemanager/editar.png", caption: "Edit employee" },
      { src: "/projects/clientelemanager/delete.png", caption: "Delete employee" },
    ],
    github: "https://github.com/AndreRH09/Clientele_Manager.git",
    live: null,
    problem: "Needed a practice full-stack CRUD system to master REST API communication and reactive state management between a Java backend and an Angular frontend.",
    solution: "Built a Spring Boot 4 (Jakarta EE) REST API with Spring Data JPA and MySQL, paired with an Angular 21 SPA using Standalone Components, Signals and the new @for/@if control flow for reactive real-time search.",
    context: "Based on a Get Arrays tutorial, refactored to current versions (Angular 21, Spring Boot 4.1, Java 26). Backend and MySQL run with Docker Compose; frontend tested with Vitest.",
  },
  {
    id: 5,
    title: "AUZANGATE",
    description: "Bilingual e-commerce for technical outdoor apparel with admin panel, deployed on Cloudflare Workers.",
    image: "/projects/auzangate/auzangate.png",
    features: ["Multi-language (ES/EN)", "Catalog by category & series", "Color-aware product gallery", "Admin panel (JWT httpOnly cookie)", "SEO (sitemap, JSON-LD)", "CI with e2e tests"],
    tech: ["Next.js", "React", "TypeScript", "Tailwind CSS", "i18n", "NestJS", "Prisma", "MySQL", "Docker", "Vitest", "Cloudflare Workers"],
    gallery: [
      { src: "/projects/auzangate/product.png", caption: "Product page" },
      { src: "/projects/auzangate/series.png", caption: "Series listing" },
      { src: "/projects/auzangate/auzangate.png", caption: "Home" },
      { src: "/projects/auzangate/admin.png", caption: "Admin products" },
    ],
    github: "https://github.com/AndreRH09/Auzangate_ECommerce",
    live: "https://auzangate-web.andreahrenzo.workers.dev/en",
    problem: "An outdoor apparel brand needed an online store with a structured catalog (categories, series, color/size variants) and a back office to manage products without touching code.",
    solution: "Built a pnpm + Turborepo monorepo: NestJS 12 REST API with Prisma 7 and MySQL 8.4, and a Next.js 16 / React 19 storefront and admin with next-intl, deployed to Cloudflare Workers via OpenNext.",
    context: "Personal full-stack project with Conventional Commits, PR-based git flow and CI covering typecheck, lint, e2e tests, Worker build and Docker images.",
  },
];

export const skills = {
  languages: ["Python", "Java", "C++", "C#", "TypeScript", "Dart", "SQL"],
  frontend: ["Next.js", "Flutter", "React", "Angular", "Tailwind CSS", "Bootstrap", "Jetpack Compose"],
  backend: ["Spring Boot", "Supabase", "PostgreSQL", "MySQL", "Google Cloud Platform", "Vercel", "Power BI", "Machine Learning & AI Fundamentals", "Responsible AI", "AWS AI Practitioner", "Generative AI"],
  tools: ["Git", "GitHub", "Docker", "VS Code"],
  productivity: ["Microsoft Office Suite (Word, Excel)", "MOS Certified", "Document Automation", "Data Analysis & Spreadsheet Modeling"],
};

export const experience = [
  {
    id: 1,
    role: "Senior Developer",
    company: "Tech Company",
    period: "2022 - Present",
    description: "Leading frontend architecture and mentoring junior developers.",
  },
  {
    id: 2,
    role: "Full-stack Developer",
    company: "Startup Inc",
    period: "2020 - 2022",
    description: "Built and maintained production web applications for millions of users.",
  },
];

export const certifications = [
  {
    id: 1,
    name: "DELF B1 - Diplôme d'Études en Langue Française",
    description: "French language proficiency certification",
    issuer: "Alliance Française de Arequipa",
    date: new Date(2025, 2), // Marzo 2025
    link: "/certifications/b1.pdf",
    relevance: 4,
    logo: "/org/aliance.jpg",
  },
  {
    id: 2,
    name: "Hack4edu - Fundación Telefónica & HAKU",
    description: "Advanced preparation program in systems engineering and digital innovation",
    issuer: "Facultad de Ingeniería de Sistemas (UNSA) + Fundación Telefónica + HAKU",
    date: new Date(2025, 9), // Octubre 2025 (conclusión)
    link: "/certifications/hack4edu.pdf",
    relevance: 4.5,
    logo: "/org/telefonica.jpg",
  },
  {
    id: 3,
    name: "PERUMEC 2026 - International Engineering Congress",
    description: "Attendance certificate - International engineering and technology conference",
    issuer: "ASME PERU SECTION & ENGIETEK S.A.",
    date: new Date(2026, 7), // Agosto 2026
    link: "/certifications/perumec.pdf",
    relevance: 3,
    logo: "/org/perumec.png",
  },
  {
    id: 4,
    name: "Google Cloud Computing Foundations Certificate",
    description: "Cloud infrastructure and foundational cloud computing skills",
    issuer: "Google Cloud",
    date: new Date(2024, 9), // Octubre 2024
    link: "https://www.credly.com/earner/earned/badge/00da02e3-94be-4767-bcca-85a469350b8b",
    relevance: 5,
    logo: "/org/google.png",
  },
  {
    id: 5,
    name: "Cisco Networking Academy",
    description: "Multiple skill badges in networking, security, and infrastructure",
    issuer: "Cisco Networking",
    date: new Date(2024, 0), // 2024
    relevance: 3.5,
    logo: "/org/cisco.png",
  },
  {
    id: 6,
    name: "Microsoft Office Specialist (MOS) - Word 2016",
    description: "Advanced proficiency in Microsoft Word 2016 formatting, document management, and automation",
    issuer: "Microsoft",
    date: new Date(2021, 0), // Febrero 2021
    link: "/certifications/mosword2016.pdf",
    relevance: 3.5,
    logo: "/org/microsoft.png",
  },
  {
    id: 7,
    name: "Microsoft Office Specialist (MOS) - Excel 2016",
    description: "Advanced proficiency in Microsoft Excel 2016 data analysis, formulas, and spreadsheet automation",
    issuer: "Microsoft",
    date: new Date(2021, 1), // Marzo 2021
    link: "/certifications/mosexcel2016.pdf",
    relevance: 4,
    logo: "/org/microsoft.png",
  },
  {
    id: 8,
    name: "Power BI Fundamentals",
    description: "Data analysis and visualization fundamentals using Power BI Desktop, data import, reporting, and Power Query",
    issuer: "Santander Open Academy",
    date: new Date(2026, 8, 16), // Septiembre 16, 2026
    link: "/certifications/powerbiFundamentals.pdf",
    relevance: 3.75,
    logo: "/org/santander.png",
  },
  {
    id: 9,
    name: "Power BI Intermediate",
    description: "Intermediate Power Query transformations, star-schema data modeling, DAX calculated columns and measures, advanced visualizations, and publishing to Power BI Service",
    issuer: "Santander Open Academy",
    date: new Date(2026, 8, 21), // Septiembre 21, 2026
    link: "/certifications/powerBIIntermediate.pdf",
    relevance: 4,
    logo: "/org/santander.png",
  },
  {
    id: 10,
    name: "AWS GenAI Practitioner - AWS Entrena",
    description: "Completed the 3-week learning path \"Preparación Certificación - AWS AI Practitioner\": Fundamentals of ML and AI, AI Use Cases and Applications, Responsible AI Practices, and Generative AI",
    issuer: "AWS Entrena LATAM + Fundación Romero (TIDWIT)",
    date: new Date(2026, 9, 8), // Octubre 8, 2026
    link: "https://enperu-romero.ontidwit.com/badge?id=82a00644-644e-4f33-9971-314e6dd0685f",
    relevance: 4.5,
    logo: "/org/tidwit.jpg",
  },
  {
    id: 11,
    name: "Web Development Fundamentals",
    description: "Web development concepts and processes to develop, deploy, and test websites; building interactive sites with HTML, CSS, and JavaScript in a simulated IDE; responsive design, accessibility, and the software development lifecycle",
    issuer: "IBM SkillsBuild",
    date: new Date(2026, 9, 26), // Octubre 26, 2026
    link: "https://www.credly.com/badges/0d709257-b7b1-4b59-8022-3655dbd94b66",
    relevance: 4,
    logo: "/org/ibm.png",
  },
];

export const contact = {
  email: "andreahrenzo@gmail.com",
  linkedin: "https://www.linkedin.com/in/andr%C3%A9-renzo-a%C3%B1azco-huamanquispe/",
  github: "https://github.com/AndreRH09",
};

export const cvUrl = "/cv.pdf";
