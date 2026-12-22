# System Architecture — Md Sahadat Hossain 3D Portfolio

## 1. Technology Stack
* React 18 + Vite 6 + Tailwind CSS 3 + TypeScript 5.7
* Three.js (`three`)
* Optional Express + TypeScript backend (`server/`) with MongoDB + JWT + Nodemailer
* Static deployment on GitHub Pages (`gh-pages` branch via `npm run deploy`), with optional Vercel compatibility (`vercel.json` + conditional Vite `base`)

---

## 2. Core Architecture
* Single-page interactive portfolio (`src/pages/HomePage.tsx`) featuring Hero, About, Projects (Websites / Apps / Automations), Skills, Experience, Blog, and Contact/Footer.
* Lazy-loaded Admin Console (`src/components/admin/AdminDashboard.tsx`) secured strictly via backend `/api/auth/login` when `VITE_API_URL` is configured (no hardcoded credentials).
* Optimized WebP portrait assets in `public/` (~180 KB total).
* Honest contact dispatch (`src/components/EditorialFooter.tsx`): posts to `/api/contact` only when backend API is configured, otherwise opens WhatsApp & Gmail directly.
* Custom confirmation dialog (`src/components/ConfirmActionModal.tsx`) replacing native `alert()` and `window.confirm()`.

---

## 3. Repository Structure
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
|   |-- vite-env.d.ts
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
