import { createServerFn } from '@tanstack/react-start';
import { z } from 'zod';
import { requireSupabaseAuth } from '@/integrations/supabase/auth-middleware';
import { acceptanceSchema, assertAgreementEligibility, agreementHash } from './agreement';

export const getAgreement = createServerFn({ method: 'GET' }).middleware([requireSupabaseAuth]).handler(async ({ context }) => {
  const { data, error } = await context.supabase.storage.from('cimsr-agreements').download('CIMSR_Volunteer_Retainer_Agreement-v2.pdf');
  if (error) throw new Error('The official agreement could not be loaded. Please try again.');
  const bytes = new Uint8Array(await data.arrayBuffer());
  const digest = Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256', bytes))).map(x => x.toString(16).padStart(2, '0')).join('');
  if (digest !== agreementHash) throw new Error('Agreement verification failed. Contact CIMSR before signing.');
  let binary = ''; for (const byte of bytes) binary += String.fromCharCode(byte);
  return { base64: btoa(binary), sha256: digest };
});
export const getAcceptances = createServerFn({ method: 'GET' }).middleware([requireSupabaseAuth]).handler(async ({ context }) => {
  const { data, error } = await context.supabase.from('agreement_acceptances').select('*,agreement_countersignatures(*)').order('signed_at', { ascending: false }).limit(50);
  if (error) throw new Error('Agreement records could not be loaded.');
  return data.map(r=>({...r,agreement_countersignatures:r.agreement_countersignatures?[r.agreement_countersignatures]:[]}));
});
export const acceptAgreement = createServerFn({ method: 'POST' }).middleware([requireSupabaseAuth]).inputValidator(acceptanceSchema).handler(async ({ data, context }) => {
  const { data: application, error } = await context.supabase.from('applications').select('status,full_name').eq('id', data.application_id).eq('user_id', context.userId).single();
  if (error) throw new Error('Application not found');
  assertAgreementEligibility(application.status, application.full_name, data.legal_name);
  const result = await context.supabase.rpc('accept_official_agreement', { _application_id: data.application_id, _legal_name: data.legal_name, _version: data.version, _document_sha256: data.document_sha256, _consent: data.consent });
  if (result.error) throw new Error(result.error.message);
  return { id: result.data };
});
export const countersignAgreement = createServerFn({ method: 'POST' }).middleware([requireSupabaseAuth]).inputValidator(z.object({ acceptance_id: z.uuid(), officer_name: z.string().trim().min(2).max(200), authorized: z.literal(true) })).handler(async ({ data, context }) => {
  const { data: role, error } = await context.supabase.rpc('has_role', { _user_id: context.userId, _role: 'admin' });
  if (error || !role) throw new Error('CIMSR administrator access required');
  const result = await context.supabase.rpc('countersign_official_agreement', { _acceptance_id: data.acceptance_id, _officer_name: data.officer_name, _authorized: data.authorized });
  if (result.error) throw new Error(result.error.message);
  return { id: result.data };
});