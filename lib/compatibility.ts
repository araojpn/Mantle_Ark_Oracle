import { diagnoseWallet } from './diagnosis';
import { fetchWalletObserved } from './surf';
import { SAFETY_DISCLAIMER } from './safety';
import type { CompatibilityResult, WalletDiagnosis } from './types';

function similarity(a: number, b: number, maxDistance: number): number {
  return Math.max(0, 1 - Math.abs(a - b) / maxDistance);
}

function overlap(a: number, b: number): number {
  const max = Math.max(a, b, 1);
  const min = Math.min(a, b);
  return min / max;
}

function relationship(a: WalletDiagnosis, b: WalletDiagnosis): string {
  const aa = a.inferred.archetype;
  const bb = b.inferred.archetype;
  const pair = new Set([aa, bb]);

  if (aa === 'Meme Ape' && bb === 'Meme Ape') return 'Degens in Sync';
  if (pair.has('Meme Ape') && pair.has('Stable Turtle')) return 'Adventurer x Guardian';
  if (aa === 'DeFi Owl' && bb === 'DeFi Owl') return 'Yield Partners';
  if (pair.has('Diamond Dragon') && pair.has('Airdrop Fox')) return 'Mentor x Explorer';
  if (aa === bb) return `${aa} Mirror Pair`;
  return 'Balanced Pair';
}

export async function compareWallets(walletA: string, walletB: string): Promise<CompatibilityResult> {
  const [observedA, observedB] = await Promise.all([
    fetchWalletObserved(walletA),
    fetchWalletObserved(walletB)
  ]);
  const a = diagnoseWallet(walletA, observedA);
  const b = diagnoseWallet(walletB, observedB);

  const riskSimilarity = similarity(a.inferred.risk_score, b.inferred.risk_score, 100);
  const activitySimilarity = similarity(a.inferred.activity_score, b.inferred.activity_score, 100);
  const tokenOverlap = overlap(a.observed.token_count, b.observed.token_count);
  const defiSimilarity = similarity(a.observed.defi_protocol_count, b.observed.defi_protocol_count, 16);
  const complementaryBonus =
    relationship(a, b) === 'Adventurer x Guardian' || relationship(a, b) === 'Mentor x Explorer' ? 1 : 0.45;

  const score = Math.round(
    100 *
      (0.3 * riskSimilarity +
        0.2 * activitySimilarity +
        0.2 * tokenOverlap +
        0.15 * defiSimilarity +
        0.15 * complementaryBonus)
  );

  const rel = relationship(a, b);

  return {
    wallet_a: a,
    wallet_b: b,
    score,
    relationship: rel,
    summary: `${rel}: these wallets show ${score >= 75 ? 'strong' : score >= 55 ? 'moderate' : 'challenging'} onchain compatibility based on risk, activity, token breadth, and DeFi style.`,
    evidence: [
      `Risk similarity: ${Math.round(riskSimilarity * 100)}%`,
      `Activity similarity: ${Math.round(activitySimilarity * 100)}%`,
      `Token breadth overlap: ${Math.round(tokenOverlap * 100)}%`,
      `DeFi style similarity: ${Math.round(defiSimilarity * 100)}%`
    ],
    safety: { disclaimer: SAFETY_DISCLAIMER }
  };
}
