'use server';

import { headers } from 'next/headers';
import { redirect } from 'next/navigation';
import { createClient } from '../../lib/supabase/server';

export async function requestMagicLink(formData: FormData) {
  const email = String(formData.get('email') ?? '').trim().toLowerCase();
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email.length > 254) {
    redirect('/connexion?status=invalid');
  }

  const headerStore = await headers();
  const forwardedHost = headerStore.get('x-forwarded-host');
  const host = forwardedHost ?? headerStore.get('host');
  const protocol = headerStore.get('x-forwarded-proto') ?? 'https';
  const origin = host ? `${protocol}://${host}` : process.env.NEXT_PUBLIC_SITE_URL;

  if (!origin) redirect('/connexion?status=config');

  const supabase = await createClient();
  const { error } = await supabase.auth.signInWithOtp({
    email,
    options: {
      shouldCreateUser: false,
      emailRedirectTo: `${origin}/auth/callback?next=/dashboard`,
    },
  });

  // Use a generic response to avoid exposing whether an email is registered.
  if (error) redirect('/connexion?status=sent');
  redirect('/connexion?status=sent');
}
