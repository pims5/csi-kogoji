'use server';

import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';
import { createClient } from '../../lib/supabase/server';

const locales = new Set(['fr', 'en', 'wo']);

export async function createPilotWorkspace() {
  const supabase = await createClient();
  const { data: authData, error: authError } = await supabase.auth.getUser();

  if (authError || !authData.user) redirect('/');
  const { error } = await supabase.rpc('create_kogoji_pilot_workspace');
  if (error) redirect('/reseau?setup=error');

  revalidatePath('/reseau');
  revalidatePath('/dashboard');
  redirect('/reseau?setup=created');
}

export async function createCity(formData: FormData) {
  const supabase = await createClient();
  const { data: authData, error: authError } = await supabase.auth.getUser();
  const localeValue = String(formData.get('locale') ?? 'fr');
  const locale = locales.has(localeValue) ? localeValue : 'fr';

  if (authError || !authData.user) redirect('/');
  const workspaceId = String(formData.get('workspace_id') ?? '');
  const name = String(formData.get('name') ?? '').trim();
  const countryCode = String(formData.get('country_code') ?? '').trim().toUpperCase();
  const adminArea1 = String(formData.get('admin_area_1') ?? '').trim();
  const adminArea2 = String(formData.get('admin_area_2') ?? '').trim();
  const latitudeRaw = String(formData.get('latitude') ?? '').trim();
  const longitudeRaw = String(formData.get('longitude') ?? '').trim();
  const sourceTitle = String(formData.get('source_title') ?? '').trim();
  const sourcePublisher = String(formData.get('source_publisher') ?? '').trim();
  const sourceType = String(formData.get('source_type') ?? 'GOVERNMENT');
  const sourceUrl = String(formData.get('source_url') ?? '').trim();
  const sourcePublishedRaw = String(formData.get('source_published_at') ?? '').trim();
  const sourceReliability = String(formData.get('source_reliability') ?? 'C');
  const sourceNotes = String(formData.get('source_notes') ?? '').trim();

  const latitude = latitudeRaw === '' ? null : Number(latitudeRaw);
  const longitude = longitudeRaw === '' ? null : Number(longitudeRaw);
  const validCoordinates = (latitude === null && longitude === null) ||
    (latitude !== null && longitude !== null && Number.isFinite(latitude) &&
      Number.isFinite(longitude) && latitude >= -90 && latitude <= 90 &&
      longitude >= -180 && longitude <= 180);
  const validSourceTypes = ['OFFICIAL', 'GOVERNMENT', 'INTERNATIONAL_ORG', 'ACADEMIC', 'OPERATOR', 'MEDIA', 'OTHER'];
  const validReliability = ['A', 'B', 'C', 'D'];
  const validUrl = /^https?:\/\/[^\s]+$/i.test(sourceUrl);

  if (!workspaceId || name.length < 2 || name.length > 160 ||
      !/^[A-Z]{2}$/.test(countryCode) || !validCoordinates ||
      sourceTitle.length < 3 || sourcePublisher.length < 2 ||
      !validSourceTypes.includes(sourceType) || !validReliability.includes(sourceReliability) ||
      !validUrl || (sourcePublishedRaw !== '' && !/^\d{4}-\d{2}-\d{2}$/.test(sourcePublishedRaw))) {
    redirect(`/reseau?city=error&lang=${locale}`);
  }

  const { error } = await supabase.rpc('create_city_with_source', {
    p_workspace_id: workspaceId,
    p_name: name,
    p_country_code: countryCode,
    p_admin_area_1: adminArea1 || null,
    p_admin_area_2: adminArea2 || null,
    p_latitude: latitude,
    p_longitude: longitude,
    p_source_title: sourceTitle,
    p_source_publisher: sourcePublisher,
    p_source_type: sourceType,
    p_source_url: sourceUrl,
    p_source_published_at: sourcePublishedRaw || null,
    p_source_reliability: sourceReliability,
    p_source_notes: sourceNotes || null,
  });

  if (error) redirect(`/reseau?city=error&lang=${locale}`);
  revalidatePath('/reseau');
  redirect(`/reseau?city=created&lang=${locale}`);
}

 
export async function verifyCity(formData: FormData) {
  const supabase = await createClient();
  const { data: authData, error: authError } = await supabase.auth.getUser();
  const localeValue = String(formData.get('locale') ?? 'fr');
  const locale = locales.has(localeValue) ? localeValue : 'fr';
  if (authError || !authData.user) redirect('/');

  const cityId = String(formData.get('city_id') ?? '');
  const workspaceId = String(formData.get('workspace_id') ?? '');
  const uuid = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
  if (!uuid.test(cityId) || !uuid.test(workspaceId)) redirect(`/reseau?verify=error&lang=${locale}`);

  const { error } = await supabase.from('cities')
    .update({ verification_status: 'VERIFIED' })
    .eq('id', cityId)
    .eq('workspace_id', workspaceId);

  if (error) redirect(`/reseau?verify=error&lang=${locale}`);
  revalidatePath('/reseau');
  redirect(`/reseau?verify=success&lang=${locale}`);
}
