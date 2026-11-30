# Security & Privacy Documentation — Vidhwan Techno Solution

## 1. Security Architecture & Threat Model

The backend is engineered according to least-privilege principles, server-side data isolation, and cryptographic session protection.

---

## 2. Row Level Security (RLS) Implementation

Every table in Supabase PostgreSQL has Row Level Security explicitly enabled (`ALTER TABLE ... ENABLE ROW LEVEL SECURITY;`).

### 2.1 Public vs Administrator Permissions
1. **`enquiries`**:
   - Public visitors may **only `INSERT`**.
   - Public visitors have **no `SELECT`, `UPDATE`, or `DELETE`** permissions.
   - Internal notes (`internal_notes`) and assignment data (`assigned_to`) can never be queried by public users.
2. **`admin_profiles`**:
   - **`DENY ALL`** for public / anonymous users.
   - Accessible only by verified administrators checked against `auth.uid() = admin_profiles.id`.
3. **`chatbot_conversations` & `chatbot_messages`**:
   - Anonymous visitors access their own interaction history via an unguessable session token (`visitor_id`).
   - One visitor can never read or query another visitor's conversation turns.

---

## 3. Defense-in-Depth Mechanisms

### 3.1 Input Validation & Sanitization
- All client inputs are validated on the server using **Zod schemas**.
- Email addresses are strictly formatted; telephone numbers follow international E.164 and standard regex patterns.
- Message character limits prevent buffer overflow and database payload exhaustion.

### 3.2 Anti-Bot & Spam Honeypot Protection
- Hidden honeypot fields (`botField`) are excluded from visual rendering and accessibility tree.
- Submissions populating the honeypot are rejected with artificial delays to throttle automated scrapers.

### 3.3 Rate Limiting
- Public endpoints utilize in-memory sliding window rate limits (e.g., 5 requests per minute per IP for contact submissions).
- Prevents DDoS, brute-force attacks, and spam flooding.

### 3.4 Secret Management
- Zero private keys, API secrets, or Supabase service-role credentials in client bundles.
- Client uses only `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_ANON_KEY`.
- Administrative operations utilize server-side `SUPABASE_SERVICE_ROLE_KEY` inside isolated Next.js Route Handlers.

### 3.5 HTTP Security Headers
Configured in `next.config.mjs`:
- `Strict-Transport-Security`: Enforces HTTPS with preload.
- `X-Frame-Options: SAMEORIGIN`: Prevents clickjacking attacks.
- `X-Content-Type-Options: nosniff`: Prevents MIME-type sniffing.
- `Referrer-Policy: origin-when-cross-origin`: Minimizes referrer leakage.
- `Permissions-Policy`: Restricts camera, microphone, and geolocation APIs.
