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
  '大吉': 'Great Blessing',
  '中吉': 'Middle Blessing',
  '小吉': 'Small Blessing',
  '吉': 'Blessing',
  '末吉': 'Future Blessing',
  '凶': 'Curse',
  '大凶': 'Great Curse'
};

const ZODIAC = [
  { sign: '山羊座', sign_en: 'Capricorn', type: 'Yield Builder', from: [12, 22], to: [1, 19] },
  { sign: '水瓶座', sign_en: 'Aquarius', type: 'Protocol Experimenter', from: [1, 20], to: [2, 18] },
  { sign: '魚座', sign_en: 'Pisces', type: 'NFT Dreamer', from: [2, 19], to: [3, 20] },
  { sign: '牡羊座', sign_en: 'Aries', type: 'Fast Swapper', from: [3, 21], to: [4, 19] },
  { sign: '牡牛座', sign_en: 'Taurus', type: 'HODL Guardian', from: [4, 20], to: [5, 20] },
  { sign: '双子座', sign_en: 'Gemini', type: 'Multi-chain Wanderer', from: [5, 21], to: [6, 21] },
  { sign: '蟹座', sign_en: 'Cancer', type: 'Stablecoin Keeper', from: [6, 22], to: [7, 22] },
  { sign: '獅子座', sign_en: 'Leo', type: 'Whale Aura', from: [7, 23], to: [8, 22] },
  { sign: '乙女座', sign_en: 'Virgo', type: 'Risk Checker', from: [8, 23], to: [9, 22] },
  { sign: '天秤座', sign_en: 'Libra', type: 'Liquidity Balancer', from: [9, 23], to: [10, 23] },
  { sign: '蠍座', sign_en: 'Scorpio', type: 'Degen Hunter', from: [10, 24], to: [11, 22] },
  { sign: '射手座', sign_en: 'Sagittarius', type: 'Airdrop Explorer', from: [11, 23], to: [12, 21] }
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
  if (score >= 81) return '大吉';
  if (score >= 66) return '中吉';
  if (score >= 51) return '小吉';
  if (score >= 36) return '吉';
  if (score >= 21) return '末吉';
  if (score >= 11) return '凶';
  return '大凶';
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
    1: { type: 'Pioneer', message: '先駆者の数。新しいプロトコルや初期の流れに縁があります。' },
    2: { type: 'Connector', message: '調停者の数。複数のチェーンや人との接点をつなぐ運があります。' },
    3: { type: 'Creator', message: '表現者の数。NFTやコミュニティ文化との相性が出やすい宿命です。' },
    4: { type: 'Builder', message: '構築者の数。継続、積み上げ、長期運用と相性があります。' },
    5: { type: 'Explorer', message: '冒険者の数。未知のトークンや新しい機会を見つける力があります。' },
    6: { type: 'Guardian', message: '守護者の数。安全性、分散、安定運を整えるほど吉が増します。' },
    7: { type: 'Analyst', message: '研究者の数。DeFiやプロトコル理解を深めるほど運が開きます。' },
    8: { type: 'Whale', message: '支配者の数。財運線が太くなりやすい一方、集中リスクに注意です。' },
    9: { type: 'Oracle', message: '神託者の数。市場の空気や物語を読む直感に縁があります。' }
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
    message: `${z.sign}の${z.type}型。オンチェーン上では「${z.type}」の気配をまといます。`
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
    ['木', woodScore], ['火', fireScore], ['土', earthScore], ['金', metalScore], ['水', waterScore]
  ].sort((a, b) => Number(b[1]) - Number(a[1]))[0][0];

  return {
    wood: strength(woodScore),
    fire: strength(fireScore),
    earth: strength(earthScore),
    metal: strength(metalScore),
    water: strength(waterScore),
    message: `${strongest}の気が強めです。ウォレットの行動傾向では、${strongest}に対応するオンチェーン運が表に出ています。`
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
    ['財運線', palm.wealth_line],
    ['冒険線', palm.adventure_line],
    ['守護線', palm.protection_line],
    ['DeFi知能線', palm.defi_wisdom_line],
    ['NFT感性線', palm.nft_sense_line],
    ['厄災線', palm.misfortune_line]
  ].sort((a, b) => Number(b[1]) - Number(a[1]));
  return { strongest: String(lines[0][0]), weakest: String(lines[lines.length - 1][0]) };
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

  const thisMonth = `${lines.strongest}が強く、${inferred.archetype}としての流れが出ています。${rank}の月ですが、厄災線が濃い場合は知らないトークンに触れないほど吉です。`;
  const nextMonthRank = rankFromScore(nextScore);
  const nextMonth = `来月は${nextMonthRank}の気配。${zodiac.type}の星回りが強まり、${palm.protection_line < 45 ? '守護運を整えるほど運が開きます。' : '今の良い習慣を保つほど運が安定します。'}`;

  const luckyAction = palm.misfortune_line >= 60
    ? '知らないトークンやNFTのURLには触れず、Mantle DeFiの流れを観察すると吉。署名の前には一呼吸。'
    : 'Mantle DeFiやmETH周辺の動きを学び、オンチェーン知能線を磨くと吉。無理な取引より観察が開運です。';

  return {
    rank,
    rank_en: RANK_EN[rank],
    number: `OMI-${String(hashString(`${wallet}:${monthKey(0)}:omikuji`) % 10000).padStart(4, '0')}`,
    this_month: thisMonth,
    next_month: nextMonth,
    overall: `${numerology.type}の運命数と${zodiac.type}の星回りを持つウォレットです。${lines.strongest}が運を動かし、${lines.weakest}を整えるほど吉に転じます。`,
    trading_luck: trading,
    defi_luck: defi,
    growth_luck: growth,
    protection_luck: protection,
    misfortune_luck: misfortune,
    nft_luck: nft,
    lucky_action: luckyAction,
    golden_words: palm.misfortune_line >= 60 ? '触らぬトークンに祟りなし。署名の前には一呼吸。' : '動く者に幸運は宿る。ただし、手相は日々の署名で変わる。',
    oracle_message: `あなたのトランザクションはオンチェーン手相のように刻まれています。${lines.strongest}を活かし、${lines.weakest}を整えると運気は上向きます。`
  };
}
