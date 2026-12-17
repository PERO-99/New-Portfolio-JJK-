export interface Project {
  id: string;
  title: string;
  shortTitle: string;
  subtitle: string;
  category: string;
  group: "featured" | "advanced" | "additional";
  description: string;
  problem?: string;
  solution?: string;
  features: string[];
  technologies: string[];
  contribution?: string;
  github?: string;
  liveDemo?: string;
  liveLabel?: string;
  screenshot?: string;
  featured: boolean;
  corridorOrder?: number;
  achievement?: string;
  accent: string;
}

export interface AchievementRecord {
  date: string;
  name: string;
  note: string;
  tier: "victory" | "ranking" | "education" | "participation";
}

export interface CertificationItem {
  title: string;
  issuer: string;
  credentialId?: string;
  url?: string;
  date?: string;
}

export const chapters = [
  "home",
  "origin",
  "skills",
  "work",
  "records",
  "allies",
  "contact",
];

export const github = "https://github.com/PERO-99";
export const resumePath = "/resume/Manjeet_Kumar_Resume_Updated.pdf";
export const resumeDownloadName = "Manjeet_Kumar_Resume_Updated.pdf";

export const profile = {
  name: "Manjeet Kumar",
  title: "AI & Full-Stack Developer",
  tagline:
    "Building Intelligent Systems, Autonomous AI Agents and Real-World Applications.",
  location: "Ranchi, Jharkhand, India",
  email: "manjeetk7979@gmail.com",
  phone: "+91 9110192362",
  university: "Rungta International Skills University",
  degree: "B.Tech in Computer Science Engineering (AI & ML)",
  duration: "2025–2029",
  highlights: "2× Campus PromptWars Winner · Hack2Skill Competition Winner",
};

export const links: [string, string][] = [
  ["GitHub", github],
  ["LinkedIn", "https://linkedin.com/in/manjeet-kumar-146a67393"],
  ["Instagram", "https://instagram.com/manjeet_91101"],
  ["Call", "tel:+919110192362"],
];

