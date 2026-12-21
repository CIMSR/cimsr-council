import { describe, expect, it } from 'vitest';
import { acceptanceSchema, agreementHash, assertAgreementEligibility } from '@/lib/agreement';
describe('Official agreement acceptance', () => {
  const input = { application_id: '5a8f3eee-5991-41c1-9926-817f8acf0b42', legal_name: 'Canadian Applicant', version: 'v2', document_sha256: agreementHash, consent: true };
  it('requires CIMSR approval before signing', () => { expect(() => assertAgreementEligibility('submitted', 'Canadian Applicant', 'Canadian Applicant')).toThrow('approval'); expect(() => assertAgreementEligibility('approved', 'Canadian Applicant', 'Canadian Applicant')).not.toThrow(); });
  it('requires the applicant full legal name', () => { expect(() => assertAgreementEligibility('approved', 'Canadian Applicant', 'Another Person')).toThrow('full legal name'); });
  it('requires explicit electronic consent', () => { expect(acceptanceSchema.safeParse({ ...input, consent: false }).success).toBe(false); expect(acceptanceSchema.safeParse(input).success).toBe(true); });
  it('requires the exact approved document version and fingerprint', () => { expect(acceptanceSchema.safeParse({ ...input, version: 'v1' }).success).toBe(false); expect(acceptanceSchema.safeParse({ ...input, document_sha256: 'changed' }).success).toBe(false); });
});