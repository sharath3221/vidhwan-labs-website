-- =============================================================================
-- Migration: 20261130000000_initial_schema.sql
-- Project: Vidhwan Techno Solution & Vidhwan Labs
-- Description: Complete normalized PostgreSQL schema with RLS and Full-Text Search
-- =============================================================================

-- Enable required extensions
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";
CREATE EXTENSION IF NOT EXISTS "pgcrypto";

-- =============================================================================
-- 1. ADMIN PROFILES & ROLES
-- =============================================================================
CREATE TABLE public.admin_profiles (
    id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
    full_name TEXT NOT NULL,
    email TEXT NOT NULL UNIQUE,
    role TEXT NOT NULL DEFAULT 'editor' CHECK (role IN ('super_admin', 'admin', 'editor')),
    is_active BOOLEAN NOT NULL DEFAULT true,
    created_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc'::text, now()),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc'::text, now())
);

ALTER TABLE public.admin_profiles ENABLE ROW LEVEL SECURITY;

-- Helper function to check if current user is active admin
CREATE OR REPLACE FUNCTION public.is_admin()
RETURNS BOOLEAN AS $$
BEGIN
    RETURN EXISTS (
        SELECT 1 FROM public.admin_profiles
        WHERE id = auth.uid()
        AND is_active = true
        AND role IN ('super_admin', 'admin')
    );
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Helper function to check if current user is active super admin
CREATE OR REPLACE FUNCTION public.is_super_admin()
RETURNS BOOLEAN AS $$
BEGIN
    RETURN EXISTS (
        SELECT 1 FROM public.admin_profiles
        WHERE id = auth.uid()
        AND is_active = true
        AND role = 'super_admin'
    );
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Policies for admin_profiles
CREATE POLICY "Admins can view all admin profiles"
    ON public.admin_profiles FOR SELECT
    TO authenticated
    USING (public.is_admin());

CREATE POLICY "Super admins can manage admin profiles"
    ON public.admin_profiles FOR ALL
    TO authenticated
    USING (public.is_super_admin());

-- =============================================================================
-- 2. ADMIN AUDIT LOGS
-- =============================================================================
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

ALTER TABLE public.admin_audit_logs ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Admins can view audit logs"
    ON public.admin_audit_logs FOR SELECT
    TO authenticated
    USING (public.is_admin());

-- =============================================================================
-- 3. WEBSITE PAGES (CMS)
-- =============================================================================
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

ALTER TABLE public.website_pages ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Public can view published pages"
    ON public.website_pages FOR SELECT
    TO anon, authenticated
    USING (status = 'published');

CREATE POLICY "Admins have full access to website pages"
    ON public.website_pages FOR ALL
    TO authenticated
    USING (public.is_admin());

-- =============================================================================
-- 4. SERVICES
-- =============================================================================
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

ALTER TABLE public.services ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Public can view published services"
    ON public.services FOR SELECT
    TO anon, authenticated
    USING (status = 'published');

CREATE POLICY "Admins have full access to services"
    ON public.services FOR ALL
    TO authenticated
    USING (public.is_admin());

-- =============================================================================
-- 5. PRODUCTS (VIDHWAN LABS)
-- =============================================================================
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

ALTER TABLE public.products ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Public can view published products"
    ON public.products FOR SELECT
    TO anon, authenticated
    USING (true);

CREATE POLICY "Admins have full access to products"
    ON public.products FOR ALL
    TO authenticated
    USING (public.is_admin());

