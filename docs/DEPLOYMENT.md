# Deployment & Supabase Setup Guide — Vidhwan Techno Solution

## 1. Prerequisites
- A Supabase project (Free or Pro tier) at [supabase.com](https://supabase.com).
- A Vercel hosting account (or equivalent serverless platform).
- Optional: Resend API key for email notifications.
- Optional: Gemini API key for AI assistant LLM generation.

---

## 2. Supabase Database Setup

### Step 2.1: Run Schema Migration
1. Open your Supabase Dashboard → **SQL Editor**.
2. Copy the entire contents of [supabase/migrations/20261130000000_initial_schema.sql](file:///Users/sharath/Projects/vidhwan-labs-website/supabase/migrations/20261130000000_initial_schema.sql).
3. Paste and click **Run**.
4. Confirm that all 11 tables (`admin_profiles`, `enquiries`, `services`, `products`, `insights`, `chatbot_knowledge`, etc.) are created with RLS enabled.

### Step 2.2: Seed Approved Company Data
1. In the Supabase **SQL Editor**, open a new query.
2. Copy the entire contents of [supabase/seed.sql](file:///Users/sharath/Projects/vidhwan-labs-website/supabase/seed.sql).
3. Paste and click **Run**.
4. This populates all core services, the Multi-Purpose AI Coaching Platform prototype, and the authoritative chatbot knowledge base.

---

## 3. Environment Variable Configuration

Configure the following environment variables in your hosting Project Settings (under **Environment Variables**) or in local `.env`:

```ini
# Supabase Server Configuration (@supabase/server)
SUPABASE_URL=https://your-project.supabase.co
SUPABASE_PUBLISHABLE_KEY=sb_publishable_...
SUPABASE_SECRET_KEY=sb_secret_...
SUPABASE_JWKS_URL=https://your-project.supabase.co/auth/v1/.well-known/jwks.json

# Next.js Public Variables (Browser Client)
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=sb_publishable_...

# AI Provider (Optional)
AI_PROVIDER_API_KEY=AIzaSy...
AI_MODEL_NAME=gemini-2.5-flash

# Transactional Email (Optional)
RESEND_API_KEY=re_...
COMPANY_NOTIFICATION_EMAIL=advisory@vidhwantechno.com

# Site URL
NEXT_PUBLIC_SITE_URL=https://vidhwanlabs.com
```

---

## 4. Verification Checklist
- [x] Run `npm run build` locally to verify TypeScript and static generation.
- [x] Run `node --experimental-strip-types tests/api/enquiry.test.ts` to test form validation.
- [x] Run `node --experimental-strip-types tests/chatbot/chatbot.test.ts` to test chatbot knowledge RAG.
- [x] Run `node --experimental-strip-types tests/database/schema.test.ts` to verify SQL migration syntax.
