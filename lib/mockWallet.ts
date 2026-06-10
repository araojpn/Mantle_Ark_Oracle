import type { WalletObserved } from './types';

function hashString(value: string): number {
  let hash = 2166136261;
  for (let i = 0; i < value.length; i += 1) {
    hash ^= value.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }
  return hash >>> 0;
}

function pick(seed: number, min: number, max: number): number {
  return min + (seed % (max - min + 1));
}

function ratio(seed: number, offset: number): number {
  return Number((((seed >>> offset) % 100) / 100).toFixed(2));
}

export function getMockObserved(wallet: string): WalletObserved {
  const seed = hashString(wallet.toLowerCase());
  const stable = ratio(seed, 3);
  const volatile = Number(Math.max(0.05, Math.min(0.95, ratio(seed, 9))).toFixed(2));

  return {
    tx_count: pick(seed, 12, 880),
    wallet_age_days: pick(seed >>> 1, 18, 1600),
    token_count: pick(seed >>> 2, 3, 80),
    nft_count: pick(seed >>> 3, 0, 45),
    stablecoin_ratio: stable,
    volatile_token_ratio: volatile,
    defi_protocol_count: pick(seed >>> 4, 0, 16),
    chain_count: pick(seed >>> 5, 1, 9),
    days_since_last_tx: pick(seed >>> 6, 0, 180),
    net_worth_usd: pick(seed >>> 7, 80, 250000),
    source: 'mock-fallback',
    chains: []
  };
}
