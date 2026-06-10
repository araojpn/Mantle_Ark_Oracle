import type { IdentityScan, RiskLevel, SecurityCheckup, WalletObserved } from './types';

const SPAM_KEYWORDS = [
  'airdrop', 'claim', 'reward', 'bonus', 'visit', 'voucher', 'gift', 'free', 'win',
  'prize', 'verify', 'official', 'http', 'https', '.com', '.xyz', '.io', '.app',
  'drop', 'winner', 'mint', 'redeem'
];

export function clamp(value: number, min = 0, max = 100): number {
  return Math.max(min, Math.min(max, Math.round(value)));
}

export function detectSpamName(name: string): boolean {
  const lower = name.toLowerCase();
  return SPAM_KEYWORDS.some((word) => lower.includes(word));
}

export function riskLevel(score: number): RiskLevel {
  if (score >= 81) return 'Critical';
  if (score >= 61) return 'High';
  if (score >= 31) return 'Medium';
  return 'Low';
}

function levelDiagnosis(score: number, dustScore: number, approvalScore: number): string {
  if (approvalScore >= 70) return 'Approval Fever';
  if (score >= 81) return 'Critical Airdrop Infection';
  if (score >= 61) return 'Suspicious Airdrop Rash';
  if (dustScore >= 55) return 'Dust Attack Allergy';
  if (score >= 31) return 'Mild Spam Token Exposure';
  return 'Clean Wallet Constitution';
}

export function buildSecurityCheckup(o: WalletObserved): SecurityCheckup {
  const unknown = o.unknown_inbound_count ?? 0;
  const lowValue = o.low_value_inbound_count ?? 0;
  const spamNames = o.spam_name_count ?? 0;
  const noPrice = o.no_price_token_count ?? 0;
  const repeated = o.repeated_unknown_sender_count ?? 0;
  const riskyLabels = o.risky_label_count ?? 0;
  const approvals = o.approval_risk_count ?? 0;

  const suspiciousTokenScore = clamp(
    unknown * 8 + lowValue * 5 + spamNames * 14 + noPrice * 5 + repeated * 10 + riskyLabels * 25
  );
  const dustAttackScore = clamp(lowValue * 8 + unknown * 3 + spamNames * 6);
  const targetedLikeScore = clamp(repeated * 18 + riskyLabels * 25 + Math.max(0, suspiciousTokenScore - 45) * 0.35);
  const approvalHygieneScore = clamp(approvals * 18 + riskyLabels * 10 + o.defi_protocol_count * 2);
  const hackExposureScore = clamp(
    riskyLabels * 30 + approvalHygieneScore * 0.25 + suspiciousTokenScore * 0.35 + targetedLikeScore * 0.2
  );
  const mainScore = Math.max(suspiciousTokenScore, hackExposureScore, dustAttackScore);

  const symptoms: string[] = [];
  if (unknown >= 3) symptoms.push('Multiple unknown inbound tokens were detected.');
  if (lowValue >= 3) symptoms.push('Several low-value inbound transfers suggest dust or spam exposure.');
  if (spamNames >= 1) symptoms.push('Spam-like token or NFT names were detected.');
  if (repeated >= 2) symptoms.push('Repeated inbound transfers from unknown senders were observed.');
  if (riskyLabels >= 1) symptoms.push('Public risk labels were found near this wallet activity.');
  if (approvals >= 1) symptoms.push('Approval hygiene may need review.');
  if (symptoms.length === 0) symptoms.push('No strong suspicious-token symptoms were detected from available signals.');

  return {
    suspicious_token_score: suspiciousTokenScore,
    dust_attack_score: dustAttackScore,
    targeted_like_score: targetedLikeScore,
    approval_hygiene_score: approvalHygieneScore,
    hack_exposure_score: hackExposureScore,
    level: riskLevel(mainScore),
    diagnosis_name: levelDiagnosis(suspiciousTokenScore, dustAttackScore, approvalHygieneScore),
    symptoms: symptoms.slice(0, 5),
    prescription: [
      'Do not interact with unknown tokens or NFTs.',
      'Do not visit URLs shown in token names, NFT names, or metadata.',
      'Review token approvals before signing new transactions.',
      'Use a burner wallet for new protocols and a cleaner wallet for long-term assets.',
      'Treat this as a hygiene check, not proof of a hack or targeted attack.'
    ],
    safety_note: 'This report does not prove a hack, scam, bot ownership, or targeted attack. It only summarizes public onchain risk signals.'
  };
}

export function buildIdentityScan(o: WalletObserved): IdentityScan {
  const repetitive = o.repetitive_tx_score ?? 0;
  const botLike = clamp(
    repetitive * 0.45 +
    (o.low_value_inbound_count ?? 0) * 5 +
    Math.max(0, o.tx_count - 300) * 0.05 +
    Math.max(0, 8 - o.token_count) * 3 +
    (o.days_since_last_tx <= 2 ? 8 : 0)
  );
  const whaleLike = clamp(Math.log10(o.net_worth_usd + 10) * 18 + (o.net_worth_usd > 100000 ? 18 : 0));
  const defiNative = clamp(o.defi_protocol_count * 9 + o.chain_count * 4 + o.tx_count * 0.03);
  const riskExposure = clamp(o.volatile_token_ratio * 85 + (o.spam_name_count ?? 0) * 8 + (o.risky_label_count ?? 0) * 15);
  const humanLike = clamp(100 - botLike * 0.55 + Math.min(25, o.nft_count * 2) + Math.min(20, o.wallet_age_days / 80));

  return {
    bot_like_score: botLike,
    human_like_score: humanLike,
    whale_like_score: whaleLike,
    defi_native_score: defiNative,
    risk_exposure_score: riskExposure
  };
}
