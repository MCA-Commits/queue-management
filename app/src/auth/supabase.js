import { createClient } from "@supabase/supabase-js";

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

let validUrl = false;
if (supabaseUrl) {
  try {
    const parsedUrl = new URL(supabaseUrl);
    const isLocalHost = ["localhost", "127.0.0.1"].includes(parsedUrl.hostname);
    validUrl = parsedUrl.protocol === "https:"
      || (parsedUrl.protocol === "http:" && isLocalHost);
  } catch {
    validUrl = false;
  }
}

export const supabaseConfigError = !supabaseUrl || !supabaseAnonKey
  ? "Add your Supabase project URL and publishable/anon key to app/.env.local, then restart the app."
  : !validUrl
    ? "VITE_SUPABASE_URL must be a valid HTTPS Supabase project URL."
    : "";

export const supabase = !supabaseConfigError
  ? createClient(supabaseUrl, supabaseAnonKey, {
      auth: {
        persistSession: true,
        autoRefreshToken: true,
        detectSessionInUrl: true,
      },
    })
  : null;
