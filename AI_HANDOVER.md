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
- **Current Phase:** Continuous Page Journey Transitions & Supabase Backend Fully Verified.
- **Production Build:** Run `npm run build` (`next build --webpack`). All 21 routes (including `/api/chat`, `/api/chat/lead`, `/api/enquiry`) compile statically in ~1.4 seconds with zero errors.
- **Continuous Page Journey:**
  - `src/components/navigation/PageJourneyTransition.tsx`: Seamlessly advances from page to page (Home → AI Solutions → L&D → HR Consulting → About → Insights → Contact → Home) via end-of-page downward scroll momentum or direct click.
  - Handled in `src/app/layout.tsx` with `prefers-reduced-motion` compliance.
  - Tested in `tests/navigation/journey.test.ts`.
- **Backend Architecture:**
  - `supabase/migrations/20261130000000_initial_schema.sql`: 11 normalized PostgreSQL tables with RLS on every table.
  - `supabase/seed.sql`: Approved seed data from the 15-page blueprint.
  - `src/lib/supabase/`: Browser client (`client.ts`), privileged server client (`server.ts`), and TypeScript types (`types.ts`).
  - `src/app/api/enquiry/route.ts`: Zod validation, honeypot protection, sliding-window rate limiting, and Supabase insertion.
  - `src/app/api/chat/route.ts`: Server-side RAG pipeline, anti-hallucination guardrails, and conversation persistence.
  - `src/app/api/chat/lead/route.ts`: Consent-driven lead capture directly into `public.enquiries`.
  - `src/components/chat/AiChatbotWidget.tsx`: Interactive floating chatbot assistant widget.
- **Documentation:**
  - `docs/DATABASE_SCHEMA.md`: ER diagram, table definitions, constraints, and RLS policies.
  - `docs/API_DOCUMENTATION.md`: Endpoint specifications, payloads, responses, and rate limits.
  - `docs/SECURITY.md`: Threat model, RLS matrix, honeypot spam defense, and security headers.
  - `docs/CHATBOT.md`: RAG architecture, system instructions, and lead generation.
  - `docs/DEPLOYMENT.md`: Supabase migration execution and environment variable setup.
  - `.env.example`: Template for all required credentials.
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