export const projects: Project[] = [
  {
    id: "setu",
    title: "SETU — Multi-Agent AI Disaster Management and Emergency Response System",
    shortTitle: "SETU",
    subtitle: "Autonomous Multi-Agent Disaster Intelligence & Tactical Response Matrix",
    category: "Agentic AI · Disaster Intelligence · Computer Vision",
    group: "featured",
    description:
      "An AI-powered disaster management platform combining multi-agent emergency triage, geospatial visualization, computer vision analysis, and coordinated responder workflows.",
    problem:
      "During floods and landslides, emergency helplines overload, responders lack hazard visibility, and relief distribution lags behind critical ground conditions.",
    solution:
      "Connects citizen SOS beacons, multilingual Google Gemini triage cascades, FastAPI + YOLOv8 + OpenCV aerial inspection, and 2D/3D tactical command views.",
    features: [
      "Citizen SOS beacon & shelter radar with multilingual emergency voice/text triage",
      "Multi-model Google Gemini cascade with local fallback resilience",
      "FastAPI backend integrating Ultralytics YOLOv8 and OpenCV frame analysis",
      "2D Leaflet / OpenStreetMap tactical maps paired with 3D CesiumJS terrain exploration",
      "Volunteer dispatch workflows and automated Situation Report (SitRep) drafting",
    ],
    technologies: [
      "Next.js",
      "React",
      "TypeScript",
      "Python",
      "FastAPI",
      "Google Gemini",
      "YOLOv8",
      "PyTorch",
      "OpenCV",
      "CesiumJS",
      "Leaflet",
      "Tailwind CSS",
    ],
    contribution:
      "Designed and implemented the multi-tier citizen, volunteer, and tactical command architecture, Gemini triage cascade, and Python computer-vision backend.",
    github:
      "https://github.com/PERO-99/SETU-AI-based-Disaster-Management-and-Rapidness-System",
    screenshot: "/projects/setu/cover.webp",
    featured: true,
    corridorOrder: 1,
    accent: "#398bff",
  },
  {
    id: "arachne",
    title: "ARACHNE 2.0 — Autonomous Adaptive Web Intelligence Network",
    shortTitle: "ARACHNE",
    subtitle: "Mission-Driven Multi-Agent Web Intelligence & Capability Foundry",
    category: "Autonomous AI · Multi-Agent Systems · Adaptive Web Intelligence",
    group: "featured",
    description:
      "An autonomous multi-agent web intelligence system that turns natural-language research goals into discovery workflows, generates custom extractors for unfamiliar structures, and verifies findings against an evidence ledger.",
    problem:
      "Static scrapers break on unfamiliar DOM layouts, dynamic pages, and unsupported document formats, while single-agent bots hallucinate ungrounded claims.",
    solution:
      "Coordinates Mission Director, Capability Engineer, Critic, Debugging Agent, Prosecutor, Defender, and Auditor with sandboxed extractor synthesis and SSE telemetry.",
    features: [
      "Mission-driven autonomous discovery via DuckDuckGo, Common Crawl, and RSS without manual URLs",
      "Adaptive Capability Foundry generating, statically inspecting (AST/Bandit/Ruff), and repairing extractors in bounded subprocesses",
      "Closed Evidence Ledger courtroom validation rejecting unsupported claims",
      "Procedural 2D inverse-kinematics spider UI synchronized in real time via Server-Sent Events",
      "SQLite WAL 3-tier memory and reusable capability registry with RapidFuzz matching",
    ],
    technologies: [
      "Python",
      "Playwright",
      "Chromium",
      "SQLite WAL",
      "Server-Sent Events",
      "AST / Bandit",
      "RapidFuzz",
      "Microsoft MarkItDown",
      "Gemini",
      "Groq",
      "OpenRouter",
      "JavaScript",
    ],
    contribution:
      "Engineered the end-to-end multi-agent pipeline, Capability Foundry sandbox lifecycle, SQLite WAL memory store, and real-time SSE spider visualization.",
    screenshot: "/projects/arachne/cover.webp",
    featured: true,
    corridorOrder: 2,
    accent: "#80dfff",
  },
  {
    id: "rungta-event-hub",
    title: "Rungta University Event Hub — Campus Event Management Platform",
    shortTitle: "EVENT HUB",
    subtitle: "Database-Backed Event Registration, Entry Verification & Admin Analytics",
    category: "Full-Stack Development · Authentication · Database Engineering",
    group: "featured",
    description:
      "A full-stack campus event management platform featuring SQLite-backed event registration, digital entry-pass verification, .ics calendar exports, and role-based administrative analytics.",
    problem:
      "Campus technical events and student builder days need unified registration, waitlist handling, duplicate prevention, and verifiable entry passes without third-party sprawl.",
    solution:
      "Built a Node.js + SQLite full-stack portal with a 3-step registration workflow, scrypt-secured admin authentication, HttpOnly sessions, and live SVG analytics.",
    features: [
      "Dynamic campus event, speaker, track, venue, and schedule catalog",
      "3-step registration flow with duplicate check, automatic waitlist, unique IDs, and .ics export",
      "Digital entry-pass verification by registration ID or email",
      "Role-based Admin Dashboard secured with salted scrypt hashing and HttpOnly cookies",
      "Searchable registrations table, CSV export, audit logs, and SVG analytics charts",
    ],
    technologies: [
      "Node.js",
      "JavaScript",
      "SQLite",
      "HTML5",
      "CSS3",
      "REST APIs",
      "Scrypt Auth",
      "HttpOnly Sessions",
      "SVG Charts",
      "EmailJS",
    ],
    contribution:
      "Built the public multi-page event portal, SQLite schema, REST API, scrypt session authentication, and administrative analytics dashboard.",
    github:
      "https://github.com/PERO-99/AWS-student-builder-community-site-",
    liveDemo: "https://aws-student-builder-community-site.vercel.app/",
    screenshot: "/projects/event-hub/cover.webp",
    featured: true,
    corridorOrder: 3,
    accent: "#8054f4",
  },
  {
    id: "sentinel",
    title: "SENTINEL — AI-Powered Sports IP Protection Engine",
    shortTitle: "SENTINEL",
    subtitle: "Sports Broadcast Monitoring & Automated Enforcement Workflow",
    category: "AI Engineering · Computer Vision · Digital Rights Protection",
    group: "featured",
    description:
      "An AI-assisted sports intellectual property protection platform designed to identify potentially unauthorized sports streams and streamline digital rights monitoring and takedown drafting.",
    problem:
      "Live sports broadcasts face rapid unauthorized restreaming across social and video platforms, making manual monitoring and DMCA reporting slow.",
    solution:
      "Combines visual AI analysis via Google Gemini Vision with multi-platform monitoring views, evidence logging, and guided DMCA notice generation.",
    features: [
      "Visual content inspection and threat monitoring dashboard",
      "Multi-platform broadcast scanning workflow across major social channels",
      "Digital evidence logging with severity views and analytics charts",
      "AI-assisted DMCA takedown draft and legal dossier generation",
    ],
    technologies: [
      "React",
      "Vite",
      "Node.js",
      "Express",
      "Google Gemini Vision",
      "Recharts",
      "Framer Motion",
      "YouTube API",
    ],
    contribution:
      "Built frontend monitoring workflows, threat analytics views, and Gemini-assisted broadcast analysis and DMCA drafting flows.",
    github:
      "https://github.com/PERO-99/PS-1-Google-Solution-Challenge-CODE4Real",
    liveDemo:
      "https://ps-1-google-solution-challenge-code-liart.vercel.app/",
    screenshot: "/projects/sentinel/cover.webp",
    featured: true,
    corridorOrder: 4,
    achievement: "PromptWars Challenge Certificate",
    accent: "#d71935",
  },
  {
    id: "pipeline-medic-five",
    title: "LedgerGuard — Autonomous Data Pipeline Triage Agent",
    shortTitle: "LedgerGuard",
    subtitle: "Bounded AI Repair Planning & Deterministic Financial Verification",
    category: "Agentic AI · Data Engineering · Intelligent Automation",
    group: "advanced",
    description:
      "An autonomous pipeline triage agent that inspects broken sales and settlement CSV/XLSX imports, simulates repairs on isolated copies, verifies 14 financial & schema invariants, and exports audited CSVs plus regression tests.",
    problem:
      "Broken CSV/XLSX webhook retries and mixed date/currency formats corrupt financial ledgers if patched blindly.",
    solution:
      "Separates Google Gemini tool-calling planning from deterministic Python copy repairs, decimal ledger reconciliation, and holdout batch verification.",
    features: [
      "Natural-language issue interpretation and off-domain request rejection",
      "Allowlisted copy-only CSV/XLSX repair simulation",
      "14 deterministic financial & schema invariants with holdout verification",
      "Audited CSV export and generated executable regression.py test",
    ],
    technologies: [
      "Python",
      "Google Gemini Tool Calling",
      "JavaScript",
      "Decimal Ledger Verification",
      "CSV/XLSX",
    ],
    github: "https://github.com/PERO-99/Pipeline-medic-",
    liveDemo: "https://pipeline-medic-five.vercel.app/",
    screenshot: "/projects/ledgerguard/cover.webp",
    featured: false,
    accent: "#398bff",
  },
  {
    id: "project-synapse",
    title: "SYNAPSE — The Stadium Intelligence Mesh",
    shortTitle: "SYNAPSE",
    subtitle: "Edge-Resilient Smart Stadium & Tournament Operations Concept",
    category: "AI Systems · Smart Infrastructure · Event Operations",
    group: "advanced",
    description:
      "An intelligent stadium operations platform exploring edge-resilient wayfinding, multilingual fan assistance, and tournament crowd coordination for high-density venues.",
    problem:
      "Cellular networks saturate during peak stadium kickoff loads, interrupting live fan navigation and safety updates.",
    solution:
      "Models an edge-mesh architecture pairing local access-point inference with synced routing, multilingual crowd alerts, and tournament ops views.",
    features: [
      "Edge-first stadium wayfinding and safety guidance architecture",
      "Multilingual crowd communication and accessibility flows",
      "Interactive tournament & operations dashboard showcase",
    ],
    technologies: [
      "HTML5",
      "CSS3",
      "JavaScript",
      "Edge AI Architecture",
      "Glassmorphism UI",
    ],
    github: "https://github.com/PERO-99/Project-SYNAPSE",
    screenshot: "/projects/synapse/cover.webp",
    featured: false,
    achievement: "PromptWars Challenge Certificate",
    accent: "#fbbf24",
  },
  {
    id: "planet-wars",
    title: "Planet Wars — Multi-Agent AI Battle System",
    shortTitle: "Planet Wars",
    subtitle: "Reinforcement Learning & Competitive Strategy Simulation",
    category: "Reinforcement Learning · Multi-Agent AI · Simulation",
    group: "advanced",
    description:
      "A multi-agent real-time strategy simulation benchmarking heuristic and PPO reinforcement-learning agents with self-play training, ELO tournaments, and interactive Canvas replay visualization.",
    problem:
      "Evaluating competing multi-agent resource-allocation policies requires deterministic simulation, self-play curricula, and visual replay inspection.",
    solution:
      "Implements simultaneous fleet combat physics, five agent archetypes including attention-based PPO, ELO tournaments, and a web replay viewer.",
    features: [
      "Simultaneous real-time fleet dispatch and combat simulation engine",
      "5 agent strategies: Random, Greedy, Defensive, Aggressive, and PPO (RL)",
      "Self-play curriculum training and ELO-rated agent tournament runner",
      "Interactive HTML5 Canvas replay & strategy visualization",
    ],
    technologies: [
      "Python",
      "PyTorch",
      "PPO Reinforcement Learning",
      "HTML5 Canvas",
      "JavaScript",
    ],
    github: "https://github.com/PERO-99/Space-Wars-an-AI-agent-game",
    screenshot: "/projects/planet-wars/cover.webp",
    featured: false,
    accent: "#a855f7",
  },
  {
    id: "veritas-x",
    title: "VERITAS X — AI Trust and Threat Detection Platform",
    shortTitle: "VERITAS X",
    subtitle: "Real-Time Scam, Phishing & Media Risk Analysis",
    category: "Artificial Intelligence · Digital Security",
    group: "advanced",
    description:
      "A digital trust and threat-detection platform combining a Chrome extension, FastAPI WebSocket backend, and React dashboard to flag OTP, UPI, KYC, and phishing patterns in real time.",
    problem:
      "Users struggle to spot fraudulent KYC links, fake payment prompts, and phishing pages while actively browsing.",
    solution:
      "Streams page, text, and frame signals from a browser extension to a FastAPI risk-scoring backend for instant SAFE, SUSPICIOUS, or DANGER alerts.",
    features: [
      "Chrome extension for automatic page scanning and selected-text checks",
      "FastAPI + WebSocket backend with 0–100 risk scoring and explanations",
      "React + Tailwind threat feed, analytics, and manual Scan Studio",
    ],
    technologies: [
      "Python",
      "FastAPI",
      "WebSockets",
      "React",
      "Tailwind CSS",
      "Chrome Extension",
    ],
    github: "https://github.com/PERO-99/Devfolio-project",
    screenshot: "/projects/veritas/cover.webp",
    featured: false,
    accent: "#38bdf8",
  },
  {
    id: "dost_ai",
    title: "Dost AI — AI-Powered Legal and Government Assistance Platform",
    shortTitle: "Dost AI",
    subtitle: "Guided Indian Civic Document Drafting & Scheme Discovery",
    category: "Applied AI · Civic Tech · Multi-Model Streaming",
    group: "advanced",
    description:
      "An AI-assisted platform simplifying access to Indian civic workflows, including guided RTI drafts, consumer complaint templates, scheme checks, and RTO lookups across multiple LLM providers.",
    problem:
      "Navigating fragmented government portals, RTI formats, and scheme eligibility rules creates friction for everyday citizens.",
    solution:
      "Combines React, Firebase Auth/Firestore, Google Cloud Run, RapidAPI lookups, and multi-model streaming (Gemini, OpenAI, Claude) for guided informational assistance.",
    features: [
      "Guided RTI application, consumer complaint, and notice drafting templates",
      "Government scheme checker and RapidAPI vehicle/RTO information lookups",
      "Multi-model streaming integration (Gemini, OpenAI, Claude) with Firebase persistence",
    ],
    technologies: [
      "React",
      "Firebase",
      "Firestore",
      "Google Cloud Run",
      "Gemini",
      "OpenAI",
      "Claude",
      "RapidAPI",
    ],
    screenshot: "/projects/dost-ai/cover.webp",
    featured: false,
    accent: "#80dfff",
  },
  {
    id: "infernus",
    title: "INFERNUS — Rise of the Damned",
    shortTitle: "INFERNUS",
    subtitle: "Wave-Based Dark-Fantasy Dungeon Survival Game",
    category: "Interactive Development · Game Engineering",
    group: "additional",
    description:
      "A browser-based dark-fantasy dungeon survival game featuring real-time mouse-aimed combat, dodge rolls with invincibility frames, five character skills, Rage Mode, and Supabase persistence.",
    features: [
      "Real-time wave combat with dodge roll i-frames, combo multipliers, and Rage Mode",
      "5 character skills (Wave Slash, Firestorm, Dark Nova, Chain Lightning, Death Mark)",
      "Node.js + Express backend with Supabase PostgreSQL progression",
    ],
    technologies: ["JavaScript", "HTML5 Canvas", "Node.js", "Express", "Supabase", "PostgreSQL"],
    github: "https://github.com/PERO-99/INFERNUS-The-Dungeon-Game",
    liveDemo: "https://infernus-the-dungeon-game.onrender.com/",
    liveLabel: "Play Live",
    screenshot: "/projects/infernus/cover.webp",
    featured: false,
    accent: "#f97316",
  },
  {
    id: "project-tide",
    title: "Project Tide — Intelligent Student Productivity Platform",
    shortTitle: "Project Tide",
    subtitle: "3D Student Companion, Timetable Planner & Focus Workspace",
    category: "Full-Stack Development · Productivity · Interactive 3D",
    group: "additional",
    description:
      "An academic workspace unifying an interactive Three.js 3D companion, weekly timetable grid, Pomodoro soundscapes, task triage, 3D flashcards, GPA calculator, and Supabase cloud sync.",
    features: [
      "Three.js interactive 3D student avatar with idle physics and customization",
      "Timetable planner, Kanban task triage, flashcards, and GPA calculator",
      "Supabase PostgreSQL synchronization with offline LocalStorage fallback",
    ],
    technologies: [
      "Three.js",
      "Node.js",
      "JavaScript",
      "Supabase",
      "PostgreSQL",
      "HTML5 / CSS3",
    ],
    github: "https://github.com/PERO-99/Project-Tide-for-Students",
    screenshot: "/projects/tide/cover.webp",
    featured: false,
    accent: "#2dd4bf",
  },
  {
    id: "shambhala",
    title: "SHAMBHALA — Autonomous Productivity Engine",
    shortTitle: "SHAMBHALA",
    subtitle: "Behavioral Drift Detection & Proactive Focus Interventions",
    category: "Intelligent Automation · Productivity",
    group: "additional",
    description:
      "An AI productivity companion powered by Groq Llama 3.1 8B Instant that calculates a live task Drift Score and triggers hyper-specific micro-step interventions before deadlines slip.",
    features: [
      "Live Behavioral Drift Score tracking time remaining vs. estimated work",
      "Natural-language task control using structured JSON outputs via Groq",
      "Micro-step intervention prompts and focus impact visualizer",
    ],
    technologies: [
      "React",
      "TypeScript",
      "Vite",
      "Groq API",
      "CSS3",
    ],
    github: "https://github.com/PERO-99/SHAMBHALA-codingninja-project",
    liveDemo: "https://shambhala-codingninja-project.vercel.app/",
    screenshot: "/projects/shambhala/cover.webp",
    featured: false,
    accent: "#6366f1",
  },
  {
    id: "project-vayu-zeta",
    title: "VAYU — Carbon Footprint Awareness Platform",
    shortTitle: "VAYU",
    subtitle: "Editorial Ecological Storytelling & Groq-Powered Climate Assistant",
    category: "Environmental Technology · Interactive Visualization",
    group: "additional",
    description:
      "An interactive environmental awareness platform pairing GSAP scroll-driven visual stories from river systems to coral reefs with Vayu AI (Groq Llama 3.3 70B with Gemini/offline fallback).",
    features: [
      "Multi-column parallax hero and filterable environmental story archive",
      "Vayu AI climate assistant with Groq Cloud and offline knowledge fallback",
      "GSAP ScrollTrigger editorial reveal choreography",
    ],
    technologies: [
      "React",
      "TypeScript",
      "GSAP ScrollTrigger",
      "Groq (Llama 3.3 70B)",
      "Gemini Fallback",
    ],
    github: "https://github.com/PERO-99/Project-VAYU",
    liveDemo: "https://project-vayu-zeta.vercel.app/",
    screenshot: "/projects/vayu/cover.webp",
    featured: false,
    achievement: "PromptWars Challenge Certificate",
    accent: "#10b981",
  },
];

