import "server-only";
import { createClient } from "@supabase/supabase-js";
import type { Database } from "./types";
import { supabaseUrl } from "./env";

/**
 * Service-role Supabase client, for the server only. It is used for one thing: calling
 * submit_enquiry() after the website's own spam checks (the function is closed to the browser).
 * Returns null until SUPABASE_SERVICE_ROLE_KEY is set in the environment.
 */
export function createServiceClient() {
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY ?? "";
  if (!supabaseUrl || !key) return null;
  return createClient<Database>(supabaseUrl, key, {
    auth: { persistSession: false, autoRefreshToken: false, detectSessionInUrl: false },
  });
}
