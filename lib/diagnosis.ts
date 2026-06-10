import { buildAgentPlan } from './agentActions';
import { sanitizeAgentPlan, sanitizeText } from './copySafety';
import { SAFETY_DISCLAIMER } from './safety';
import { buildIdentityScan, buildSecurityCheckup, clamp } from './security';
import { buildFiveElements, buildNumerology, buildOmens, buildOmikuji, buildPalm } from './omikuji';
import type { Archetype, IdentityScan, SecurityCheckup, WalletDiagnosis, WalletInferred, WalletObserved } from './types';

const APP_URL = process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000';

function buildEvidence(o: WalletObserved, security: SecurityCheckup, identity: IdentityScan): string[] {
  const evidence: string[] = [];
  if (o.tx_count > 250) evidence.push('High transaction count suggests active onchain behavior.');
  if (o.chain_count >= 3) evidence.push('Multi-chain activity suggests exploration across ecosystems.');
  if (o.defi_protocol_count >= 4) evidence.push('DeFi protocol activity suggests protocol literacy.');
  if (o.nft_count >= 5) evidence.push('NFT holdings suggest collector or culture participation.');
  if (security.suspicious_token_score >= 61) evidence.push('Suspicious inbound token exposure is elevated.');
  if (security.dust_attack_score >= 55) evidence.push('Low-value inbound transfers suggest dust or spam exposure.');
  if (identity.bot_like_score >= 65) evidence.push('Repetitive or low-value activity creates bot-like symptoms.');
  if (identity.whale_like_score >= 70) evidence.push('Net worth signals are whale-like from available data.');
  if (o.days_since_last_tx <= 7) evidence.push('Recent activity shows the wallet is currently alive.');
  if (evidence.length === 0) evidence.push('Mixed wallet signals create a balanced onchain health profile.');
  return evidence.slice(0, 6);
}

function chooseArchetype(o: WalletObserved): Archetype {
  const scores: Record<Archetype, number> = {
    'Airdrop Fox': o.tx_count * 0.2 + o.chain_count * 13 + o.token_count * 1.4 + (o.low_value_inbound_count ?? 0) * 3,
    'DeFi Owl': o.defi_protocol_count * 19 + o.stablecoin_ratio * 30 + o.tx_count * 0.08,
    'Meme Ape': o.volatile_token_ratio * 95 + o.token_count * 0.9 - o.stablecoin_ratio * 18,
    'Stable Turtle': o.stablecoin_ratio * 120 + Math.max(0, 120 - o.tx_count) * 0.18,
    'Diamond Dragon': Math.log10(o.net_worth_usd + 10) * 22 + o.tx_count * 0.04 - o.days_since_last_tx * 0.05,
    'NFT Cat': o.nft_count * 9 + o.token_count * 0.4,
    'Ghost Wallet': o.days_since_last_tx * 0.75 + Math.max(0, 50 - o.tx_count) * 2
  };

  return Object.entries(scores).sort((a, b) => b[1] - a[1])[0][0] as Archetype;
}

function doctorNote(archetype: Archetype, security: SecurityCheckup, identity: IdentityScan): string {
  const base: Record<Archetype, string> = {
    'Airdrop Fox': 'This wallet behaves like an active onchain explorer that frequently touches new assets and protocols.',
    'DeFi Owl': 'This wallet shows protocol literacy and DeFi-native behavior, with signs of active onchain operation.',
    'Meme Ape': 'This wallet carries a risk-on profile and appears willing to interact with volatile assets.',
    'Stable Turtle': 'This wallet looks defensive and controlled, with a preference for lower-chaos capital habits.',
    'Diamond Dragon': 'This wallet has strong capital gravity, suggesting patience, conviction, or accumulated assets.',
    'NFT Cat': 'This wallet shows collector-like behavior and cultural participation through NFT exposure.',
    'Ghost Wallet': 'This wallet is quiet or dormant, with limited recent onchain symptoms.'
  };

  const risk = security.level === 'High' || security.level === 'Critical'
    ? ' Security hygiene should be reviewed because suspicious-token or hack-exposure signals are elevated.'
    : ' Security symptoms are not severe from available public signals.';
  const bot = identity.bot_like_score >= 65
    ? ' Repetitive activity creates bot-like symptoms, but this is not proof that the owner is a bot.'
    : '';
  return `${base[archetype]}${risk}${bot}`;
}

