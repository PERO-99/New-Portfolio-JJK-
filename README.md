<div align="center">

# 六眼 · THE SIX EYES

### **Manjeet Kumar — AI & Full-Stack Developer Portfolio**

A dark, cinematic *Jujutsu Kaisen*-themed developer portfolio built with **Next.js 16 (App Router)**, **React 19**, **strict TypeScript**, **Tailwind CSS v4**, **GSAP ScrollTrigger**, **Lenis**, and **Motion**.

[![Next.js](https://img.shields.io/badge/Next.js-16.5-050508?style=for-the-badge&logo=nextdotjs&logoColor=80DFFF)](https://nextjs.org/)
[![React](https://img.shields.io/badge/React-19.3-050508?style=for-the-badge&logo=react&logoColor=80DFFF)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.9-050508?style=for-the-badge&logo=typescript&logoColor=80DFFF)](https://www.typescriptlang.org/)
[![GSAP](https://img.shields.io/badge/GSAP-ScrollTrigger-050508?style=for-the-badge&logo=greensock&logoColor=8054F4)](https://gsap.com/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-v4-050508?style=for-the-badge&logo=tailwindcss&logoColor=80DFFF)](https://tailwindcss.com/)

[Live Domain (`manjeet.live`)](https://manjeet.live) · [GitHub](https://github.com/PERO-99) · [LinkedIn](https://linkedin.com/in/manjeet-kumar-146a67393)

</div>

---

## Overview

**The Six Eyes** is an interactive, scroll-driven portfolio combining editorial typography (**Anton** + **Manrope Variable** + monospaced technical metadata) with atmospheric anime environments, CSS 3D perspective, and synchronized GSAP choreography.

### Visual & Interactive Chapters

| Chapter | Section | Experience |
| :--- | :--- | :--- |
| `01` | **Awakening** (`.intro`) | Skippable Six Eyes (`六眼`) reveal dialog once per tab session with violet/cyan cursed-energy atmosphere |
| `02` | **Limitless** (`#home`) | Sticky Unlimited Void / Hollow Purple hero with crossing scrubbed ribbons and layered cosmic rings |
| `03` | **Origin** (`#origin`) | Moonlit Tokyo Jujutsu High night environment with drifting mist, nocturnal petals, and biography |
| `04` | **Cursed Techniques** (`#skills`) | Interactive skill selector (*Six Eyes*, *Red*, *Blue*, *Infinity*) paired with an animated SVG crow guide |
| `05` | **Shibuya Corridor** (`.passage`) | 9-bay CSS 3D perspective corridor transitioning from dark blue → violet → crimson → Malevolent Shrine |
| `06` | **Domain Expansions** (`#work`) | Alternating 2-column project showcase with per-domain accent framing and live demo/source links |
| `07` | **Battles & Records** (`#records`) | Education, hackathon finalist milestones, and awards styled as sorcerer mission records |
| `08` | **Allies** (`#allies`) | Tokyo night skyline composition featuring Devfolio, Hack2Skill, Kaggle, and MLH |
| `09` | **Unlimited Void Finale** (`#contact`) | Hollow Purple domain expansion rings, rising embers, and contact links (`Back to top ↑`) |

---

## Featured Projects (13 Curated)

### Flagship Systems (`01–04` · Mapped to the 3D Corridor)
| # | Project | Category | Stack | Links |
| :-: | :--- | :--- | :--- | :--- |
| `01` | **SETU** | Agentic AI · Disaster Intelligence · CV | Next.js · FastAPI · Gemini · YOLOv8 · CesiumJS | [GitHub](https://github.com/PERO-99/SETU-AI-based-Disaster-Management-and-Rapidness-System) |
| `02` | **ARACHNE 2.0** | Autonomous AI · Adaptive Web Intelligence | Python · Playwright · SQLite WAL · SSE · AST | Local UI Verified |
| `03` | **Rungta University Event Hub** | Full-Stack · Auth · SQLite | Node.js · SQLite · Scrypt · HttpOnly | [Live Demo](https://aws-student-builder-community-site.vercel.app/) · [GitHub](https://github.com/PERO-99/AWS-student-builder-community-site-) |
| `04` | **SENTINEL** | AI Engineering · Sports IP Protection | React · Express · Gemini Vision · Recharts | [Live Demo](https://ps-1-google-solution-challenge-code-liart.vercel.app/) · [GitHub](https://github.com/PERO-99/PS-1-Google-Solution-Challenge-CODE4Real) |

### Advanced AI Systems & Additional Applications (`05–13`)
- **05 · LedgerGuard** — Autonomous Pipeline Triage Agent ([Demo](https://pipeline-medic-five.vercel.app/) · [GitHub](https://github.com/PERO-99/Pipeline-medic-))
- **06 · SYNAPSE** — Stadium Intelligence Mesh ([GitHub](https://github.com/PERO-99/Project-SYNAPSE))
- **07 · Planet Wars** — Multi-Agent PPO Battle System ([GitHub](https://github.com/PERO-99/Space-Wars-an-AI-agent-game))
- **08 · VERITAS X** — AI Trust & Threat Detection Platform ([GitHub](https://github.com/PERO-99/Devfolio-project))
- **09 · Dost AI** — Legal & Government Assistance Platform
- **10 · INFERNUS** — Rise of the Damned ([Play Live](https://infernus-the-dungeon-game.onrender.com/) · [GitHub](https://github.com/PERO-99/INFERNUS-The-Dungeon-Game))
- **11 · Project Tide** — 3D Student Productivity Platform ([GitHub](https://github.com/PERO-99/Project-Tide-for-Students))
- **12 · SHAMBHALA** — Autonomous Productivity Engine ([Demo](https://shambhala-codingninja-project.vercel.app/) · [GitHub](https://github.com/PERO-99/SHAMBHALA-codingninja-project))
- **13 · VAYU** — Carbon Footprint Awareness Platform ([Demo](https://project-vayu-zeta.vercel.app/) · [GitHub](https://github.com/PERO-99/Project-VAYU))

See [`CONTENT_AUDIT.md`](./CONTENT_AUDIT.md), [`PROJECT_VERIFICATION.md`](./PROJECT_VERIFICATION.md), [`CHANGELOG.md`](./CHANGELOG.md), and the ATS resume in [`public/resume/Manjeet_Kumar_Resume_Updated.pdf`](./public/resume/Manjeet_Kumar_Resume_Updated.pdf) / [`resume/Manjeet_Kumar_Resume_Updated.docx`](./resume/Manjeet_Kumar_Resume_Updated.docx).

---

## Project Structure

```text
├── app/
│   ├── Crow.tsx          # Animated inline SVG crow guide with speech bubble
│   ├── data.ts           # Portfolio projects, career records, links, and skills
│   ├── globals.css       # Design tokens, JJK theme layers, 3D corridor & responsive rules
│   ├── icon.svg          # App icon
│   ├── interactive.tsx   # Awakening intro, GSAP ScrollTrigger timelines, Lenis, Skills UI
│   ├── layout.tsx        # Fonts, metadata/OpenGraph, hero background preloads
│   ├── page.tsx          # Semantic sections & Person JSON-LD structured data
│   ├── robots.ts         # Robots metadata route
│   ├── scenes.tsx        # Opening hero stage, petals, and 9-bay 3D corridor
│   └── sitemap.ts        # Sitemap metadata route
├── public/
│   ├── backgrounds/      # Desktop (2560×1440) & mobile (1080×1920) Unlimited Void WebPs
│   ├── environments/     # Jujutsu High night, Tokyo skyline, and Malevolent Shrine WebPs
│   ├── textures/         # Dark washi paper, Shibuya wall/floor, and shrine wall WebPs
│   ├── effects/          # Cursed energy overlays, atmospheric fog, film grain, SVG rings/seals
│   └── *.webp / *.jpg    # Character renders and project cover captures
├── test.mjs              # Playwright multi-viewport verification script (320px–1920px)
├── ASSET_MANIFEST.md     # Asset inventory and source notes
├── DESIGN_SYSTEM.md      # Typography & color direction
├── SCENE_STORYBOARD.md   # Scroll choreography breakdown
└── QA.md                 # Validation notes
```

---

## Getting Started

### Prerequisites

- **Node.js 24+** and **npm**

### Local Development

```bash
npm ci
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). The Awakening intro plays once per tab session; open a fresh tab without a hash anchor to replay it.

---

## Quality & Testing

```bash
npm run lint
npm run typecheck
npm run build
npm start -- -H 127.0.0.1 -p 3001
```

In a separate terminal, run the Playwright verification suite (install Chromium once on Windows/macOS first):

```bash
npx playwright install chromium
npm test
```

`npm test` validates `320px`, `375px`, `390px`, `768px`, `1024px`, `1440px`, and `1920px` viewports for zero horizontal overflow, valid hash links, intro dismissal, skill switching, 3D corridor scrolling, browser history navigation, and console/HTTP errors.

---

## Deployment

- Import the repository into **Vercel** using the **Next.js** preset and **Node 24**.
- No environment secrets are required.
- Canonical URLs and sitemap target `https://manjeet.live`.

---

## Assets & License

- Code is licensed under the repository [`LICENSE`](./LICENSE) (`ISC` in `package.json`).
- See [`ASSET_MANIFEST.md`](./ASSET_MANIFEST.md) for character render credits and project media attribution; confirm third-party artwork rights before public commercial deployment.
