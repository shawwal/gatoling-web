import { createClient, type SupabaseClient } from "@supabase/supabase-js";

let client: SupabaseClient | null = null;
let authClient: SupabaseClient | null = null;

function env() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  if (!url || !key) throw new Error("Missing NEXT_PUBLIC_SUPABASE_URL or NEXT_PUBLIC_SUPABASE_ANON_KEY");
  return { url, key };
}

/**
 * Anonymous client for the waitlist form. It never stores a session, so the waitlist insert
 * always runs as the `anon` role, even when the visitor is logged in.
 */
export function getSupabase(): SupabaseClient {
  if (!client) {
    const { url, key } = env();
    client = createClient(url, key, { auth: { persistSession: false, autoRefreshToken: false, detectSessionInUrl: false } });
  }
  return client;
}

/** Browser client for login, register and the dashboard. Keeps the session in localStorage. */
export function getSupabaseAuth(): SupabaseClient {
  if (!authClient) {
    const { url, key } = env();
    authClient = createClient(url, key, {
      auth: {
        persistSession: true,
        autoRefreshToken: true,
        detectSessionInUrl: true, // finishes the Google login when it comes back with ?code=
        flowType: "pkce",
        storageKey: "gatoling-auth",
      },
    });
  }
  return authClient;
}
