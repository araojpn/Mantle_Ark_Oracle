export const SAFETY_DISCLAIMER =
  'This omikuji summarizes public onchain signals only. It does not identify the real-world owner, accuse wallets, predict asset prices, or provide financial advice. DeFi suggestions are learning prompts only — not swaps, LP, allocations, buying, selling, or holding advice.';

export function isLikelyAddress(value: string): boolean {
  return /^0x[a-fA-F0-9]{40}$/.test(value.trim());
}

export function normalizeAddress(value: string): string {
  return value.trim();
}
