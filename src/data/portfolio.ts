export interface SocialLink {
  id: string;
  label: string;
  handle: string;
  href: string;
  category: "code" | "professional" | "contact" | "web";
}

export interface OfficeTaskItem {
  ticketId: string;
  title: string;
  detail: string;
  tag: string;
  status: "SHIPPED" | "DONE";
}

export interface ExperienceItem {
  id: string;
  roomNo: string;
  badgeId: string;
  workspaceHost: string;
  role: string;
  company: string;
  companyTagline: string;
  period: string;
  yearTag: string;
  location: string;
  summary: string;
  accentWords: string[];
  highlights: string[];
  tasks: OfficeTaskItem[];
  stack: string[];
}

export interface ProjectItem {
  id: string;
  title: string;
  year: string;
  category: string;
  platform: "web" | "mobile";
  description: string;
  features: string[];
  stack: string[];
}

export interface EducationItem {
  id: string;
  institution: string;
  degree: string;
  period: string;
  detail: string;
}

export interface ChapterMeta {
  id: string;
  index: string;
  folio: string;
  title: string;
  subtitle: string;
  dateSpan: string;
  headerMeta: string;
}

export const PORTFOLIO_PROFILE = {
  fullName: "NISAR AHMED",
  shortName: "NISAR",
  monogram: "N.A",
  title: "Full Stack & Front-End Architect",
  subtitle: "Angular (v8–v18) · React · Next.js · Node.js · AI Systems",
  location: "Karachi, Sindh, Pakistan",
  timelineSpan: "2020 — 2026 PRESENT",
  careerYears: "3+ YEARS EXPERIENCE",
  edition: "FIRST EDITION · VOL. I",
  bioQuote: "Reliable code. Smart scaling. No 2 AM firefighting.",
  avatarUrl: "https://avatars.githubusercontent.com/u/76786765?v=4",
  email: "dev.m.nisar191@gmail.com",
  phone: "+92 309 1318209",
  githubStats: {
    publicRepos: 48,
    followers: 22,
    handle: "@rajanisar288",
  },
  languages: [
    { name: "English", level: "Professional Working Proficiency" },
    { name: "Urdu", level: "Native / Bilingual" },
  ],
  interests: [
    "Spring Boot (Java)",
    "Machine Learning",
    "AWS (S3, Lambda)",
    "LangChain & Python for AI",
  ],
  honors: [
    {
      title: "98% Score — Web Development Test",
      org: "Dignous Innovation Center (DIC)",
      year: "2021",
    },
    {
      title: "Medals & Cup in Mathematics",
      org: "Academic Excellence During School Years",
      year: "HONOR",
    },
  ],
} as const;

export const SOCIAL_LINKS: SocialLink[] = [
  {
    id: "github",
    label: "GitHub",
    handle: "github.com/rajanisar288",
    href: "https://github.com/rajanisar288",
    category: "code",
  },
  {
    id: "email",
    label: "Email",
    handle: "dev.m.nisar191@gmail.com",
    href: "mailto:dev.m.nisar191@gmail.com",
    category: "contact",
  },
  {
    id: "linkedin",
    label: "LinkedIn",
    handle: "linkedin.com/in/rajanisar288",
    href: "https://www.linkedin.com/in/rajanisar288/",
    category: "professional",
  },
  {
    id: "website",
    label: "Archive Site",
    handle: "rajanisar288.github.io/my-app",
    href: "https://rajanisar288.github.io/my-app/",
    category: "web",
  },
  {
    id: "company",
    label: "TevsoTech",
    handle: "tevsotech.com",
    href: "https://tevsotech.com/",
    category: "web",
  },
  {
    id: "phone",
    label: "Phone",
    handle: "+92 309 1318209",
    href: "tel:+923091318209",
    category: "contact",
  },
];

