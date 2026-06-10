export const SAFETY_DISCLAIMER =
  'Entertainment only. This profile is based on public wallet behavior. It is not financial advice and does not identify or judge a real person.';

export function normalizeAddress(input: string): string {
  return input.trim();
}

export function isLikelyAddress(input: string): boolean {
  return /^0x[a-fA-F0-9]{40}$/.test(input.trim());
}
