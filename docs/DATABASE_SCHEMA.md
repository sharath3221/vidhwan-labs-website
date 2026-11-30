# Database Schema Architecture — Vidhwan Techno Solution & Vidhwan Labs
## Supabase PostgreSQL Normalized Data Model

---

## 1. Schema Overview & Entity-Relationship Architecture

The backend database is designed as a normalized PostgreSQL schema hosted on **Supabase**, secured by **PostgreSQL Row Level Security (RLS)** on every table, with strict server-side authorization and cryptographic separation between public visitors and administrators.

```mermaid
erDiagram
    auth_users ||--o| admin_profiles : "1:1 profile"
    admin_profiles ||--o{ admin_audit_logs : "executes"
    admin_profiles ||--o{ enquiries : "assigned to"
    
    website_pages ||--o{ media_assets : "references"
    services ||--o{ media_assets : "references"
    products ||--o{ media_assets : "references"
    insights ||--o{ media_assets : "references"
    
    chatbot_conversations ||--o{ chatbot_messages : "contains"
    chatbot_conversations ||--o| enquiries : "generates lead"
    chatbot_knowledge }o--|| services : "correlates"
```

---

## 2. Table Specifications & Constraints

### Group A: Administration & Identity

#### `admin_profiles`
Stores verified administrator identity linked directly to `auth.users`.
```sql
CREATE TABLE public.admin_profiles (
    id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
    full_name TEXT NOT NULL,
    email TEXT NOT NULL UNIQUE,
    role TEXT NOT NULL CHECK (role IN ('super_admin', 'admin', 'editor')),
    is_active BOOLEAN NOT NULL DEFAULT true,
    created_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc'::text, now()),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc'::text, now())
);
```

#### `admin_audit_logs`
Immutable audit trail tracking administrative actions.
```sql
CREATE TABLE public.admin_audit_logs (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    admin_id UUID NOT NULL REFERENCES public.admin_profiles(id) ON DELETE CASCADE,
    action TEXT NOT NULL,
    target_table TEXT NOT NULL,
    target_id UUID,
    payload JSONB,
    ip_address TEXT,
    created_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc'::text, now())
);
```

---

### Group B: Website Content Management

#### `website_pages`
Stores structured CMS page content, metadata, and OpenGraph tags.
```sql
CREATE TABLE public.website_pages (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    title TEXT NOT NULL,
    slug TEXT NOT NULL UNIQUE,
    page_type TEXT NOT NULL DEFAULT 'standard',
    content JSONB NOT NULL DEFAULT '{}'::jsonb,
    meta_title TEXT,
    meta_description TEXT,
    og_image TEXT,
    status TEXT NOT NULL DEFAULT 'draft' CHECK (status IN ('draft', 'published', 'archived')),
    published_at TIMESTAMPTZ,
    created_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc'::text, now()),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc'::text, now())
);
```

#### `services`
Catalog of offerings across the three core pillars (AI Innovation, L&D, HR Consulting).
```sql
CREATE TABLE public.services (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    title TEXT NOT NULL,
    slug TEXT NOT NULL UNIQUE,
    category TEXT NOT NULL CHECK (category IN ('AI & Technology', 'Learning & Development', 'HR Consulting')),
    short_description TEXT NOT NULL,
    full_description TEXT NOT NULL,
    features JSONB NOT NULL DEFAULT '[]'::jsonb,
    image_url TEXT,
    status TEXT NOT NULL DEFAULT 'draft' CHECK (status IN ('draft', 'published', 'archived')),
    display_order INT NOT NULL DEFAULT 0,
    created_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc'::text, now()),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc'::text, now())
);
```

#### `products`
Vidhwan Labs innovation products (Multi-Purpose AI Coaching Platform, etc.).
```sql
CREATE TABLE public.products (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    product_name TEXT NOT NULL,
    slug TEXT NOT NULL UNIQUE,
    tagline TEXT NOT NULL,
    description TEXT NOT NULL,
    problem_addressed TEXT NOT NULL,
    target_audience TEXT NOT NULL,
    features JSONB NOT NULL DEFAULT '[]'::jsonb,
    screenshots JSONB NOT NULL DEFAULT '[]'::jsonb,
    demo_url TEXT,
    product_status TEXT NOT NULL DEFAULT 'in_development' CHECK (product_status IN ('in_development', 'beta', 'available')),
    is_featured BOOLEAN NOT NULL DEFAULT false,
    created_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc'::text, now()),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc'::text, now())
);
```

#### `insights`
Articles, research papers, and perspectives across the five knowledge domains.
```sql
CREATE TABLE public.insights (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    title TEXT NOT NULL,
    slug TEXT NOT NULL UNIQUE,
    summary TEXT NOT NULL,
    content TEXT NOT NULL,
    category TEXT NOT NULL CHECK (category IN ('AI & Technology', 'Student Development', 'Problem Solving & Innovation', 'HR & Workplace', 'Projects & Events')),
    author TEXT NOT NULL,
    thumbnail_url TEXT,
    tags TEXT[] DEFAULT '{}',
    meta_title TEXT,
    meta_description TEXT,
    status TEXT NOT NULL DEFAULT 'draft' CHECK (status IN ('draft', 'published', 'archived')),
    published_at TIMESTAMPTZ,
    created_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc'::text, now()),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc'::text, now())
);
```