export const CHAPTERS: ChapterMeta[] = [
  {
    id: "prologue",
    index: "01",
    folio: "PAGE 01",
    title: "Prologue & Manifesto",
    subtitle: "Origins, architecture mindset, and engineering philosophy",
    dateSpan: "2020 — 2026 PRESENT",
    headerMeta: "2020 — 2026 PRESENT · KARACHI, PK",
  },
  {
    id: "experience",
    index: "02",
    folio: "PAGE 02",
    title: "Experience & Career",
    subtitle: "From real-time AgTech systems to AI-driven web studios",
    dateSpan: "JUN 2021 — OCT 2025",
    headerMeta: "DEC 2024 — OCT 2025 · CIPHERSLAB LLC",
  },
  {
    id: "works",
    index: "03",
    folio: "PAGE 03",
    title: "Selected Works & GitHub",
    subtitle: "Shipped products, live deployments, and open repositories",
    dateSpan: "2025 — 2026",
    headerMeta: "2025 — 2026 · 48 PUBLIC REPOS",
  },
  {
    id: "arsenal",
    index: "04",
    folio: "PAGE 04",
    title: "Craft & Technical Arsenal",
    subtitle: "Frameworks, backend engines, state systems, and design craft",
    dateSpan: "3+ YEARS · FULL STACK",
    headerMeta: "ANGULAR V8–V18 · REACT · NEXT.JS · NODE",
  },
  {
    id: "education",
    index: "05",
    folio: "PAGE 05",
    title: "Education, Honors & Horizon",
    subtitle: "Foundations in engineering, awards, and next-wave AI study",
    dateSpan: "JAN 2020 — PRESENT",
    headerMeta: "JAN 2020 — OCT 2022 · DIC & MEHRAN",
  },
  {
    id: "colophon",
    index: "06",
    folio: "PAGE 06",
    title: "Colophon & Connect",
    subtitle: "Start a conversation, collaborate, or ship something lasting",
    dateSpan: "2026 · OPEN TO WORK",
    headerMeta: "KARACHI, PAKISTAN · DIRECT CHANNELS",
  },
];

export const PROLOGUE_PARAGRAPHS = [
  {
    text: "I am Nisar Ahmed — a Full Stack & Front-End Developer from Karachi with over 3 years of hands-on experience engineering responsive, scalable, and high-performance web applications.",
    accentWords: ["Nisar", "Ahmed", "Full", "Stack", "Front-End", "3", "years"],
  },
  {
    text: "My craft sits where clean frontend architecture meets resilient backend systems — moving fluently across Angular (v8–v18), React, Next.js, TypeScript, Node.js, Express.js, and MongoDB.",
    accentWords: ["Angular", "React,", "Next.js,", "TypeScript,", "Node.js,"],
  },
  {
    text: "From live telemetry dashboards and Mapbox multi-layer geospatial studios to voice-to-action AI agents and Photoshop-caliber interactive tools, I build software designed to scale gracefully — reliable code, smart scaling, and no 2 AM firefighting.",
    accentWords: ["voice-to-action", "AI", "agents", "no", "2", "AM", "firefighting."],
  },
];

