# AI Handover & Agent Context Guide

This document provides context, conventions, and operational instructions for AI agents assisting with the **Vidhwan Labs Website** repository.

## 🧠 System Context & Mission
**Vidhwan Labs** is building high-impact AI coaching and intelligence solutions. This repository hosts the official website, marketing, interactive product showcases, and related interfaces.

## 📂 Key Directories & Files
- `project-reference/`: Contains official source specifications and blueprints. Refer to these documents when making architectural or design decisions.
- `docs/`: In-depth documentation covering architecture, brand content, project planning, testing, and team logs.
- `public/`: Static assets (images, icons, fonts).
- `src/`: Core application code, components, styles, and utilities.

## 🚀 Implementation & Build Status
- **Current Phase:** Stage 5 Complete (Application Built & QA Tested).
- **Production Build:** Run `npm run build` (`next build --webpack`). All 17 routes compile statically in ~2.3 seconds with zero errors.
- **Routing Structure:** All 7 primary pages (`/`, `/about`, `/ai-solutions`, `/learning-development`, `/hr-consulting`, `/insights`, `/contact`) plus dynamic routes (`/insights/[slug]`), `/api/enquiry`, `/_not-found`, `/sitemap.xml`, and `/robots.txt` are verified.
- **Backend API:** `/api/enquiry` contains Zod schema parsing, honeypot spam detection, and sliding-window rate limiting.
- **Documentation:**
  - `docs/COMPETITION_REPORT.md`: Comprehensive internship competition report covering all Section 22 criteria.
  - `docs/TEST_REPORT.md`: Audit matrix covering compilation, validation tests, browser and responsive viewports.
  - `docs/TEAM_CONTRIBUTIONS.md`: Authentic role assignments and contribution logs.
  - `docs/BRAND_CONTENT.md`: Color tokens, non-fabrication rules, brand endorsement hierarchy.
  - `docs/PROJECT_PLAN.md`: Roadmap, sitemap, and architecture.
  - `docs/TECHNICAL_ARCHITECTURE.md`: Stack justification, data flows, and security.
All AI agents must adhere strictly to the 20 workspace rules defined in [GEMINI.md](file:///Users/sharath/Projects/vidhwan-labs-website/GEMINI.md):
1. Read project reference PDFs and existing docs before deciding.
2. *Vidhwan Techno Solution Website Blueprint* is the primary source for website structure, branding, and content.
3. *AI Coaching Platform Developer Specification* is technical background only — do not turn internal specs into public claims.
4. Build exactly seven primary pages: Home, About Us, AI Solutions / Vidhwan Labs, Learning & Development, HR Consulting, Insights, Contact Us.
5. Never invent company facts, team members, contact details, testimonials, or stats.
6. Never use placeholder images, temporary logos, or fake personas.
7. Do not claim a product is live or launched without explicit approval.
8. No unrequested features or unauthorized section redesigns.
9. Inspect file contents and dependencies before editing.
10. Small, grouped changes; avoid unnecessary rewrites.
11. TypeScript, semantic HTML, reusable components, responsive layouts.
12. Smooth, purposeful, performant animations respecting `prefers-reduced-motion`.
13. No exposed secrets, API keys, or private environment variables.
14. Server-side validation, spam protection, and rate limiting for all forms.
15. Do not claim features work until verified through testing.
16. Run checks after each implementation phase; report failures honestly.
17. Update `PROGRESS.md` and `AI_HANDOVER.md` after each development session.
18. Keep public marketing website separate from internal AI coaching platform.
19. No destructive operations, deployments, or data deletion without explicit approval.
20. Present plans and wait for approval before major phases.
*Clarification policy: When a requirement is unclear, ask one focused question instead of guessing.*
