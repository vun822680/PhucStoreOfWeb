import { createClient, type SupabaseClient } from '@supabase/supabase-js';

const DEFAULT_SUPABASE_URL = 'https://isouiapywxxofaswsthj.supabase.co';
const DEFAULT_SUPABASE_PUBLISHABLE_KEY = 'sb_publishable_byRYll1kVsjzKTdhc_viBQ_tVsy8LVB';

const rawUrl = (import.meta.env.VITE_SUPABASE_URL ?? DEFAULT_SUPABASE_URL).trim();
const rawAnonKey = (
  import.meta.env.VITE_SUPABASE_ANON_KEY ?? DEFAULT_SUPABASE_PUBLISHABLE_KEY
).trim();

export const isSupabaseConfigured =
  rawUrl.length > 0 &&
  rawAnonKey.length > 0 &&
  /^https?:\/\//i.test(rawUrl) &&
  !rawUrl.includes('YOUR_PROJECT_REF');

export const supabase: SupabaseClient | null = isSupabaseConfigured
  ? createClient(rawUrl, rawAnonKey, {
      auth: {
        persistSession: true,
        autoRefreshToken: true,
        detectSessionInUrl: true,
      },
    })
  : null;