function inferByArchetype(
  archetype: Archetype,
  o: WalletObserved,
  security: SecurityCheckup,
  identity: IdentityScan
): WalletInferred {
  const risk = clamp(o.volatile_token_ratio * 75 + o.token_count * 0.2 + o.chain_count * 2 - o.stablecoin_ratio * 20);
  const activity = clamp(o.tx_count / 8 + (180 - Math.min(180, o.days_since_last_tx)) * 0.2);
  const level = clamp(o.tx_count / 14 + o.defi_protocol_count * 3 + o.chain_count * 3 + Math.log10(o.net_worth_usd + 10) * 4, 1, 99);
  const health = clamp(100 - security.hack_exposure_score * 0.38 - security.suspicious_token_score * 0.28 - risk * 0.12 + identity.defi_native_score * 0.08);

  const table: Record<Archetype, Omit<WalletInferred, 'archetype' | 'risk_score' | 'activity_score' | 'level' | 'health_score' | 'doctor_note'>> = {
    'Airdrop Fox': {
      animal: 'Fox',
      element: 'Wind',
      summary: 'Fast-moving explorer with opportunity-seeking behavior and possible spam-token exposure.',
      strengths: ['Exploration', 'Speed', 'Opportunity discovery'],
      weaknesses: ['Over-experimenting', 'Spam exposure']
    },
    'DeFi Owl': {
      animal: 'Owl',
      element: 'Water',
      summary: 'Protocol-literate wallet with DeFi-native symptoms and smart-contract exposure.',
      strengths: ['Protocol literacy', 'Analysis', 'Yield awareness'],
      weaknesses: ['Approval risk', 'Complexity bias']
    },
    'Meme Ape': {
      animal: 'Ape',
      element: 'Fire',
      summary: 'Risk-on wallet with volatile asset exposure and degen fever symptoms.',
      strengths: ['Boldness', 'Narrative speed', 'Conviction'],
      weaknesses: ['Drawdown risk', 'Suspicious token exposure']
    },
    'Stable Turtle': {
      animal: 'Turtle',
      element: 'Earth',
      summary: 'Defensive wallet with calmer capital behavior and lower chaos exposure.',
      strengths: ['Capital preservation', 'Discipline', 'Patience'],
      weaknesses: ['Missed upside', 'Slow reaction']
    },
    'Diamond Dragon': {
      animal: 'Dragon',
      element: 'Light',
      summary: 'Experienced wallet with long-term onchain gravity and whale-like potential.',
      strengths: ['Experience', 'Endurance', 'Capital gravity'],
      weaknesses: ['Inertia', 'Concentration risk']
    },
    'NFT Cat': {
      animal: 'Cat',
      element: 'Dream',
      summary: 'Collector-like wallet with NFT culture symptoms and visual identity signals.',
      strengths: ['Culture', 'Taste', 'Community signal'],
      weaknesses: ['Illiquidity', 'Spam NFT exposure']
    },
    'Ghost Wallet': {
      animal: 'Ghost',
      element: 'Shadow',
      summary: 'Dormant or low-activity wallet with limited recent health signals.',
      strengths: ['Low noise', 'Reduced signing exposure'],
      weaknesses: ['Dormancy', 'Stale approvals']
    }
  };

  return {
    archetype,
    level,
    risk_score: risk,
    activity_score: activity,
    health_score: health,
    doctor_note: doctorNote(archetype, security, identity),
    ...table[archetype]
  };
}

export function diagnoseWallet(wallet: string, observed: WalletObserved): WalletDiagnosis {
  const security = buildSecurityCheckup(observed);
  const identity = buildIdentityScan(observed);
  const archetype = chooseArchetype(observed);
  const inferred = inferByArchetype(archetype, observed, security, identity);
  const numerology = buildNumerology(wallet);
  const fiveElements = buildFiveElements(observed, identity);
  const palm = buildPalm(observed, security, identity);
  const omens = buildOmens(security, identity);
  const omikuji = buildOmikuji(wallet, observed, inferred, security, identity, palm, numerology);
  const agent_plan = sanitizeAgentPlan(buildAgentPlan(observed, inferred, security));
  const encoded = encodeURIComponent(wallet);

  return {
    wallet,
    observed,
    inferred,
    identity_scan: identity,
    security,
    omikuji,
    numerology,
    five_elements: fiveElements,
    palm,
    omens,
    evidence: buildEvidence(observed, security, identity).map(sanitizeText),
    agent_plan,
    share_url: `${APP_URL}/omikuji?addr=${encoded}`,
    safety: { disclaimer: SAFETY_DISCLAIMER }
  };
}
