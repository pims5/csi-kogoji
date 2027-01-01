'use client';

import { createBrowserClient } from '@supabase/ssr';
import { getSupabasePublicConfig } from './env';

let browserClient: ReturnType<typeof createBrowserClient> | undefined;

/** Browser client uses only the public anon/publishable key; RLS remains mandatory. */
export function createClient() {
  if (!browserClient) {
    const { url, anonKey } = getSupabasePublicConfig();
    browserClient = createBrowserClient(url, anonKey);
  }
  return browserClient;
}
