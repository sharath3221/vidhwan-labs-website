# Technical Architecture

## Architecture Overview
The Vidhwan Labs website is engineered for speed, SEO, responsiveness, and clean component-driven architecture.

---

## Core Technology Stack
- **Framework & Runtime:** Next.js (App Router) + React 19 / 18 + TypeScript
  - Robust page routing across the 7 primary pages
  - Reusable UI component architecture
  - Built-in Next.js metadata API for SEO and social sharing
  - Server-side functionality (Server Components & Route Handlers)
  - Strict type safety throughout
- **Styling & Design System:**
  - Tailwind CSS for responsive, mobile-first styling and theme token alignment
  - Pure CSS animations for simple decorative effects (avoiding unnecessary heavy libraries)
- **Interactive Animations:**
  - Motion for React (`motion` / `framer-motion`) for smooth page transitions, scroll-driven reveals, and interactive elements
  - Strict compliance with `prefers-reduced-motion`
- **Backend & Data Ingestion:**
  - Next.js Route Handlers (`/api/enquiry`) for enquiry submission
  - Server-side validation (e.g. Zod), spam protection (honeypot/rate-limiting)
  - Supabase / PostgreSQL only if persistent storage for enquiries is required
- **Assets & Media:**
  - Optimized local SVGs / icons (`public/icons`)
  - WebP/AVIF format images (`public/images`)
  - Optimized web typography (`public/fonts` or `next/font`)

---

## Directory Organization
- `public/`: Publicly accessible static assets.
- `src/`: Source code.
  - `components/`: Modular, reusable UI components.
  - `styles/`: Global stylesheets and theme configuration.
  - `lib/` / `utils/`: Helper functions, constants, and API clients.
  - `app/` or `pages/`: Routing and page views.
- `project-reference/`: Authoritative design blueprints and feature specifications.
- `docs/`: Living documentation for engineering, design, and operations.
