import { createHash } from 'crypto';

export function diagnosisHash(payload: unknown): string {
  return '0x' + createHash('sha256').update(JSON.stringify(payload)).digest('hex');
}
