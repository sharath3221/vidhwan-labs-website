# Project Execution Plan — Vidhwan Labs Website

## 🎯 Strategic Objective
Design, develop, test, and deploy a production-grade, competitive web platform for **Vidhwan Labs** (an innovation brand of Vidhwan Techno Solution), strictly adhering to the 20 workspace rules, the Universal Master Prompt, and the 7-stage execution workflow.

---

## 🗺️ Information Architecture & Sitemap

```
/
├── / (Home)
│   ├── Hero ("Think Beyond. Build What Matters.")
│   ├── Editorial Introduction ("Technology Should Create Possibilities, Not Complexity")
│   ├── 5 Innovation Focus Areas
│   ├── Featured Multi-Purpose AI Coaching Platform (Audience A, B, C with accurate status)
│   ├── Innovation Philosophy (Identify → Understand → Experiment → Build → Improve)
│   ├── Learning & Development Preview (Learn → Apply → Build → Present)
│   ├── HR Consulting Preview (People First. Processes Smarter. Organisations Stronger.)
│   ├── Company Heritage (Vidhwan Techno Solution, Est. 2022 by women entrepreneurs)
│   └── Final Interactive CTA ("Have an Idea Worth Exploring?")
├── /about (About Us)
│   ├── Vision & Mission
│   ├── Core Values (Innovation, Integrity, Learning, Empowerment, Impact)
│   ├── Brand Relationship & Endorsement Hierarchy
│   └── Journey & Milestones (2022 to present)
├── /ai-solutions (AI Solutions / Vidhwan Labs)
│   ├── Deep Dive: 5 Innovation Focus Areas
│   ├── Multi-Purpose AI Coaching Platform Showcase (Dashboard, Journeys, Pilots)
│   ├── Accurate Development Badges & Status Breakdown
│   └── Collaboration & Pilot Enquiry CTA
├── /learning-development (Learning & Development)
│   ├── Technical Training Curricula (GenAI, ML, Python, Prompt Eng, Analytics)
│   ├── Thinking & Innovation Frameworks (Design Thinking, Problem Solving)
│   ├── 4-Stage Methodology (Learn → Apply → Build → Present)
│   └── Program Formats (Workshops, Bootcamps, Hackathons, Mentoring)
├── /hr-consulting (HR Consulting)
│   ├── 7 Service Pillars (Process, HRMS, Talent, Lifecycle, Payroll, Policies, Engagement)
│   ├── 4-Step Approach (Understand → Analyse → Recommend → Enable)
│   └── Target Organizations & Value Propositions
├── /insights (Insights)
│   ├── Dynamic Search & Filter by Category (5 Categories)
│   ├── Featured Innovation Perspective
│   ├── Article Detail Dynamic Routing (`/insights/[slug]`)
│   └── Extensible Content Schema & Social Sharing
├── /contact (Contact Us)
│   ├── Functional Enquiry Form (Full Name, Email, Phone, Org, Type, Message)
│   ├── Client & Server Validation (Zod) + Honeypot Spam Protection
│   ├── Verified Contact Channels & FAQ
│   └── Submission Feedback (Loading, Error, Success States)
└── /api/enquiry (Route Handler)
    ├── Input validation, sanitization, rate limiting, and honeypot check
    └── JSON response with success/error handling
```

---

## 🚦 Execution Stages

### Stage 1: Understand (Complete)
- [x] Ingest all requirements from Universal Master Prompt and workspace rules.
- [x] Establish strict non-fabrication protocols (no fake founders, testimonials, statistics, or placeholder imagery).
- [x] Define missing asset register (official symbol logo flagged as dependency).

### Stage 2: Plan (Current Phase)
- [x] Brand & Content Architecture in [docs/BRAND_CONTENT.md](file:///Users/sharath/Projects/vidhwan-labs-website/docs/BRAND_CONTENT.md)
- [x] Technical Architecture in [docs/TECHNICAL_ARCHITECTURE.md](file:///Users/sharath/Projects/vidhwan-labs-website/docs/TECHNICAL_ARCHITECTURE.md)
- [x] Sitemap, User Journeys, and Component Hierarchy
- [ ] Seek user approval for Phase 1 Scaffolding and Phase 2 Implementation.

### Stage 3: Design & Token System
- [ ] Tailwind theme configuration with custom tokens (`bg-primary`, `accent-cyan`, `accent-blue`, `text-primary`, etc.)
- [ ] Typography integration (`Plus Jakarta Sans` / `Inter`)
- [ ] Bespoke SVG graphics, abstract intelligence topology art, and interactive product mockups.

### Stage 4: Develop (Component-Driven Implementation)
- [ ] Shared Layout Components (Header, Responsive Nav, Mobile Drawer, Footer, Reduced-Motion Provider)
- [ ] Build all 7 pages with rich, accessible content and micro-interactions
- [ ] Server-side Route Handler `/api/enquiry` with validation and spam defense
- [ ] Dynamic Insights routing with search and category filtering

### Stage 5: Test & QA
- [ ] TypeScript strict check & ESLint verification
- [ ] Cross-browser validation (Chrome, Safari, Edge, Opera)
- [ ] Responsive testing across 360px, 375px, 390px, 768px, 1280px, 1440px
- [ ] Accessibility (WCAG 2.1 AA keyboard navigation, ARIA, focus rings)
- [ ] Performance audit (Core Web Vitals, Lighthouse metrics)

### Stage 6: Deploy
- [ ] Production build (`npm run build`)
- [ ] Public deployment verification (Vercel)
- [ ] Live URL inspection across all pages and forms

### Stage 7: Report & Documentation
- [ ] Comprehensive Competition Report in [docs/COMPETITION_REPORT.md](file:///Users/sharath/Projects/vidhwan-labs-website/docs/COMPETITION_REPORT.md)
- [ ] Individual contributions, technical justification, and competitive differentiation
- [ ] Final update to `PROGRESS.md` and `AI_HANDOVER.md`
