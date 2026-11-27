# Technical Architecture

## Architecture Overview
The Vidhwan Labs website is engineered for speed, SEO, responsiveness, and clean component-driven architecture.

---

## Recommended Stack
- **Framework:** Next.js (App Router) / React / Astro / Vite
- **Styling:** Tailwind CSS / Modern CSS Modules
- **Icons:** Lucide Icons / Heroicons
- **Typography & Assets:** Local/Optimized Web Fonts (`public/fonts`), SVG icons (`public/icons`), WebP/AVIF images (`public/images`)
- **Hosting / Deployment:** Vercel / Cloudflare Pages / Firebase App Hosting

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
