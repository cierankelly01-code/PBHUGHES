/**
 * Env gates — the site must build and run with zero env vars set
 * (BUILD_PROMPT.md §7). Forms fall back to "call us" when Supabase
 * isn't configured yet.
 */

export const supabaseConfigured = Boolean(
  process.env.NEXT_PUBLIC_SUPABASE_URL && process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY,
);

export const resendConfigured = Boolean(process.env.RESEND_API_KEY);