export const EXPERIENCE_ITEMS: ExperienceItem[] = [
  {
    id: "cipherslab",
    roomNo: "01",
    badgeId: "CL-2412",
    workspaceHost: "nisar@cipherslab — shipped-tasks",
    role: "Full Stack Developer",
    company: "Cipherslab LLC",
    companyTagline: "AI-Driven Software & Creative Web Engineering",
    period: "DEC 2024 — OCT 2025",
    yearTag: "2024–2025",
    location: "Remote · Full-Time",
    summary:
      "Worked on advanced AI-driven projects including code generation libraries, voice-to-action AI agents, and intelligent automation workflows. Integrated Mapbox with multi-layer mapping, built Stripe e-commerce solutions, and contributed to interactive Photoshop-like web tools using Angular, React, and Next.js.",
    accentWords: [
      "AI-driven",
      "code",
      "generation",
      "voice-to-action",
      "AI",
      "agents,",
      "Mapbox",
      "Stripe",
      "Photoshop-like",
      "Angular,",
      "React,",
      "Next.js.",
    ],
    highlights: [
      "Engineered code generation libraries, voice-to-action AI agents, and intelligent workflow engines.",
      "Integrated Mapbox with custom multi-layer interactive geospatial rendering.",
      "Built production e-commerce pipelines with Stripe checkout and webhooks.",
      "Contributed to high-performance, Photoshop-like canvas & web studio interfaces using Angular, React, and Next.js.",
    ],
    tasks: [
      {
        ticketId: "CL-101",
        title: "Code-Gen Libraries & Voice-to-Action AI Agents",
        detail:
          "Architected AI-driven code generation modules, voice-command agent loops, and intelligent automation workflows.",
        tag: "AI Systems",
        status: "SHIPPED",
      },
      {
        ticketId: "CL-102",
        title: "Mapbox Multi-Layer Geospatial Mapping",
        detail:
          "Integrated Mapbox GL with custom interactive multi-layer overlays, filtering, and real-time coordinate telemetry.",
        tag: "Mapbox GL",
        status: "SHIPPED",
      },
      {
        ticketId: "CL-103",
        title: "Stripe E-Commerce Payment Flows",
        detail:
          "Built end-to-end e-commerce checkout, subscription billing, and webhook synchronization powered by Stripe.",
        tag: "Stripe",
        status: "DONE",
      },
      {
        ticketId: "CL-104",
        title: "Photoshop-Grade Interactive Web Studio",
        detail:
          "Contributed high-FPS canvas tools, layer panels, and responsive UI architecture across Angular, React & Next.js.",
        tag: "Canvas UI",
        status: "SHIPPED",
      },
    ],
    stack: ["Next.js", "React", "Angular", "TypeScript", "Mapbox", "Stripe", "AI Agents", "Node.js"],
  },
  {
    id: "crekey",
    roomNo: "02",
    badgeId: "CK-2210",
    workspaceHost: "nisar@crekey — angular-pm-suite",
    role: "Front-End Developer (Angular)",
    company: "Crekey Solutions",
    companyTagline: "Collaborative Project Management Platforms",
    period: "OCT 2022 — NOV 2022",
    yearTag: "2022",
    location: "Karachi, Pakistan",
    summary:
      "Developed and maintained a collaborative project management tool using Angular, Angular Material, and DevExtreme to enhance team coordination and task tracking. Focused on responsive Bootstrap and SASS interfaces, real-time RxJS updates, and clean maintainable frontend architecture.",
    accentWords: [
      "project",
      "management",
      "Angular,",
      "Angular",
      "Material,",
      "DevExtreme",
      "real-time",
      "RxJS",
      "maintainable",
    ],
    highlights: [
      "Built complex data grids, boards, and workflows using Angular Material and DevExtreme.",
      "Implemented reactive real-time updates with RxJS streams.",
      "Crafted responsive, maintainable UI architecture with Bootstrap and SASS.",
    ],
    tasks: [
      {
        ticketId: "CK-201",
        title: "Project Management & Task Tracking Boards",
        detail:
          "Engineered modular Angular workspaces with Angular Material & DevExtreme data grids for team task visibility.",
        tag: "Angular + DevExtreme",
        status: "SHIPPED",
      },
      {
        ticketId: "CK-202",
        title: "Reactive Real-Time Streams with RxJS",
        detail:
          "Implemented clean RxJS observables and state pipelines so collaborative board updates stay instant and predictable.",
        tag: "RxJS",
        status: "DONE",
      },
      {
        ticketId: "CK-203",
        title: "Responsive SASS & Bootstrap Architecture",
        detail:
          "Structured reusable SASS partials and responsive layouts ensuring fast, clean, and maintainable UI delivery.",
        tag: "SASS / Architecture",
        status: "SHIPPED",
      },
    ],
    stack: ["Angular", "TypeScript", "Angular Material", "DevExtreme", "RxJS", "SASS", "Bootstrap"],
  },
  {
    id: "poulta",
    roomNo: "03",
    badgeId: "PL-2106",
    workspaceHost: "nisar@poulta — iot-farm-telemetry",
    role: "Front-End Developer",
    company: "Poulta Inc.",
    companyTagline: "Next-Gen Real-Time AgTech & Farm Telemetry",
    period: "JUN 2021 — SEP 2022",
    yearTag: "2021–2022",
    location: "Karachi, Pakistan",
    summary:
      "Contributed to building a next-gen, real-time data-driven tool for poultry farm management. Developed responsive UI components using Angular, TypeScript, and Bootstrap to visualize live data and insights, enabling early detection, prediction, and prevention of losses across the poultry value chain.",
    accentWords: [
      "next-gen,",
      "real-time",
      "poultry",
      "farm",
      "Angular,",
      "TypeScript,",
      "live",
      "data",
      "early",
      "detection,",
      "prediction,",
      "prevention",
    ],
    highlights: [
      "Designed responsive live telemetry components in Angular, TypeScript, and Bootstrap.",
      "Visualized real-time environmental and operational metrics for rapid farm decisions.",
      "Enabled early anomaly detection and predictive loss-prevention dashboards.",
    ],
    tasks: [
      {
        ticketId: "PL-301",
        title: "Live IoT Farm Telemetry Dashboards",
        detail:
          "Built real-time sensor dashboards visualizing temperature, flock health, and environmental insights in Angular & TypeScript.",
        tag: "Live Data UI",
        status: "SHIPPED",
      },
      {
        ticketId: "PL-302",
        title: "Early Anomaly Detection & Loss Prevention",
        detail:
          "Created alert workflows and predictive trend indicators helping farm operators prevent losses early across the value chain.",
        tag: "Predictive Insights",
        status: "SHIPPED",
      },
      {
        ticketId: "PL-303",
        title: "Responsive Component Library & WebSocket Feeds",
        detail:
          "Delivered responsive Bootstrap & Angular UI components wired to live WebSocket & REST endpoints for field reliability.",
        tag: "Angular + WebSocket",
        status: "DONE",
      },
    ],
    stack: ["Angular", "TypeScript", "RxJS", "RESTful APIs", "WebSocket", "Bootstrap"],
  },
];

