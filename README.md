# Md Sahadat Hossain — 3D Interactive Portfolio

Interactive single-page portfolio built with React 18, Vite, Tailwind CSS, and Three.js, deployed as a static site on GitHub Pages (`https://stl-sahadat.github.io/my-portfolio/`), with an optional TypeScript Express backend in `server/` for environments where dynamic APIs and MongoDB are hosted.

---

## Documentation Index

| Document | Responsibility |
| :--- | :--- |
| [User Guide](./docs/USER_GUIDE.md) | End-user walkthrough, features, and step-by-step usage instructions |
| [Architecture Specification](./docs/ARCHITECTURE.md) | Tech stack, module breakdown, and system flow |
| [Deployment Guide](./docs/DEPLOYMENT_GUIDE.md) | Environment setup, local development, and production deployment |
| [AI Developer Guide](./docs/AI_DEVELOPER_GUIDE.md) | Conventions, coding standards, and verification steps |

---

## Key Highlights

1. Interactive Three.js 3D curved cylinder showcase and responsive section layout.
2. Optimized WebP portrait assets (`public/` ~180 KB total) and trimmed Google Fonts.
3. Lazy-loaded Admin Console (`Ctrl+Shift+A`) backed strictly by environment-configured backend auth (no client-side hardcoded passwords).
4. Honest contact dispatch: uses `VITE_API_URL` backend when configured, otherwise opens WhatsApp & Gmail directly.
5. Conditional Vite base path (`/` on Vercel, `/my-portfolio/` on GitHub Pages).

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
|   |-- myphoto-clean.webp
|   |-- sahadat-avatar.jpg
|   |-- sahadat-portrait-full.webp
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
|   |   |-- admin/AdminDashboard.tsx
|   |   |-- AboutSection.tsx
|   |   |-- AgencyHero.tsx
|   |   |-- AgencyNavbar.tsx
|   |   |-- AnimatedMetricCard.tsx
|   |   |-- BlogSection.tsx
|   |   |-- ConfirmActionModal.tsx
|   |   |-- CurvedCylinderShowcase.tsx
|   |   |-- CyberTechPill.tsx
|   |   |-- EditorialFooter.tsx
|   |   |-- ExperienceSection.tsx
|   |   |-- FanningCardsShowcase.tsx
|   |   |-- GemActionButton.tsx
|   |   |-- LaserBadge.tsx
|   |   |-- MouseSpotlight.tsx
|   |   |-- ScrollReveal.tsx
|   |   |-- SelectedProjects.tsx
|   |   |-- SkillsSection.tsx
|   |   |-- SpiderCursorCanvas.tsx
|   |   |-- VerticalCurvedCardsShowcase.tsx
|   |-- context/PortfolioContext.tsx
|   |-- data/portfolioData.ts
|   |-- pages/HomePage.tsx
|   |-- utils/assetUrl.ts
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

# Deploy to GitHub Pages:
npm run deploy

# Optional backend API (requires server/.env with JWT_SECRET and ADMIN_PASSWORD):
npm run server
```
