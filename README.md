# Md. Sahadat Hossain — Full-Stack 3D Portfolio

Full-stack personal portfolio built with React, Vite, Tailwind CSS, and Three.js on the frontend, paired with a TypeScript Express backend (`server/`) and Vercel deployment config (`vercel.json`).

---

## Documentation Index

| Document | Responsibility |
| :--- | :--- |
| [User Guide](./docs/USER_GUIDE.md) | End-user walkthrough, features, and step-by-step usage instructions |
| [Architecture Specification](./docs/ARCHITECTURE.md) | Tech stack, module breakdown, and system flow |
| [Deployment Guide](./docs/DEPLOYMENT_GUIDE.md) | Environment setup, local development, and production deployment |
| [AI Developer Guide](./docs/AI_DEVELOPER_GUIDE.md) | Stakeholder conventions, coding standards, and verification steps |

---

## Key Highlights

1. Interactive Three.js 3D visual elements integrated with React.
2. Dedicated Express backend in `server/` for dynamic portfolio data and contact handling.
3. Multi-page client routing (`src/pages/`) and context state (`src/context/`).

---

## Repository Directory Tree

```text
my-portfolio/
|-- README.md
|-- docs/
|   |-- USER_GUIDE.md
|   |-- ARCHITECTURE.md
|   |-- DEPLOYMENT_GUIDE.md
|   |-- AI_DEVELOPER_GUIDE.md
|-- MY PHOTOS/
|   |-- My Photo.png
|-- public/
|   |-- ai_portal_stage_backdrop.png
|   |-- ai_portal_upscaled.png
|   |-- ai-power-stack-ref.png
|   |-- cyber-processor-full.jpg
|   |-- fishbowl-cutout.png
|   |-- fishbowl-stage.jpg
|   |-- github-3d-glass-badge.png
|   |-- github-3d-glass-cutout.png
|   |-- github-3d-glass-tight.png
|   |-- github-3d-glass.png
|   |-- hero-studio-bg.jpg
|   |-- myphoto-clean.png
|   |-- myphoto-nobg.png
|   |-- myphoto.jpg
|   |-- myphoto.png
|   |-- myvideo1.mp4
|   |-- myvideo2.mp4
|   |-- portal_center_left.png
|   |-- portal_cluster_crop.png
|   |-- sahadat-avatar.jpg
|   |-- sahadat-new-original.jpg
|   |-- sahadat-portrait-cutout.png
|   |-- sahadat-portrait-full.png
|   |-- sahadat-profile.jpg
|-- scripts/
|   |-- deploy.js
|-- server/
|   |-- src/
|   |   |-- config/
|   |   |-- controllers/
|   |   |-- middlewares/
|   |   |-- models/
|   |   |-- routes/
|   |   |-- utils/
|   |   |-- server.ts
|   |-- .env.example
|   |-- package-lock.json
|   |-- package.json
|   |-- tsconfig.json
|-- src/
|   |-- components/
|   |   |-- admin/
|   |   |-- AboutSection.tsx
|   |   |-- AgencyHero.tsx
|   |   |-- AgencyNavbar.tsx
|   |   |-- AIAutomationNexusShowcase.tsx
|   |   |-- AIAutomationPortalShowcase.tsx
|   |   |-- AnimatedMetricCard.tsx
|   |   |-- BlogSection.tsx
|   |   |-- CurvedCylinderShowcase.tsx
|   |   |-- CyberTechPill.tsx
|   |   |-- EditorialFooter.tsx
|   |   |-- ExperienceSection.tsx
|   |   |-- FanningCardsShowcase.tsx
|   |   |-- FishbowlAutomationsShowcase.tsx
|   |   |-- GemActionButton.tsx
|   |   |-- LaserBadge.tsx
|   |   |-- MouseSpotlight.tsx
|   |   |-- N8nAutomationBackground.tsx
|   |   |-- ScrollReveal.tsx
|   |   |-- SelectedProjects.tsx
|   |   |-- SkillsSection.tsx
|   |   |-- SpiderCursorCanvas.tsx
|   |   |-- StackedCapsuleAutomationsShowcase.tsx
|   |   |-- ThemeToggle3D.tsx
|   |   |-- VerticalCurvedCardsShowcase.tsx
|   |-- context/
|   |   |-- PortfolioContext.tsx
|   |-- data/
|   |   |-- portfolioData.ts
|   |-- pages/
|   |   |-- AboutPage.tsx
|   |   |-- BlogPage.tsx
|   |   |-- ContactPage.tsx
|   |   |-- ExperiencePage.tsx
|   |   |-- HomePage.tsx
|   |   |-- ProjectsPage.tsx
|   |   |-- SkillsPage.tsx
|   |-- utils/
|   |   |-- assetUrl.ts
|   |-- App.tsx
|   |-- index.css
|   |-- main.tsx
|-- .gitignore
|-- index.html
|-- package-lock.json
|-- package.json
|-- postcss.config.js
|-- tailwind.config.js
|-- tsconfig.json
|-- vercel.json
|-- vite.config.js
```

---

## Quick Start

```bash
npm install
npm run dev
# In another terminal for backend:
npm run server
```
