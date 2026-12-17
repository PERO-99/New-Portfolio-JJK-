export interface Project {
  id: string;
  title: string;
  shortTitle: string;
  subtitle: string;
  category: string;
  description: string;
  technologies: string[];
  github?: string;
  liveDemo?: string;
  screenshot: string;
  corridorOrder?: number;
  accent: string;
}

export interface AchievementRecord {
  date: string;
  name: string;
  note: string;
  links?: { label: string; url: string }[];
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
  highlights: "2× PromptWars & Hack2Skill Winner",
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
    title: "SETU",
    shortTitle: "SETU",
    subtitle: "Multi-Agent AI Disaster Management & Response System",
    category: "Agentic AI · Disaster Intelligence · Computer Vision",
    description:
      "Multi-agent disaster intelligence platform uniting multilingual Gemini emergency triage, YOLOv8 + OpenCV aerial vision, and 2D/3D CesiumJS tactical command workflows.",
    technologies: [
      "Next.js",
      "TypeScript",
      "Python",
      "FastAPI",
      "Google Gemini",
      "YOLOv8",
      "OpenCV",
      "CesiumJS",
    ],
    github:
      "https://github.com/PERO-99/SETU-AI-based-Disaster-Management-and-Rapidness-System",
    screenshot: "/projects/setu/cover.webp",
    corridorOrder: 1,
    accent: "#398bff",
  },
  {
    id: "arachne",
    title: "ARACHNE 2.0",
    shortTitle: "ARACHNE",
    subtitle: "Autonomous Adaptive Web Intelligence Network",
    category: "Autonomous AI · Multi-Agent Systems",
    description:
      "Autonomous multi-agent web intelligence system that turns natural-language goals into discovery workflows, builds sandboxed custom extractors, and streams live state to a 2D IK spider UI.",
    technologies: [
      "Python",
      "Playwright",
      "SQLite WAL",
      "Server-Sent Events",
      "AST / Bandit",
      "RapidFuzz",
      "Gemini / Groq",
    ],
    screenshot: "/projects/arachne/cover.webp",
    corridorOrder: 2,
    accent: "#80dfff",
  },
  {
    id: "rungta-event-hub",
    title: "Rungta Event Hub",
    shortTitle: "EVENT HUB",
    subtitle: "Full-Stack Campus Event & Analytics Platform",
    category: "Full-Stack · Auth · Database Engineering",
    description:
      "SQLite-backed campus event catalog featuring a 3-step registration flow, waitlist automation, digital entry-pass verification, and a scrypt-secured admin analytics dashboard.",
    technologies: [
      "Node.js",
      "SQLite",
      "REST APIs",
      "Scrypt Auth",
      "HttpOnly Sessions",
      "SVG Analytics",
    ],
    github:
      "https://github.com/PERO-99/AWS-student-builder-community-site-",
    liveDemo: "https://aws-student-builder-community-site.vercel.app/",
    screenshot: "/projects/event-hub/cover.webp",
    corridorOrder: 3,
    accent: "#8054f4",
  },
  {
    id: "sentinel",
    title: "SENTINEL",
    shortTitle: "SENTINEL",
    subtitle: "AI-Powered Sports IP Protection Engine",
    category: "AI Engineering · Computer Vision · Digital Rights",
    description:
      "AI-assisted sports broadcast monitoring platform combining Gemini Vision content analysis, multi-platform threat tracking, and automated DMCA takedown workflows.",
    technologies: [
      "React",
      "Node.js",
      "Express",
      "Gemini Vision",
      "Recharts",
      "Framer Motion",
    ],
    github:
      "https://github.com/PERO-99/PS-1-Google-Solution-Challenge-CODE4Real",
    liveDemo:
      "https://ps-1-google-solution-challenge-code-liart.vercel.app/",
    screenshot: "/projects/sentinel/cover.webp",
    corridorOrder: 4,
    accent: "#d71935",
  },
  {
    id: "pipeline-medic-five",
    title: "LedgerGuard",
    shortTitle: "LedgerGuard",
    subtitle: "Autonomous Data Pipeline Triage Agent",
    category: "Agentic AI · Data Engineering",
    description:
      "Bounded AI triage agent that diagnoses broken CSV/XLSX sales imports, runs copy-only repair plans, verifies 14 deterministic ledger invariants, and exports audited CSVs and regression tests.",
    technologies: [
      "Python",
      "Google Gemini Tool Calling",
      "JavaScript",
      "Decimal Ledger Verification",
    ],
    github: "https://github.com/PERO-99/Pipeline-medic-",
    liveDemo: "https://pipeline-medic-five.vercel.app/",
    screenshot: "/projects/ledgerguard/cover.webp",
    accent: "#398bff",
  },
];

export const records: AchievementRecord[] = [
  {
    date: "2026",
    name: "PromptWars 2026 — Winner",
    note: "Campus-Level Competition at Rungta International Skills University. Won through generative AI, prompt engineering, and rapid full-stack development.",
  },
  {
    date: "2025",
    name: "PromptWars 2025 — Winner",
    note: "Campus-Level Competition at Rungta International Skills University. Secured victory through AI-assisted software development.",
  },
  {
    date: "Winner",
    name: "Hack2Skill Competition — Winner",
    note: "Competition victory achieved through competitive technical problem-solving and practical project engineering.",
  },
  {
    date: "1st Place",
    name: "Tata Steel Science Project Competition",
    note: "Awarded First Place. Also Finalist at Bharat Budget Quest 2026, Runner-Up at MVP Builders, and 5th Place at Tech Sprint Hackathon.",
  },
  {
    date: "2025–29",
    name: "B.Tech in Computer Science Engineering (AI & ML)",
    note: "Rungta International Skills University. Secondary: Class XII — 80% · Class X — 93%.",
  },
  {
    date: "Certs",
    name: "Verified Credentials & Challenge Certificates",
    note: "IBM OOP in Java · DeepLearning.AI ML Calculus · Microsoft Python · Amazon DSA · TCS iON Career Edge · Coursera C & Web Dev · Google Study Jam · 4 PromptWars Challenge Certificates.",
    links: [
      {
        label: "IBM Java ↗",
        url: "https://coursera.org/verify/7SLCUWMK1HHT",
      },
      {
        label: "DeepLearning.AI ↗",
        url: "https://coursera.org/verify/WMX2EWDZL4U3",
      },
      {
        label: "Microsoft Python ↗",
        url: "https://coursera.org/verify/UKMNOIIJNYHT",
      },
      {
        label: "Amazon DSA ↗",
        url: "https://coursera.org/verify/IR0FR9IYUSY4",
      },
    ],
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