export const records: AchievementRecord[] = [
  {
    date: "2026",
    name: "PromptWars 2026 — Winner",
    note: "Campus-Level Competition at Rungta International Skills University. Won through practical generative AI, prompt engineering, and rapid full-stack development.",
    tier: "victory",
  },
  {
    date: "2025",
    name: "PromptWars 2025 — Winner",
    note: "Campus-Level Competition at Rungta International Skills University. Secured victory by applying AI-assisted development and creative problem-solving.",
    tier: "victory",
  },
  {
    date: "Winner",
    name: "Hack2Skill Competition — Winner",
    note: "Achieved a separate Hack2Skill competition victory through competitive problem-solving and practical technical project development.",
    tier: "victory",
  },
  {
    date: "1st Place",
    name: "Tata Steel Science Project Competition",
    note: "Awarded First Place in the Tata Steel Science Project Competition.",
    tier: "ranking",
  },
  {
    date: "2026",
    name: "Bharat Budget Quest 2026 — Finalist",
    note: "Selected as a finalist in Bharat Budget Quest 2026.",
    tier: "ranking",
  },
  {
    date: "Rankings",
    name: "MVP Builders (Runner-Up) · Tech Sprint Hackathon (5th Place)",
    note: "Runner-Up at MVP Builders College Event and Fifth Place at Tech Sprint Hackathon.",
    tier: "ranking",
  },
  {
    date: "2025–29",
    name: "B.Tech in Computer Science Engineering (AI & ML)",
    note: "Rungta International Skills University. Secondary Academic Record: Class XII — 80% · Class X — 93%.",
    tier: "education",
  },
  {
    date: "Events",
    name: "Hackathons, Dev Days & Community Participation",
    note: "Participant in Vibe2Ship Hackathon (Coding Ninjas), GitHub Dev Days, Google Labs Sessions, and University Hackathons.",
    tier: "participation",
  },
];

