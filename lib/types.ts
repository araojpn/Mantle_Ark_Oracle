export type WalletObserved = {
  tx_count: number;
  wallet_age_days: number;
  token_count: number;
  nft_count: number;
  stablecoin_ratio: number;
  volatile_token_ratio: number;
  defi_protocol_count: number;
  chain_count: number;
  days_since_last_tx: number;
  net_worth_usd: number;
};

export type WalletInferred = {
  archetype: Archetype;
  animal: string;
  element: string;
  level: number;
  risk_score: number;
  activity_score: number;
  summary: string;
  strengths: string[];
  weaknesses: string[];
};

export type WalletDiagnosis = {
  wallet: string;
  observed: WalletObserved;
  inferred: WalletInferred;
  evidence: string[];
  share_url: string;
  safety: {
    disclaimer: string;
  };
};

export type Archetype =
  | 'Airdrop Fox'
  | 'DeFi Owl'
  | 'Meme Ape'
  | 'Stable Turtle'
  | 'Diamond Dragon';

export type CompatibilityResult = {
  wallet_a: WalletDiagnosis;
  wallet_b: WalletDiagnosis;
  score: number;
  relationship: string;
  summary: string;
  evidence: string[];
  safety: {
    disclaimer: string;
  };
};
