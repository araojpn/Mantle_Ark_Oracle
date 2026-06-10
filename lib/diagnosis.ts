import { SAFETY_DISCLAIMER } from './safety';
import type { Archetype, WalletDiagnosis, WalletInferred, WalletObserved } from './types';

const APP_URL = process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000';

function clamp(value: number, min = 0, max = 100): number {
  return Math.max(min, Math.min(max, Math.round(value)));
}

function buildEvidence(o: WalletObserved): string[] {
  const evidence: string[] = [];
  if (o.tx_count > 250) evidence.push('High transaction count suggests active onchain behavior.');
  if (o.chain_count >= 4) evidence.push('Multiple chains/protocol surfaces suggest exploration.');
  if (o.defi_protocol_count >= 6) evidence.push('Frequent DeFi interactions suggest yield or protocol literacy.');
  if (o.volatile_token_ratio >= 0.6) evidence.push('High volatile token exposure suggests risk-taking behavior.');
  if (o.stablecoin_ratio >= 0.55) evidence.push('High stablecoin ratio suggests defensive positioning.');
  if (o.wallet_age_days >= 900) evidence.push('Old wallet age suggests long-term onchain experience.');
  if (o.days_since_last_tx <= 7) evidence.push('Recent activity shows the wallet is currently alive.');
  if (evidence.length === 0) evidence.push('Mixed wallet signals create a balanced onchain profile.');
  return evidence.slice(0, 5);
}

function chooseArchetype(o: WalletObserved): Archetype {
  const scores: Record<Archetype, number> = {
    'Airdrop Fox': o.tx_count * 0.25 + o.chain_count * 12 + o.token_count * 1.4,
    'DeFi Owl': o.defi_protocol_count * 18 + o.stablecoin_ratio * 40 + o.tx_count * 0.08,
    'Meme Ape': o.volatile_token_ratio * 95 + o.token_count * 1.1 - o.stablecoin_ratio * 20,
    'Stable Turtle': o.stablecoin_ratio * 120 + Math.max(0, 120 - o.tx_count) * 0.18,
    'Diamond Dragon': o.wallet_age_days * 0.08 + Math.log10(o.net_worth_usd + 10) * 20 - o.days_since_last_tx * 0.05
  };

  return Object.entries(scores).sort((a, b) => b[1] - a[1])[0][0] as Archetype;
}

function inferByArchetype(archetype: Archetype, o: WalletObserved): WalletInferred {
  const risk = clamp(o.volatile_token_ratio * 80 + o.token_count * 0.25 + o.chain_count * 2 - o.stablecoin_ratio * 25);
  const activity = clamp(o.tx_count / 8 + (180 - Math.min(180, o.days_since_last_tx)) * 0.2);
  const level = clamp(o.wallet_age_days / 25 + o.tx_count / 18 + o.defi_protocol_count * 2 + o.chain_count * 2, 1, 99);

  const table: Record<Archetype, Omit<WalletInferred, 'archetype' | 'risk_score' | 'activity_score' | 'level'>> = {
    'Airdrop Fox': {
      animal: 'Fox',
      element: 'Wind',
      summary: 'This wallet behaves like a fast-moving onchain explorer that searches for new opportunities before they become obvious.',
      strengths: ['Exploration', 'Speed', 'Opportunity discovery'],
      weaknesses: ['Over-experimenting', 'Noise exposure']
    },
    'DeFi Owl': {
      animal: 'Owl',
      element: 'Water',
      summary: 'This wallet shows analytical DeFi behavior, with signs of protocol curiosity and yield-seeking discipline.',
      strengths: ['Protocol literacy', 'Analysis', 'Patience'],
      weaknesses: ['Smart contract risk', 'Complexity bias']
    },
    'Meme Ape': {
      animal: 'Ape',
      element: 'Fire',
      summary: 'This wallet carries a high-energy risk profile and appears willing to chase volatile narratives.',
      strengths: ['Boldness', 'Momentum', 'Conviction'],
      weaknesses: ['Drawdown risk', 'Impulsive exposure']
    },
    'Stable Turtle': {
      animal: 'Turtle',
      element: 'Earth',
      summary: 'This wallet looks defensive and controlled, preferring stability over chaotic experimentation.',
      strengths: ['Capital preservation', 'Discipline', 'Calm behavior'],
      weaknesses: ['Missed upside', 'Slow reaction']
    },
    'Diamond Dragon': {
      animal: 'Dragon',
      element: 'Light',
      summary: 'This wallet has long-term onchain gravity, suggesting experience, patience, and accumulated conviction.',
      strengths: ['Experience', 'Endurance', 'Long-term thinking'],
      weaknesses: ['Inertia', 'Late adaptation']
    }
  };

  return {
    archetype,
    level,
    risk_score: risk,
    activity_score: activity,
    ...table[archetype]
  };
}

export function diagnoseWallet(wallet: string, observed: WalletObserved): WalletDiagnosis {
  const archetype = chooseArchetype(observed);
  const inferred = inferByArchetype(archetype, observed);
  const encoded = encodeURIComponent(wallet);

  return {
    wallet,
    observed,
    inferred,
    evidence: buildEvidence(observed),
    share_url: `${APP_URL}/tarot?addr=${encoded}`,
    safety: { disclaimer: SAFETY_DISCLAIMER }
  };
}