export const certifications: CertificationItem[] = [
  {
    title: "Object Oriented Programming in Java",
    issuer: "IBM · Coursera",
    credentialId: "7SLCUWMK1HHT",
    url: "https://coursera.org/verify/7SLCUWMK1HHT",
    date: "May 2026",
  },
  {
    title: "Calculus for Machine Learning and Data Science",
    issuer: "DeepLearning.AI · Coursera",
    credentialId: "WMX2EWDZL4U3",
    url: "https://coursera.org/verify/WMX2EWDZL4U3",
    date: "Jun 2026",
  },
  {
    title: "Python Programming Fundamentals",
    issuer: "Microsoft · Coursera",
    credentialId: "UKMNOIIJNYHT",
    url: "https://coursera.org/verify/UKMNOIIJNYHT",
    date: "Dec 2026",
  },
  {
    title: "Data Structures and Algorithms",
    issuer: "Amazon · Coursera",
    credentialId: "IR0FR9IYUSY4",
    url: "https://coursera.org/verify/IR0FR9IYUSY4",
    date: "Dec 2026",
  },
  {
    title: "TCS iON Career Edge – Young Professional",
    issuer: "Tata Consultancy Services",
    credentialId: "272697-34493219-1016",
    date: "Dec 2026",
  },
  {
    title: "C Programming",
    issuer: "Coursera",
  },
  {
    title: "HTML, CSS and JavaScript",
    issuer: "Coursera",
  },
  {
    title: "Google Study Jam",
    issuer: "Google Developer Community",
  },
  {
    title:
      "PromptWars Challenge Certificates (4 Builds: Government Election Platform, Environment Awareness Platform, Sports IP Protection Engine, Smart Stadiums & Tournament Ops for FIFA World Cup 2026)",
    issuer: "Google for Developers × Hack2Skill",
  },
];

