import {
  createAdminClient,
  createContextClient,
  resolveEnv,
  verifyAuth,
  verifyCredentials,
} from "@supabase/server/core";
import type { SupabaseEnv } from "@supabase/server";

const isUsableCredential = (value?: string): value is string => {
  if (!value) return false;
  const trimmed = value.trim();
  if (!trimmed) return false;
  // Reject UI-masked bullets or template placeholders
  if (
    trimmed.includes("•") ||
    trimmed.startsWith("your-") ||
    trimmed.startsWith("REPLACE_WITH_")
  ) {
    return false;
  }
  return true;
};

const resolveSupabaseConfig = (): Partial<SupabaseEnv> => {
  const url =
    process.env.SUPABASE_URL ||
    process.env.NEXT_PUBLIC_SUPABASE_URL ||
    process.env.SUPABASE_PROJECT_URL;

  const publishableKey =
    process.env.SUPABASE_PUBLISHABLE_KEY ||
    process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY ||
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

  const secretKey =
    process.env.SUPABASE_SECRET_KEY || process.env.SUPABASE_SERVICE_ROLE_KEY;

  const jwksUrl =
    process.env.SUPABASE_JWKS_URL ||
    (isUsableCredential(url) ? `${url.replace(/\/$/, "")}/auth/v1/.well-known/jwks.json` : undefined);

  return {
    ...(isUsableCredential(url) ? { url } : {}),
    ...(isUsableCredential(publishableKey)
      ? { publishableKeys: { default: publishableKey } }
      : {}),
    ...(isUsableCredential(secretKey) ? { secretKeys: { default: secretKey } } : {}),
    ...(isUsableCredential(jwksUrl) ? { jwksUrl } : {}),
  };
};

const envConfig = resolveSupabaseConfig();

export const isSupabaseAdminConfigured = Boolean(
  envConfig.url && envConfig.secretKeys?.default
);

export const isSupabasePublicConfigured = Boolean(
  envConfig.url && envConfig.publishableKeys?.default
);

/**
 * Privileged admin client powered by @supabase/server (bypasses RLS).
 * Intended strictly for server-side Route Handlers and server components.
 */
export const getSupabaseAdmin = () => {
  const currentConfig = resolveSupabaseConfig();
  if (!currentConfig.url || !currentConfig.secretKeys?.default) {
    return null;
  }
  try {
    return createAdminClient({ env: currentConfig });
  } catch (err) {
    console.error("[Supabase Server Admin Client Error]:", err);
    return null;
  }
};

/**
 * RLS-scoped server client powered by @supabase/server.
 * Uses publishable key + optional verified user JWT.
 */
export const getSupabaseContextClient = (accessToken?: string) => {
  const currentConfig = resolveSupabaseConfig();
  if (!currentConfig.url || !currentConfig.publishableKeys?.default) {
    return null;
  }
  try {
    return createContextClient({
      ...(accessToken ? { auth: { token: accessToken } } : {}),
      env: currentConfig,
    });
  } catch (err) {
    console.error("[Supabase Server Context Client Error]:", err);
    return null;
  }
};

export { resolveEnv, verifyAuth, verifyCredentials };