#### `media_assets`
Metadata for digital assets stored in Supabase Storage.
```sql
CREATE TABLE public.media_assets (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    file_name TEXT NOT NULL,
    storage_path TEXT NOT NULL UNIQUE,
    public_url TEXT,
    file_type TEXT NOT NULL,
    file_size BIGINT NOT NULL,
    alt_text TEXT,
    uploaded_by UUID REFERENCES public.admin_profiles(id) ON DELETE SET NULL,
    created_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc'::text, now())
);
```

---

### Group C: Enquiries & Lead Management

#### `enquiries`
Secure contact form submissions and chatbot lead conversions.
```sql
CREATE TABLE public.enquiries (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    full_name TEXT NOT NULL,
    email TEXT NOT NULL,
    phone TEXT,
    organisation TEXT,
    enquiry_type TEXT NOT NULL CHECK (enquiry_type IN ('AI Solutions', 'Student Training', 'HR Consulting', 'Partnership', 'Other')),
    message TEXT NOT NULL,
    status TEXT NOT NULL DEFAULT 'new' CHECK (status IN ('new', 'contacted', 'in_progress', 'resolved', 'spam')),
    assigned_to UUID REFERENCES public.admin_profiles(id) ON DELETE SET NULL,
    internal_notes TEXT,
    source TEXT NOT NULL DEFAULT 'contact_form' CHECK (source IN ('contact_form', 'chatbot', 'direct')),
    created_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc'::text, now()),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc'::text, now())
);
```

---

### Group D: Vidhwan AI Chatbot System

#### `chatbot_knowledge`
Authoritative knowledge base for RAG (retrieval-augmented generation).
```sql
CREATE TABLE public.chatbot_knowledge (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    title TEXT NOT NULL,
    content TEXT NOT NULL,
    category TEXT NOT NULL CHECK (category IN (
        'Company Information', 'About Us', 'Vision and Mission',
        'AI Solutions', 'Vidhwan Labs', 'Learning & Development',
        'Technical Training', 'Thinking and Innovation Programmes',
        'HR Consulting', 'Products', 'Frequently Asked Questions',
        'Contact Information', 'Policies'
    )),
    source_type TEXT NOT NULL DEFAULT 'blueprint',
    source_reference TEXT,
    keywords TEXT[] DEFAULT '{}',
    is_active BOOLEAN NOT NULL DEFAULT true,
    created_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc'::text, now()),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc'::text, now())
);

-- Full-Text Search index for immediate RAG retrieval
CREATE INDEX idx_chatbot_knowledge_fts ON public.chatbot_knowledge USING GIN (to_tsvector('english', title || ' ' || content));
```

#### `chatbot_conversations`
Anonymous and authenticated chat sessions with unguessable session tokens.
```sql
CREATE TABLE public.chatbot_conversations (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    visitor_id TEXT NOT NULL, -- Cryptographically random unguessable token
    user_id UUID REFERENCES auth.users(id) ON DELETE SET NULL,
    title TEXT,
    status TEXT NOT NULL DEFAULT 'active' CHECK (status IN ('active', 'closed', 'archived')),
    consent_to_contact BOOLEAN NOT NULL DEFAULT false,
    created_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc'::text, now()),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc'::text, now())
);

CREATE INDEX idx_chatbot_conversations_visitor ON public.chatbot_conversations(visitor_id);
```

#### `chatbot_messages`
Individual interaction turns between visitors and the assistant.
```sql
CREATE TABLE public.chatbot_messages (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    conversation_id UUID NOT NULL REFERENCES public.chatbot_conversations(id) ON DELETE CASCADE,
    role TEXT NOT NULL CHECK (role IN ('user', 'assistant', 'system')),
    message TEXT NOT NULL,
    sources JSONB DEFAULT '[]'::jsonb,
    model_name TEXT,
    token_usage JSONB,
    created_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc'::text, now())
);

CREATE INDEX idx_chatbot_messages_conv ON public.chatbot_messages(conversation_id, created_at);
```

---

## 3. Row Level Security (RLS) Policy Matrix

| Table | Public Access (Anonymous) | Admin / Editor Access |
|---|---|---|
| `admin_profiles` | **DENY ALL** | Read all; Super Admin write only |
| `admin_audit_logs` | **DENY ALL** | Read only (Super Admin / Admin) |
| `website_pages` | `SELECT` where `status = 'published'` | Full `CRUD` |
| `services` | `SELECT` where `status = 'published'` | Full `CRUD` |
| `products` | `SELECT` where `product_status != 'in_development'` (or published) | Full `CRUD` |
| `insights` | `SELECT` where `status = 'published'` | Full `CRUD` |
| `media_assets` | `SELECT` (Public assets) | Full `CRUD` |
| `enquiries` | `INSERT` only (no public read/update/delete) | Full `CRUD` |
| `chatbot_knowledge` | Internal query via RAG function / `SELECT` where `is_active = true` | Full `CRUD` |
| `chatbot_conversations` | `SELECT`/`INSERT` matching own `visitor_id` session token | Full `CRUD` |
| `chatbot_messages` | `SELECT`/`INSERT` matching own conversation's `visitor_id` | Full `CRUD` |