export const skills: [string, string, string, string, string][] = [
  [
    "Six Eyes",
    "AI Engineering",
    "Artificial Intelligence · Generative AI · Agentic AI · Multi-Agent Systems · Autonomous AI Agents · Prompt Engineering · Gemini · OpenAI · Claude · Groq · OpenRouter · YOLOv8 · Reinforcement Learning (PPO)",
    "六",
    "#80dfff",
  ],
  [
    "Red",
    "Frontend Engineering",
    "HTML5 · CSS3 · JavaScript · TypeScript · React · Next.js · Tailwind CSS · Three.js · Interactive Visualization · Responsive Web Development",
    "赤",
    "#ff6078",
  ],
  [
    "Blue",
    "Backend, Data & Cloud",
    "Python · Node.js · FastAPI · REST APIs · Server-Sent Events · SQLite · PostgreSQL · Firebase · Firestore · Supabase · Google Cloud Run · AWS Fundamentals · Authentication Systems",
    "青",
    "#619dff",
  ],
  [
    "Infinity",
    "Programming & Developer Tools",
    "C · Java · Git · GitHub · VS Code · Playwright · Google AI Studio · GitHub Copilot · Kiro · Antigravity · Vercel · Render · Rapid Prototyping",
    "∞",
    "#b296ff",
  ],
];
