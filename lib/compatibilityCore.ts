import { diagnoseWallet } from './diagnosis';
import { sanitizeText } from './copySafety';
import { fortuneRankEn, fortuneRankJp } from './ranks';
import { rankFromScore } from './omikuji';
import { SAFETY_DISCLAIMER } from './safety';
import type { CompatibilityResult, WalletDiagnosis, WalletObserved } from './types';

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

  if (aa === 'Meme Ape' && bb === 'Meme Ape') return 'Degen x Degen';
  if (pair.has('Meme Ape') && pair.has('Stable Turtle')) return 'Adventurer x Guardian';
  if (aa === 'DeFi Owl' && bb === 'DeFi Owl') return 'Yield Shrine Partners';
  if (pair.has('Diamond Dragon') && pair.has('Airdrop Fox')) return 'Dragon x Fox';
  if (pair.has('Ghost Wallet')) return 'Ghost x Living Wallet';
  if (aa === bb) return `${aa} Mirror Pair`;
  return 'Balanced Onchain Pair';
}

function pairDiagnosis(score: number, a: WalletDiagnosis, b: WalletDiagnosis): string {
  const maxMisfortune = Math.max(a.palm.misfortune_line, b.palm.misfortune_line);
  if (maxMisfortune >= 75) return 'Shared Misfortune Line Omen';
  if (score >= 81) return 'Great Blessing Pair Omikuji';
  if (score >= 66) return 'Middle Blessing Pair Omikuji';
  if (score >= 51) return 'Small Blessing Pair Omikuji';
  return 'Pair Luck Needs Cleansing';
}

export function buildCompatibilityResult(
  walletA: string,
  walletB: string,
  observedA: WalletObserved,
  observedB: WalletObserved
): CompatibilityResult {
  const a = diagnoseWallet(walletA, observedA);
  const b = diagnoseWallet(walletB, observedB);

  const riskSimilarity = similarity(a.inferred.risk_score, b.inferred.risk_score, 100);
  const activitySimilarity = similarity(a.inferred.activity_score, b.inferred.activity_score, 100);
  const tokenOverlap = overlap(a.observed.token_count, b.observed.token_count);
  const defiSimilarity = similarity(a.observed.defi_protocol_count, b.observed.defi_protocol_count, 16);
  const protectionBalance = similarity(a.palm.protection_line, b.palm.protection_line, 100);
  const complementaryBonus =
    relationship(a, b) === 'Adventurer x Guardian' || relationship(a, b) === 'Dragon x Fox' ? 1 : 0.45;

  const score = Math.round(
    100 *
      (0.2 * riskSimilarity +
        0.18 * activitySimilarity +
        0.14 * tokenOverlap +
        0.16 * defiSimilarity +
        0.17 * protectionBalance +
        0.15 * complementaryBonus)
  );

  const rankKey = rankFromScore(score);
  const rel = relationship(a, b);
  const pair = pairDiagnosis(score, a, b);
  const stronger = a.palm.adventure_line >= b.palm.adventure_line ? 'Wallet A' : 'Wallet B';
  const guardian = a.palm.protection_line >= b.palm.protection_line ? 'Wallet A' : 'Wallet B';

  return {
    wallet_a: a,
    wallet_b: b,
    score,
    rank: fortuneRankJp(rankKey),
    rank_en: fortuneRankEn(rankKey),
    relationship: rel,
    pair_type: `${a.numerology.type} × ${b.numerology.type}`,
    pair_diagnosis: pair,
    summary: sanitizeText(
      `${pair}: ${rel}. Pair rank is ${fortuneRankJp(rankKey)} (${fortuneRankEn(rankKey)}). This reading compares risk rhythm, activity, token breadth, DeFi wisdom, and protection lines — entertainment only, not investment advice.`
    ),
    resonance_line: sanitizeText(
      `${stronger} has the stronger adventure line, while ${guardian} carries the stronger protection line. When exploration and guard energy meet, pair fortune becomes easier to stabilize.`
    ),
    conflict_line: sanitizeText(
      'If both wallets touch unknown contracts or suspicious tokens at the same time, the shared misfortune line may look darker. This is an omen, not an accusation.'
    ),
    this_month:
      score >= 66
        ? 'Pair luck is strong this month. Clear role sharing improves the reading.'
        : 'Pair luck is in an adjustment phase this month. Avoid unknown signatures and suspicious token contact.',
    next_month:
      score >= 66
        ? 'The resonance line should remain next month. Keeping the protection line clean makes the pair luck stronger.'
        : 'Next month, the pair reading can recover as both wallets improve their protection lines.',
    golden_words: 'When exploration and protection meet, good fortune has room to grow.',
    evidence: [
      `Risk rhythm match: ${Math.round(riskSimilarity * 100)}%`,
      `Activity rhythm match: ${Math.round(activitySimilarity * 100)}%`,
      `Token breadth overlap: ${Math.round(tokenOverlap * 100)}%`,
      `DeFi wisdom match: ${Math.round(defiSimilarity * 100)}%`,
      `Protection line balance: ${Math.round(protectionBalance * 100)}%`
    ],
    safety: { disclaimer: SAFETY_DISCLAIMER }
  };
}