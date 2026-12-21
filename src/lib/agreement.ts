import { z } from 'zod';

export const agreementVersion = 'v2';
export const agreementHash = '436097e21b2bb012bc9f63d3035736dba23d7bedefaa4bf22264a34edf5ca7af';
export const agreementConsent = 'I have read the complete CIMSR Volunteer Retainer & Covenant Agreement v2, agree to its terms, and intend my typed full legal name to serve as my electronic signature. I consent to electronic records and understand that institutional sign-off is recorded separately.';
export const acceptanceSchema = z.object({ application_id: z.uuid(), legal_name: z.string().trim().min(2).max(200), version: z.literal(agreementVersion), document_sha256: z.literal(agreementHash), consent: z.literal(true) });
export function assertAgreementEligibility(status: string, fullName: string, signature: string) {
  if (status !== 'approved') throw new Error('CIMSR approval is required before signing');
  if (fullName.trim() !== signature.trim()) throw new Error('Signature must match your application full legal name');
}