export const SELECTED_PROJECTS: ProjectItem[] = [
  {
    id: "ai-agents-codegen",
    title: "AI Code-Gen & Voice-to-Action Agents",
    year: "2024 — 2025",
    category: "AI Systems · NDA / Private",
    platform: "web",
    description:
      "Architected intelligent automation pipelines, code generation libraries, and voice-driven AI agents built for speed and reliability.",
    features: [
      "Modular code generation libraries & schema-driven output pipelines",
      "Voice-to-action AI agent workflows with live command execution",
      "Intelligent multi-step task automation & resilient error handling",
    ],
    stack: ["Next.js", "React", "TypeScript", "NestJS", "Node.js", "AI Agents", "RESTful APIs"],
  },
  {
    id: "creative-web-studio",
    title: "Interactive Photoshop-Style Web Studio",
    year: "2024 — 2025",
    category: "High-Performance UI · NDA / Private",
    platform: "web",
    description:
      "Contributed to desktop-caliber interactive creative web tools engineered for smooth canvas manipulation and responsive state updates.",
    features: [
      "Interactive layer controls, tool panels & real-time visual previews",
      "High-FPS rendering optimizations for complex browser workflows",
      "Clean, modular component architecture across Angular, React & Next.js",
    ],
    stack: ["Angular", "React", "Next.js", "TypeScript", "Tailwind", "SASS"],
  },
  {
    id: "geospatial-mapping",
    title: "Multi-Layer Geospatial Mapping Suite",
    year: "2024 — 2025",
    category: "Geospatial Tech · NDA / Private",
    platform: "web",
    description:
      "Engineered interactive multi-layer map visualization tools enabling teams to inspect, filter, and interact with spatial data layers.",
    features: [
      "Mapbox integration with custom multi-layer toggleable overlays",
      "Interactive markers, boundaries & dynamic viewport filtering",
      "Responsive map controls paired with real-time API data feeds",
    ],
    stack: ["Mapbox", "React", "Next.js", "TypeScript", "Tailwind", "RESTful APIs"],
  },
  {
    id: "ecommerce-stripe",
    title: "E-Commerce & Stripe Payment Platform",
    year: "2024 — 2025",
    category: "Commerce & Payments · NDA / Private",
    platform: "web",
    description:
      "Built full-stack e-commerce flows with secure payment processing, webhook synchronization, and clean customer checkout ergonomics.",
    features: [
      "Stripe checkout integration, billing states & webhook handling",
      "Responsive product catalog, cart persistence & order tracking",
      "Scalable Node.js APIs backed by MongoDB, Redis & Prisma ORM",
    ],
    stack: ["Next.js", "NestJS", "Node.js", "Stripe", "MongoDB", "Redis", "Prisma ORM"],
  },
  {
    id: "project-management-suite",
    title: "Real-Time Project Management Tool",
    year: "2022",
    category: "Team Collaboration · NDA / Private",
    platform: "web",
    description:
      "Developed and maintained an enterprise Angular task tracking and team collaboration suite with live reactive state updates.",
    features: [
      "Interactive task tracking boards & high-density DevExtreme data grids",
      "Real-time collaborative updates powered by RxJS streams",
      "Maintainable responsive UI built with Angular Material, Bootstrap & SASS",
    ],
    stack: ["Angular", "TypeScript", "Angular Material", "DevExtreme", "RxJS", "SASS"],
  },
  {
    id: "iot-farm-telemetry",
    title: "Real-Time IoT Farm Telemetry & Analytics",
    year: "2021 — 2022",
    category: "Live Data Visualization · NDA / Private",
    platform: "web",
    description:
      "Contributed to a next-gen data-driven farm management platform turning live sensor streams into early detection and loss prevention.",
    features: [
      "Live data visualization dashboards for real-time operational insights",
      "Early anomaly detection & predictive loss-prevention indicators",
      "Responsive Angular & Bootstrap components wired to WebSocket feeds",
    ],
    stack: ["Angular", "TypeScript", "WebSocket", "RxJS", "Bootstrap", "RESTful APIs"],
  },
  {
    id: "voice-cart-mobile",
    title: "Voice-Controlled Mobile Ordering App",
    year: "2024 — 2025",
    category: "Mobile AI Commerce · NDA / Private",
    platform: "mobile",
    description:
      "Cross-platform mobile commerce experience where shoppers speak naturally to add items straight into their cart via NLP & AI agents.",
    features: [
      "Hands-free voice-to-cart ordering powered by NLP intent extraction",
      "Instant cart synchronization, Stripe checkout & live order status",
      "Smooth native-feel gesture navigation built in React Native & TypeScript",
    ],
    stack: ["React Native", "TypeScript", "AI Agents", "NestJS", "Stripe", "Redis"],
  },
  {
    id: "ionic-field-geo-app",
    title: "Hybrid Field Operations & Map App",
    year: "2023 — 2024",
    category: "Hybrid Mobile · NDA / Private",
    platform: "mobile",
    description:
      "Built a hybrid iOS & Android field operations app combining Angular, Ionic, and interactive Mapbox layers for on-site teams.",
    features: [
      "Interactive mobile Mapbox overlays with offline-friendly state sync",
      "Reusable Ionic + Angular component library with fluid native transitions",
      "Real-time task check-ins connected to scalable Node.js REST APIs",
    ],
    stack: ["Ionic", "Angular", "TypeScript", "Mapbox", "Node.js", "MongoDB"],
  },
  {
    id: "mobile-telemetry-companion",
    title: "Live Telemetry & Alert Companion App",
    year: "2022 — 2023",
    category: "Mobile IoT Monitoring · NDA / Private",
    platform: "mobile",
    description:
      "Real-time mobile monitoring app delivering instant anomaly alerts, live sensor feeds, and quick operational actions on the go.",
    features: [
      "Sub-second WebSocket telemetry feeds with threshold breach alerts",
      "Touch-optimized KPI cards & historical trend sparklines",
      "Reliable background sync backed by Node.js, Redis & RESTful APIs",
    ],
    stack: ["React Native", "TypeScript", "WebSocket", "Node.js", "Redis", "RESTful APIs"],
  },
];

