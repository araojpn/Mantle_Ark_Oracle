export type RiskLevel = 'Low' | 'Medium' | 'High' | 'Critical';
export type FortuneRank =
  | 'Great Blessing'
  | 'Blessing'
  | 'Middle Blessing'
  | 'Small Blessing'
  | 'Future Blessing'
  | 'Caution'
  | 'Great Caution';
export type ElementStrength = 'Strong' | 'Medium' | 'Weak';

export type WalletObserved = {
  tx_count: number;
  token_count: number;
  nft_count: number;
  stablecoin_ratio: number;
  volatile_token_ratio: number;
  defi_protocol_count: number;
  chain_count: number;
  days_since_last_tx: number;
  net_worth_usd: number;
  source?: 'surfai' | 'mock-fallback';
  chains?: string[];
  unknown_inbound_count?: number;
  low_value_inbound_count?: number;
  spam_name_count?: number;
  no_price_token_count?: number;
  repeated_unknown_sender_count?: number;
  risky_label_count?: number;
  approval_risk_count?: number;
  repetitive_tx_score?: number;
};

export type SecurityCheckup = {
  suspicious_token_score: number;
  dust_attack_score: number;
  targeted_like_score: number;
  approval_hygiene_score: number;
  hack_exposure_score: number;
  level: RiskLevel;
  diagnosis_name: string;
  symptoms: string[];
  prescription: string[];
  safety_note: string;
};

export type IdentityScan = {
  bot_like_score: number;
  human_like_score: number;
  whale_like_score: number;
  defi_native_score: number;
  risk_exposure_score: number;
};

export type Archetype =
  | 'Airdrop Fox'
  | 'DeFi Owl'
  | 'Meme Ape'
  | 'Stable Turtle'
  | 'Diamond Dragon'
  | 'NFT Cat'
  | 'Ghost Wallet';

export type WalletInferred = {
  archetype: Archetype;
  animal: string;
  element: string;
  level: number;
  risk_score: number;
  activity_score: number;
  health_score: number;
  doctor_note: string;
  summary: string;
  strengths: string[];
  weaknesses: string[];
};

export type Numerology = {
  wallet_number: number;
  type: string;
  message: string;
  source: 'wallet_address_hex';
};

export type FiveElements = {
  wood: ElementStrength;
  fire: ElementStrength;
  earth: ElementStrength;
  metal: ElementStrength;
  water: ElementStrength;
  message: string;
};

export type PalmReading = {
  wealth_line: number;
  adventure_line: number;
  protection_line: number;
  defi_wisdom_line: number;
  nft_sense_line: number;
  misfortune_line: number;
};

export type Omens = {
  suspicious_token_exposure: RiskLevel;
  dust_attack_symptoms: 'Detected' | 'Not detected';
  bot_like_activity: RiskLevel;
  hack_exposure_risk: RiskLevel;
  targeted_like_exposure: RiskLevel;
};

export type OmikujiSection = {
  label: string;
  text: string;
};

export type Omikuji = {
  rank: FortuneRank;
  rank_en: string;
  number: string;
  fortune_title: string;
  wallet_spirit: string;
  this_month: string;
  next_month: string;
  overall: string;
  blessing: string;
  caution: string;
  trading_luck: number;
  defi_luck: number;
  growth_luck: number;
  protection_luck: number;
  misfortune_luck: number;
  nft_luck: number;
  lucky_action: string;
  golden_words: string;
  oracle_message: string;
  sections: OmikujiSection[];
  ritual_steps: string[];
  deep_reading: string[];
};

export type AgentActionRisk = 'Low' | 'Medium' | 'High';

export type AgentAction = {
  protocol: string;
  strategy: string;
  title: string;
  why: string;
  step: string;
  allocation_hint: string;
  risk_note: AgentActionRisk;
};

export type AgentPlan = {
  actions: AgentAction[];
  agent_posture: string;
  mantle_note?: string;
};

export type WalletDiagnosis = {
  wallet: string;
  observed: WalletObserved;
  inferred: WalletInferred;
  identity_scan: IdentityScan;
  security: SecurityCheckup;
  omikuji: Omikuji;
  numerology: Numerology;
  five_elements: FiveElements;
  palm: PalmReading;
  omens: Omens;
  evidence: string[];
  agent_plan: AgentPlan;
  share_url: string;
  safety: {
    disclaimer: string;
  };
};

export type CompatibilityResult = {
  wallet_a: WalletDiagnosis;
  wallet_b: WalletDiagnosis;
  score: number;
  rank: FortuneRank;
  rank_en: string;
  relationship: string;
  pair_diagnosis: string;
  summary: string;
  resonance_line: string;
  conflict_line: string;
  this_month: string;
  next_month: string;
  golden_words: string;
  evidence: string[];
  safety: {
    disclaimer: string;
  };
};