-- =============================================================================
-- 6. INSIGHTS
-- =============================================================================
CREATE TABLE public.insights (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    title TEXT NOT NULL,
    slug TEXT NOT NULL UNIQUE,
    summary TEXT NOT NULL,
    content TEXT NOT NULL,
    category TEXT NOT NULL CHECK (category IN (
        'AI & Technology',
        'Student Development',
        'Problem Solving & Innovation',
        'HR & Workplace',
        'Projects & Events'
    )),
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

ALTER TABLE public.insights ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Public can view published insights"
    ON public.insights FOR SELECT
    TO anon, authenticated
    USING (status = 'published');

CREATE POLICY "Admins have full access to insights"
    ON public.insights FOR ALL
    TO authenticated
    USING (public.is_admin());

-- =============================================================================
-- 7. MEDIA ASSETS
-- =============================================================================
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

ALTER TABLE public.media_assets ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Public can view media assets"
    ON public.media_assets FOR SELECT
    TO anon, authenticated
    USING (true);

CREATE POLICY "Admins have full access to media assets"
    ON public.media_assets FOR ALL
    TO authenticated
    USING (public.is_admin());

-- =============================================================================
-- 8. CONTACT & ENQUIRIES
-- =============================================================================
CREATE TABLE public.enquiries (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    full_name TEXT NOT NULL,
    email TEXT NOT NULL,
    phone TEXT,
    organisation TEXT,
    enquiry_type TEXT NOT NULL CHECK (enquiry_type IN (
        'AI Solutions',
        'Student Training',
        'HR Consulting',
        'Partnership',
        'Other'
    )),
    message TEXT NOT NULL,
    status TEXT NOT NULL DEFAULT 'new' CHECK (status IN ('new', 'contacted', 'in_progress', 'resolved', 'spam')),
    assigned_to UUID REFERENCES public.admin_profiles(id) ON DELETE SET NULL,
    internal_notes TEXT,
    source TEXT NOT NULL DEFAULT 'contact_form' CHECK (source IN ('contact_form', 'chatbot', 'direct')),
    created_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc'::text, now()),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc'::text, now())
);

ALTER TABLE public.enquiries ENABLE ROW LEVEL SECURITY;

-- Anonymous public visitors can INSERT enquiries (with server-side validation)
CREATE POLICY "Public can submit enquiries"
    ON public.enquiries FOR INSERT
    TO anon, authenticated
    WITH CHECK (true);

-- Only authenticated admins can read, update, or delete enquiries
CREATE POLICY "Admins can view and manage enquiries"
    ON public.enquiries FOR ALL
    TO authenticated
    USING (public.is_admin());

-- =============================================================================
-- 9. VIDHWAN AI CHATBOT KNOWLEDGE BASE
-- =============================================================================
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

ALTER TABLE public.chatbot_knowledge ENABLE ROW LEVEL SECURITY;

-- Public can query active knowledge entries
CREATE POLICY "Public can query active knowledge"
    ON public.chatbot_knowledge FOR SELECT
    TO anon, authenticated
    USING (is_active = true);

CREATE POLICY "Admins can manage chatbot knowledge"
    ON public.chatbot_knowledge FOR ALL
    TO authenticated
    USING (public.is_admin());

-- Full-Text Search GIN index & Keyword Array GIN index
CREATE INDEX idx_chatbot_knowledge_fts ON public.chatbot_knowledge USING GIN (to_tsvector('english', title || ' ' || content));
CREATE INDEX idx_chatbot_knowledge_keywords ON public.chatbot_knowledge USING GIN (keywords);

-- =============================================================================
-- 10. CHATBOT CONVERSATIONS & MESSAGES
-- =============================================================================
CREATE TABLE public.chatbot_conversations (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    visitor_id TEXT NOT NULL,
    user_id UUID REFERENCES auth.users(id) ON DELETE SET NULL,
    title TEXT,
    status TEXT NOT NULL DEFAULT 'active' CHECK (status IN ('active', 'closed', 'archived')),
    consent_to_contact BOOLEAN NOT NULL DEFAULT false,
    created_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc'::text, now()),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc'::text, now())
);

ALTER TABLE public.chatbot_conversations ENABLE ROW LEVEL SECURITY;

-- Anonymous sessions can read and create their own conversations via visitor_id
CREATE POLICY "Visitors can manage their own conversations"
    ON public.chatbot_conversations FOR ALL
    TO anon, authenticated
    USING (visitor_id = current_setting('request.headers', true)::json->>'x-visitor-id' OR public.is_admin())
    WITH CHECK (true);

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

ALTER TABLE public.chatbot_messages ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Visitors can view messages in their conversations"
    ON public.chatbot_messages FOR ALL
    TO anon, authenticated
    USING (
        EXISTS (
            SELECT 1 FROM public.chatbot_conversations c
            WHERE c.id = conversation_id
            AND (c.visitor_id = current_setting('request.headers', true)::json->>'x-visitor-id' OR public.is_admin())
        )
    )
    WITH CHECK (true);

-- Indexes for fast conversation lookup
CREATE INDEX idx_chatbot_conversations_vid ON public.chatbot_conversations(visitor_id);
CREATE INDEX idx_chatbot_messages_conv_id ON public.chatbot_messages(conversation_id, created_at);
