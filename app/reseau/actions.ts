'use server';

import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';
import { createClient } from '../../lib/supabase/server';

export async function createPilotWorkspace() {
  const supabase = await createClient();
  const { data: authData, error: authError } = await supabase.auth.getUser();

  if (authError || !authData.user) redirect('/');

  const { error } = await supabase.rpc('create_kogoji_pilot_workspace');
  if (error) {
    redirect('/reseau?setup=error');
  }

  revalidatePath('/reseau');
  revalidatePath('/dashboard');
  redirect('/reseau?setup=created');
}
