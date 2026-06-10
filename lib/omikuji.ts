import { clamp, riskLevel } from './security';
import type {
  ElementStrength,
  FiveElements,
  FortuneRank,
  IdentityScan,
  Numerology,
  Omens,
  Omikuji,
  OnchainBirthday,
  PalmReading,
  SecurityCheckup,
  WalletInferred,
  WalletObserved,
  Zodiac
} from './types';

const RANK_EN: Record<FortuneRank, string> = {
  'Great Blessing': 'Great Blessing',
  'Middle Blessing': 'Middle Blessing',
  'Small Blessing': 'Small Blessing',
  'Blessing': 'Blessing',
  'Future Blessing': 'Future Blessing',
  'Curse': 'Curse',
  'Great Curse': 'Great Curse'
};

const ZODIAC = [
  { sign: 'Capricorn', sign_en: 'Capricorn', type: 'Yield Builder', from: [12, 22], to: [1, 19] },
  { sign: 'Aquarius', sign_en: 'Aquarius', type: 'Protocol Experimenter', from: [1, 20], to: [2, 18] },
  { sign: 'Pisces', sign_en: 'Pisces', type: 'NFT Dreamer', from: [2, 19], to: [3, 20] },
  { sign: 'Aries', sign_en: 'Aries', type: 'Fast Swapper', from: [3, 21], to: [4, 19] },
  { sign: 'Taurus', sign_en: 'Taurus', type: 'HODL Guardian', from: [4, 20], to: [5, 20] },
  { sign: 'Gemini', sign_en: 'Gemini', type: 'Multi-chain Wanderer', from: [5, 21], to: [6, 21] },
  { sign: 'Cancer', sign_en: 'Cancer', type: 'Stablecoin Keeper', from: [6, 22], to: [7, 22] },
  { sign: 'Leo', sign_en: 'Leo', type: 'Whale Aura', from: [7, 23], to: [8, 22] },
  { sign: 'Virgo', sign_en: 'Virgo', type: 'Risk Checker', from: [8, 23], to: [9, 22] },
  { sign: 'Libra', sign_en: 'Libra', type: 'Liquidity Balancer', from: [9, 23], to: [10, 23] },
  { sign: 'Scorpio', sign_en: 'Scorpio', type: 'Degen Hunter', from: [10, 24], to: [11, 22] },
  { sign: 'Sagittarius', sign_en: 'Sagittarius', type: 'Airdrop Explorer', from: [11, 23], to: [12, 21] }
] as const;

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

function digitalRoot(value: string): number {
  const digits = value.replace(/\D/g, '').split('').map(Number);
  let n = digits.reduce((a, b) => a + b, 0);
  if (n === 0) n = 9;
  while (n > 9) n = String(n).split('').map(Number).reduce((a, b) => a + b, 0);
  return n;
}

function strength(score: number): ElementStrength {
  if (score >= 66) return 'Strong';
  if (score >= 34) return 'Medium';
  return 'Weak';
}

