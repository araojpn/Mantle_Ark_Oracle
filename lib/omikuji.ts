import { clamp, riskLevel } from './security';
import type {
  ElementStrength,
  FiveElements,
  FortuneRank,
  IdentityScan,
  Numerology,
  Omens,
  Omikuji,
  OmikujiSection,
  PalmReading,
  SecurityCheckup,
  WalletInferred,
  WalletObserved
} from './types';

const RANK_EN: Record<FortuneRank, string> = {
  'Great Blessing': 'Great Blessing',
  'Blessing': 'Blessing',
  'Middle Blessing': 'Middle Blessing',
  'Small Blessing': 'Small Blessing',
  'Future Blessing': 'Future Blessing',
  'Caution': 'Caution',
  'Great Caution': 'Great Caution'
};

function hashString(input: string): number {
  let h = 2166136261;
  for (let i = 0; i < input.length; i++) {
    h ^= input.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

function seededNoise(seed: string): number {
  return hashString(seed) % 101;
}

function digitalRoot(value: number): number {
  let n = value;
  if (n === 0) n = 9;
  while (n > 9) n = String(n).split('').map(Number).reduce((a, b) => a + b, 0);
  return n;
}

function walletNumber(wallet: string): number {
  const hex = wallet.toLowerCase().replace(/^0x/, '');
  const sum = hex.split('').reduce((total, char) => {
    const n = Number.parseInt(char, 16);
    return Number.isFinite(n) ? total + n : total;
  }, 0);
  return digitalRoot(sum);
}

function strength(score: number): ElementStrength {
  if (score >= 66) return 'Strong';
  if (score >= 34) return 'Medium';
  return 'Weak';
}

export function rankFromScore(score: number): FortuneRank {
  if (score >= 86) return 'Great Blessing';
  if (score >= 71) return 'Blessing';
  if (score >= 56) return 'Middle Blessing';
  if (score >= 41) return 'Small Blessing';
  if (score >= 26) return 'Future Blessing';
  if (score >= 11) return 'Caution';
  return 'Great Caution';
}

function starsScore(score: number): number {
  if (score >= 81) return 5;
  if (score >= 66) return 4;
  if (score >= 51) return 3;
  if (score >= 31) return 2;
  return 1;
}

export function fortuneRankEn(rank: FortuneRank): string {
  return RANK_EN[rank];
}

export function buildNumerology(wallet: string): Numerology {
  const n = walletNumber(wallet);
  const table: Record<number, { type: string; message: string }> = {
    1: { type: 'Pioneer', message: 'Wallet Number 1. This address points to first-mover energy and clean starts.' },
    2: { type: 'Connector', message: 'Wallet Number 2. This address points to bridge-building, pairing, and coordination.' },
    3: { type: 'Creator', message: 'Wallet Number 3. This address points to culture, expression, and playful experimentation.' },
    4: { type: 'Builder', message: 'Wallet Number 4. This address points to structure, discipline, and slow compounding.' },
    5: { type: 'Explorer', message: 'Wallet Number 5. This address points to movement, discovery, and new onchain routes.' },
    6: { type: 'Guardian', message: 'Wallet Number 6. This address points to protection, balance, and safer habits.' },
    7: { type: 'Analyst', message: 'Wallet Number 7. This address points to research, pattern reading, and protocol curiosity.' },
    8: { type: 'Whale', message: 'Wallet Number 8. This address points to capital gravity, power, and concentration awareness.' },
    9: { type: 'Oracle', message: 'Wallet Number 9. This address points to narrative sense, timing, and broad market intuition.' }
  };
  return { wallet_number: n, source: 'wallet_address_hex', ...table[n] };
}

export function buildPalm(observed: WalletObserved, security: SecurityCheckup, identity: IdentityScan): PalmReading {
  return {
    wealth_line: clamp(identity.whale_like_score),
    adventure_line: clamp(observed.tx_count * 0.08 + observed.token_count * 1.5 + observed.chain_count * 10),
    protection_line: clamp(100 - security.hack_exposure_score * 0.55 - security.suspicious_token_score * 0.25),
    defi_wisdom_line: clamp(identity.defi_native_score),
    nft_sense_line: clamp(observed.nft_count * 7 + observed.token_count * 0.4),
    misfortune_line: clamp(Math.max(security.suspicious_token_score, security.dust_attack_score, security.hack_exposure_score))
  };
}

export function buildFiveElements(observed: WalletObserved, identity: IdentityScan): FiveElements {
  const woodScore = clamp(observed.token_count * 1.8 + observed.chain_count * 12);
  const fireScore = clamp(observed.volatile_token_ratio * 100 + identity.risk_exposure_score * 0.35);
  const earthScore = clamp(observed.stablecoin_ratio * 85 + Math.max(0, 35 - observed.days_since_last_tx * 0.25));
  const metalScore = clamp(identity.whale_like_score + Math.log10(observed.net_worth_usd + 10) * 8);
  const waterScore = clamp(observed.defi_protocol_count * 12 + observed.tx_count * 0.04 + observed.chain_count * 4);

  const strongest = [
    ['Wood', woodScore], ['Fire', fireScore], ['Earth', earthScore], ['Metal', metalScore], ['Water', waterScore]
  ].sort((a, b) => Number(b[1]) - Number(a[1]))[0][0];

  return {
    wood: strength(woodScore),
    fire: strength(fireScore),
    earth: strength(earthScore),
    metal: strength(metalScore),
    water: strength(waterScore),
    message: `${strongest} is the strongest element in this wallet reading, so the onchain behavior tied to ${strongest} is most visible.`
  };
}

export function buildOmens(security: SecurityCheckup, identity: IdentityScan): Omens {
  return {
    suspicious_token_exposure: riskLevel(security.suspicious_token_score),
    dust_attack_symptoms: security.dust_attack_score >= 55 ? 'Detected' : 'Not detected',
    bot_like_activity: riskLevel(identity.bot_like_score),
    hack_exposure_risk: riskLevel(security.hack_exposure_score),
    targeted_like_exposure: riskLevel(security.targeted_like_score)
  };
}

function monthKey(offset = 0): string {
  const d = new Date();
  d.setMonth(d.getMonth() + offset);
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`;
}

function lineName(palm: PalmReading): { strongest: string; weakest: string } {
  const lines = [
    ['Wealth Line', palm.wealth_line],
    ['Adventure Line', palm.adventure_line],
    ['Protection Line', palm.protection_line],
    ['DeFi Wisdom Line', palm.defi_wisdom_line],
    ['NFT Sense Line', palm.nft_sense_line],
    ['Misfortune Line', palm.misfortune_line]
  ].sort((a, b) => Number(b[1]) - Number(a[1]));
  return { strongest: String(lines[0][0]), weakest: String(lines[lines.length - 1][0]) };
}

function activityBand(observed: WalletObserved): string {
  if (observed.tx_count >= 1000) return 'high-tempo';
  if (observed.tx_count >= 250) return 'active';
  if (observed.tx_count >= 50) return 'steady';
  return 'quiet';
}

function capitalBand(observed: WalletObserved): string {
  if (observed.net_worth_usd >= 100000) return 'large-capital';
  if (observed.net_worth_usd >= 10000) return 'capital-aware';
  if (observed.net_worth_usd >= 1000) return 'growing';
  return 'lightweight';
}

function sourceLabel(observed: WalletObserved): string {
  return observed.source === 'surfai' ? 'live SurfAI wallet signals' : 'deterministic fallback signals';
}

function marketPosture(observed: WalletObserved): string {
  if (observed.stablecoin_ratio >= 0.55) return 'defensive and liquidity-aware';
  if (observed.volatile_token_ratio >= 0.65) return 'risk-on and narrative-sensitive';
  if (observed.defi_protocol_count >= 6) return 'protocol-native and yield-curious';
  if (observed.nft_count >= 8) return 'culture-driven and identity-rich';
  return 'balanced and exploratory';
}

function blessingText(
  inferred: WalletInferred,
  palm: PalmReading,
  lines: { strongest: string; weakest: string },
  numerology: Numerology
): string {
  if (palm.wealth_line >= 75) {
    return `The blessing comes from capital gravity: ${lines.strongest} is carrying the reading, while the ${numerology.type} number gives the wallet room to compound patiently.`;
  }
  if (palm.adventure_line >= 75) {
    return `The blessing comes from movement: this ${inferred.archetype} wallet can discover new paths before they become obvious, especially when Wallet Number ${numerology.wallet_number} is active.`;
  }
  if (palm.defi_wisdom_line >= 75) {
    return `The blessing comes from protocol literacy: the wallet reads smart-contract terrain well, and the ${numerology.type} number supports careful experimentation.`;
  }
  if (palm.nft_sense_line >= 70) {
    return `The blessing comes from identity and culture: the wallet has a strong NFT Sense Line, which makes it good at finding communities with symbolic value.`;
  }
  return `The blessing comes from balance: no single line controls the whole reading, so small improvements to ${lines.weakest} can shift the entire fortune upward.`;
}

function cautionText(security: SecurityCheckup, identity: IdentityScan, palm: PalmReading): string {
  if (palm.misfortune_line >= 75 || security.level === 'Critical') {
    return 'The caution is clear: suspicious-token exposure is strong. Do not click unknown token or NFT links, and treat surprise assets as noise until proven safe.';
  }
  if (security.approval_hygiene_score >= 60) {
    return 'The main caution is approval hygiene. Review old allowances and avoid signing from unfamiliar front ends.';
  }
  if (identity.bot_like_score >= 65) {
    return 'The main caution is rhythm. Repetitive activity can look bot-like, so slower and more intentional transaction timing improves the wallet aura.';
  }
  if (palm.protection_line < 45) {
    return 'The main caution is protection. A few simple safety habits can improve the whole reading more than another risky interaction.';
  }
  return 'The caution is moderation. The wallet has usable momentum, but over-trading or chasing every new token can weaken the protection line.';
}

function ritualSteps(palm: PalmReading, observed: WalletObserved): string[] {
  const steps = [
    'Before signing, read the domain, contract prompt, and wallet simulation one more time.',
    'Keep a small watchlist of Mantle DeFi and mETH-related flows instead of reacting to every token.',
    'End each session by ignoring unexpected token or NFT links unless they come from a trusted source.'
  ];

  if (palm.protection_line < 45) {
    steps[0] = 'Start with wallet hygiene: review approvals, separate hot-wallet activity, and pause before unknown signatures.';
  }
  if (observed.defi_protocol_count >= 6) {
    steps[1] = 'Choose one DeFi theme to study this week, then compare new protocols against that baseline.';
  }
  if (palm.wealth_line >= 75) {
    steps[2] = 'Protect the Wealth Line by reducing unnecessary contract touches and keeping capital paths simple.';
  }

  return steps;
}

function buildOmikujiSections(
  rank: FortuneRank,
  observed: WalletObserved,
  inferred: WalletInferred,
  security: SecurityCheckup,
  identity: IdentityScan,
  palm: PalmReading,
  numerology: Numerology,
  nextMonthRank: FortuneRank
): OmikujiSection[] {
  const wish = rank === 'Caution' || rank === 'Great Caution'
    ? 'Do not force the wish today. Keep it written down, protect the wallet, and wait for a cleaner opening.'
    : `The wish can move forward if you keep the ${numerology.type} pattern simple and avoid rushed signatures.`;

  const visitor = observed.days_since_last_tx <= 7
    ? 'A useful signal may arrive soon through activity, alerts, or a familiar protocol. Read it calmly before acting.'
    : 'The expected visitor is slow. A better signal comes after the wallet becomes active again.';

  const lostItem = security.approval_hygiene_score >= 60
    ? 'Look first at old approvals, forgotten allowances, and stale signing habits. The missing clue is probably in wallet hygiene.'
    : 'The missing thing is close. Check watchlists, small balances, and old notes before searching somewhere new.';

  const travel = observed.chain_count >= 3
    ? 'Cross-chain travel is favorable, but only through routes you can verify. Avoid unfamiliar bridges and surprise links.'
    : 'Travel should be slow and narrow. Use known routes, confirm the destination, and do not move funds in a hurry.';

  const business = palm.wealth_line >= 70
    ? 'Steady fortune grows through patience, not display. Keep capital paths simple and avoid unnecessary contract touches.'
    : 'Do not expect quick gains today. Improve the setup first, then let the opportunity return on better terms.';

  const study = identity.defi_native_score >= 65
    ? 'Study one protocol deeply instead of scanning many. Clear comparison will sharpen the wallet reading.'
    : 'Learning luck improves by reviewing basic safety, token quality, and Mantle DeFi flows one step at a time.';

  const conflict = palm.misfortune_line >= 60
    ? 'Avoid conflict with suspicious tokens, noisy communities, and urgent prompts. Winning means not engaging.'
    : 'A dispute can be settled by staying factual. Do not argue with market noise or social pressure.';

  const love = observed.nft_count >= 5
    ? 'Affinity is strong with communities that share taste and identity. Do not chase belonging through risky mints.'
    : 'Good affinity comes from steady behavior. The wallet attracts better connections when it is less reactive.';

  const partnership = inferred.archetype === 'DeFi Owl' || inferred.archetype === 'Stable Turtle'
    ? 'Partnership luck is good when roles are clear and risk is shared openly.'
    : 'Let a careful person review the route before major action. Delegating one check may prevent trouble.';

  const move = palm.protection_line < 45
    ? 'Do not rush relocation of funds. Review approvals and separate risky activity before moving assets.'
    : 'Moving is acceptable if the path is simple, documented, and tested with a small amount first.';

  const protection = security.level === 'High' || security.level === 'Critical'
    ? 'Protection luck needs attention. Treat suspicious exposure seriously and clean up risky permissions.'
    : `Protection luck is stable enough for ${nextMonthRank} potential. Keep gratitude, patience, and careful signing.`;

  return [
    { label: 'Wish / 願望', text: wish },
    { label: 'Visitor / 待人', text: visitor },
    { label: 'Lost Item / 失物', text: lostItem },
    { label: 'Travel / 旅行', text: travel },
    { label: 'Business / 商売', text: business },
    { label: 'Study / 学問', text: study },
    { label: 'Conflict / 争事', text: conflict },
    { label: 'Love / 恋愛', text: love },
    { label: 'Partnership / 縁談', text: partnership },
    { label: 'Move / 転居', text: move },
    { label: 'Protection / 厄除', text: protection }
  ];
}

function deepReading(
  observed: WalletObserved,
  inferred: WalletInferred,
  security: SecurityCheckup,
  identity: IdentityScan,
  palm: PalmReading,
  numerology: Numerology,
  lines: { strongest: string; weakest: string }
): string[] {
  return [
    `Data layer: this reading uses ${sourceLabel(observed)} across ${observed.chain_count} chain${observed.chain_count === 1 ? '' : 's'}, with ${observed.tx_count} visible transactions shaping the wallet aura.`,
    `Personality layer: the wallet behaves like a ${capitalBand(observed)} ${activityBand(observed)} ${inferred.archetype}, with a ${marketPosture(observed)} posture.`,
    `Number layer: ${numerology.message} The number comes from the wallet address itself, not from transaction age.`,
    `Palm layer: ${lines.strongest} is the strongest line and ${lines.weakest} is the line to train. This creates the core tension of the fortune.`,
    `Safety layer: current security level is ${security.level}, bot-like rhythm is ${riskLevel(identity.bot_like_score)}, and the Misfortune Line is ${palm.misfortune_line}/100. These are omens, not accusations.`
  ];
}

export function buildOmikuji(
  wallet: string,
  observed: WalletObserved,
  inferred: WalletInferred,
  security: SecurityCheckup,
  identity: IdentityScan,
  palm: PalmReading,
  numerology: Numerology
): Omikuji {
  const thisNoise = seededNoise(`${wallet}:${monthKey(0)}`);
  const nextNoise = seededNoise(`${wallet}:${monthKey(1)}`);
  const baseScore = clamp(
    inferred.health_score * 0.42 +
    inferred.activity_score * 0.16 +
    identity.defi_native_score * 0.12 +
    palm.protection_line * 0.16 +
    (100 - palm.misfortune_line) * 0.14
  );
  const thisScore = clamp(baseScore * 0.7 + thisNoise * 0.3);
  const nextScore = clamp(baseScore * 0.6 + nextNoise * 0.4);
  const rank = rankFromScore(thisScore);
  const lines = lineName(palm);

  const trading = starsScore(clamp(inferred.activity_score));
  const defi = starsScore(clamp(identity.defi_native_score));
  const growth = starsScore(clamp(identity.whale_like_score * 0.35 + observed.token_count * 1.4 + observed.chain_count * 6));
  const protection = starsScore(palm.protection_line);
  const misfortune = starsScore(palm.misfortune_line);
  const nft = starsScore(palm.nft_sense_line);

  const thisMonth = `${lines.strongest} is strong, and the ${inferred.archetype} pattern is active this month. The monthly rank is ${rank}. If the Misfortune Line is high, avoid unknown tokens and suspicious links.`;
  const nextMonthRank = rankFromScore(nextScore);
  const nextMonth = `Next month carries a ${nextMonthRank} signal. The ${numerology.type} number becomes more visible, and ${palm.protection_line < 45 ? 'better protection habits can improve the reading.' : 'keeping the current good habits should stabilize the reading.'}`;
  const sections = buildOmikujiSections(rank, observed, inferred, security, identity, palm, numerology, nextMonthRank);

  const luckyAction = palm.misfortune_line >= 60
    ? 'Avoid unknown token and NFT links. Watch Mantle DeFi flows from a distance, and pause before every signature.'
    : 'Study Mantle DeFi and the mETH ecosystem to strengthen the DeFi Wisdom Line. Observation is better than forced trading.';
  const fortuneTitle = `${rank} of the ${lines.strongest}`;
  const walletSpirit = `A ${capitalBand(observed)} ${activityBand(observed)} ${inferred.archetype} with a ${marketPosture(observed)} posture.`;
  const blessing = blessingText(inferred, palm, lines, numerology);
  const caution = cautionText(security, identity, palm);

  return {
    rank,
    rank_en: RANK_EN[rank],
    number: `OMI-${String(hashString(`${wallet}:${monthKey(0)}:omikuji`) % 10000).padStart(4, '0')}`,
    fortune_title: fortuneTitle,
    wallet_spirit: walletSpirit,
    this_month: thisMonth,
    next_month: nextMonth,
    overall: `This wallet carries Wallet Number ${numerology.wallet_number}, the ${numerology.type} type. ${lines.strongest} drives the fortune, and improving ${lines.weakest} can make the reading healthier.`,
    blessing,
    caution,
    trading_luck: trading,
    defi_luck: defi,
    growth_luck: growth,
    protection_luck: protection,
    misfortune_luck: misfortune,
    nft_luck: nft,
    lucky_action: luckyAction,
    golden_words: palm.misfortune_line >= 60 ? 'Untouched suspicious tokens cannot harm you. Pause before every signature.' : 'Good fortune follows active wallets, but every signature reshapes the palm lines.',
    oracle_message: `Your transactions are carved like onchain palm lines. Use ${lines.strongest} well and improve ${lines.weakest} to make the reading trend upward.`,
    sections,
    ritual_steps: ritualSteps(palm, observed),
    deep_reading: deepReading(observed, inferred, security, identity, palm, numerology, lines)
  };
}
