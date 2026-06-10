export const SAFETY_DISCLAIMER =
  'This omikuji summarizes public onchain signals only. It does not identify the real-world owner, accuse wallets, predict asset prices, or provide financial advice. DeFi suggestions are learning prompts only — not swaps, LP, allocations, buying, selling, or holding advice.';

export function isLikelyAddress(value: string): boolean {
  return /^0x[a-fA-F0-9]{40}$/.test(value.trim());
}

export function normalizeAddress(value: string): string {
  return value.trim().toLowerCase();
}

const CHAIN_NAME_RE = /^[a-z0-9_-]{1,32}$/;

export function isAllowedChainName(value: string): boolean {
  return CHAIN_NAME_RE.test(value.trim());
}

export function parseAllowedChains(raw: string | undefined, fallback: readonly string[]): string[] {
  const source = raw ? raw.split(',') : [...fallback];
  const unique = new Set<string>();
  for (const item of source) {
    const chain = item.trim().toLowerCase();
    if (isAllowedChainName(chain)) unique.add(chain);
  }
  return unique.size > 0 ? [...unique] : [...fallback];
}