export function rankFromScore(score: number): FortuneRank {
  if (score >= 81) return 'Great Blessing';
  if (score >= 66) return 'Middle Blessing';
  if (score >= 51) return 'Small Blessing';
  if (score >= 36) return 'Blessing';
  if (score >= 21) return 'Future Blessing';
  if (score >= 11) return 'Curse';
  return 'Great Curse';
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

export function buildBirthday(wallet: string, observed: WalletObserved): OnchainBirthday {
  const now = new Date();
  if (observed.wallet_age_days > 0) {
    const date = new Date(now.getTime() - observed.wallet_age_days * 86400000);
    return {
      onchain_birthday: date.toISOString().slice(0, 10),
      wallet_age_years: Math.max(0, Math.floor(observed.wallet_age_days / 365)),
      source: 'wallet_age_estimate'
    };
  }

  const h = hashString(wallet);
  const year = 2017 + (h % 9);
  const month = 1 + ((h >>> 4) % 12);
  const day = 1 + ((h >>> 9) % 28);
  const date = `${year}-${String(month).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
  return {
    onchain_birthday: date,
    wallet_age_years: Math.max(0, now.getFullYear() - year),
    source: 'address_seed_fallback'
  };
}

export function buildNumerology(wallet: string, birthday: OnchainBirthday): Numerology {
  const n = digitalRoot(`${wallet}${birthday.onchain_birthday}`);
  const table: Record<number, { type: string; message: string }> = {
    1: { type: 'Pioneer', message: 'A pioneer number. This wallet has luck around early flows and new protocols.' },
    2: { type: 'Connector', message: 'A connector number. This wallet has luck around bridges, networks, and multi-chain contact points.' },
    3: { type: 'Creator', message: 'A creator number. This wallet is naturally aligned with NFTs, community culture, and expression.' },
    4: { type: 'Builder', message: 'A builder number. This wallet favors consistency, accumulation, and long-term operation.' },
    5: { type: 'Explorer', message: 'An explorer number. This wallet has a strong instinct for finding new tokens and opportunities.' },
    6: { type: 'Guardian', message: 'A guardian number. Safety, diversification, and stable habits improve this wallet fortune.' },
    7: { type: 'Analyst', message: 'An analyst number. Deeper protocol understanding and DeFi research open better luck.' },
    8: { type: 'Whale', message: 'A power number. The wealth line can grow strongly, but concentration risk needs attention.' },
    9: { type: 'Oracle', message: 'An oracle number. This wallet is aligned with reading market narratives and onchain mood.' }
  };
  return { destiny_number: n, ...table[n] };
}

function inRange(month: number, day: number, from: readonly [number, number], to: readonly [number, number]): boolean {
  const value = month * 100 + day;
  const start = from[0] * 100 + from[1];
  const end = to[0] * 100 + to[1];
  if (start <= end) return value >= start && value <= end;
  return value >= start || value <= end;
}

export function buildZodiac(birthday: OnchainBirthday): Zodiac {
  const [, m, d] = birthday.onchain_birthday.split('-').map(Number);
  const z = ZODIAC.find((item) => inRange(m, d, item.from, item.to)) || ZODIAC[0];
  return {
    sign: z.sign,
    sign_en: z.sign_en,
    type: z.type,
    message: `${z.sign} carries the ${z.type} pattern in this onchain reading.`
  };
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
  const earthScore = clamp(observed.stablecoin_ratio * 85 + Math.min(35, observed.wallet_age_days / 50));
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
  numerology: Numerology,
  zodiac: Zodiac
): string {
  if (palm.wealth_line >= 75) {
    return `The blessing comes from capital gravity: ${lines.strongest} is carrying the reading, while the ${numerology.type} number gives the wallet room to compound patiently.`;
  }
  if (palm.adventure_line >= 75) {
    return `The blessing comes from movement: this ${inferred.archetype} wallet can discover new paths before they become obvious, especially when the ${zodiac.type} pattern is active.`;
  }
  if (palm.defi_wisdom_line >= 75) {
    return `The blessing comes from protocol literacy: the wallet reads smart-contract terrain well, and the ${zodiac.type} pattern supports careful experimentation.`;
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

function deepReading(
  observed: WalletObserved,
  inferred: WalletInferred,
  security: SecurityCheckup,
  identity: IdentityScan,
  palm: PalmReading,
  numerology: Numerology,
  zodiac: Zodiac,
  lines: { strongest: string; weakest: string }
): string[] {
  return [
    `Data layer: this reading uses ${sourceLabel(observed)} across ${observed.chain_count} chain${observed.chain_count === 1 ? '' : 's'}, with ${observed.tx_count} visible transactions shaping the wallet aura.`,
    `Personality layer: the wallet behaves like a ${capitalBand(observed)} ${activityBand(observed)} ${inferred.archetype}, with a ${marketPosture(observed)} posture.`,
    `Destiny layer: ${numerology.message} The zodiac pattern adds ${zodiac.type}, so the wallet reads best when action and discipline are kept in balance.`,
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
  numerology: Numerology,
  zodiac: Zodiac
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
  const growth = starsScore(clamp(identity.whale_like_score * 0.35 + observed.token_count * 1.4 + observed.wallet_age_days / 60));
  const protection = starsScore(palm.protection_line);
  const misfortune = starsScore(palm.misfortune_line);
  const nft = starsScore(palm.nft_sense_line);

  const thisMonth = `${lines.strongest} is strong, and the ${inferred.archetype} pattern is active this month. The monthly rank is ${rank}. If the Misfortune Line is high, avoid unknown tokens and suspicious links.`;
  const nextMonthRank = rankFromScore(nextScore);
  const nextMonth = `Next month carries a ${nextMonthRank} signal. The ${zodiac.type} pattern becomes stronger, and ${palm.protection_line < 45 ? 'better protection habits can improve the reading.' : 'keeping the current good habits should stabilize the reading.'}`;

  const luckyAction = palm.misfortune_line >= 60
    ? 'Avoid unknown token and NFT links. Watch Mantle DeFi flows from a distance, and pause before every signature.'
    : 'Study Mantle DeFi and the mETH ecosystem to strengthen the DeFi Wisdom Line. Observation is better than forced trading.';
  const fortuneTitle = `${rank} of the ${lines.strongest}`;
  const walletSpirit = `A ${capitalBand(observed)} ${activityBand(observed)} ${inferred.archetype} with a ${marketPosture(observed)} posture.`;
  const blessing = blessingText(inferred, palm, lines, numerology, zodiac);
  const caution = cautionText(security, identity, palm);

  return {
    rank,
    rank_en: RANK_EN[rank],
    number: `OMI-${String(hashString(`${wallet}:${monthKey(0)}:omikuji`) % 10000).padStart(4, '0')}`,
    fortune_title: fortuneTitle,
    wallet_spirit: walletSpirit,
    this_month: thisMonth,
    next_month: nextMonth,
    overall: `This wallet combines the ${numerology.type} destiny number with the ${zodiac.type} zodiac pattern. ${lines.strongest} drives the fortune, and improving ${lines.weakest} can make the reading healthier.`,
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
    ritual_steps: ritualSteps(palm, observed),
    deep_reading: deepReading(observed, inferred, security, identity, palm, numerology, zodiac, lines)
  };
}