export const SKILL_GROUPS = [
  {
    index: "A",
    title: "Frontend Architecture",
    period: "PRIMARY CRAFT",
    items: [
      "Angular (v8–v18)",
      "React.js",
      "Next.js",
      "TypeScript",
      "JavaScript (ESNext)",
      "HTML5 & CSS3",
      "SASS / SCSS",
      "Tailwind CSS",
      "Ionic",
    ],
  },
  {
    index: "B",
    title: "UI Systems & State",
    period: "DESIGN TO CODE",
    items: [
      "Angular Material",
      "Taiga UI",
      "DevExtreme",
      "Material UI",
      "Bootstrap & Ngx Bootstrap",
      "RxJS",
      "NgRx",
      "Redux",
    ],
  },
  {
    index: "C",
    title: "Backend, Data & Realtime",
    period: "FULL STACK",
    items: [
      "Node.js",
      "Express.js",
      "Sails.js",
      "Prisma ORM",
      "MongoDB",
      "Redis",
      "Firebase",
      "RESTful APIs",
      "WebSocket",
    ],
  },
  {
    index: "D",
    title: "Platforms & Core Strengths",
    period: "PRODUCTION",
    items: [
      "Mapbox Multi-Layer",
      "Stripe Payments",
      "Git & GitLab",
      "Frontend Architecture Design",
      "UI/UX & Visual Design",
      "Creative Implementation",
      "Problem Solving",
      "Team Collaboration",
    ],
  },
];

export const EDUCATION_ITEMS: EducationItem[] = [
  {
    id: "dic",
    institution: "Dignous Innovation Center (DIC)",
    degree: "Diploma in Information Technology (DIT) & Certificate in Web Development",
    period: "JAN 2020 — OCT 2022",
    detail: "Graduated with distinction — achieved 98% in the Web Development Test.",
  },
  {
    id: "mehran",
    institution: "Mehran Degree College, Moro Town Campus",
    degree: "Intermediate in Pre-Engineering — Grade A",
    period: "AUG 2020 — DEC 2021",
    detail: "Strong analytical foundation in mathematics, physics, and engineering principles.",
  },
];
