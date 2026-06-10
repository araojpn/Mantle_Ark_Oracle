import type { AgentAction, AgentPlan, SecurityCheckup, WalletInferred, WalletObserved } from './types';

// Mantle DeFi protocols the agent may recommend (hackathon ecosystem fit).
const PROTOCOLS = {
  hygiene: 'Wallet Hygiene',
  merchantMoe: 'Merchant Moe',
  agni: 'Agni Finance',
  meth: 'mETH',
  bridge: 'Mantle Bridge'
} as const;

type ActionCandidate = AgentAction;

/**
 * Build up to 5 candidate Mantle DeFi actions from wallet signals.
 * Rules mirror .grok/skills/mantle-ark-omikuji/references/output-format.md
 */
function collectCandidates(
  observed: WalletObserved,
  inferred: WalletInferred,
  security: SecurityCheckup
): ActionCandidate[] {
  const candidates: ActionCandidate[] = [];
  const { level } = security;

  // High risk → hygiene first (defensive, always useful before DeFi).
  if (level === 'High' || level === 'Critical') {
    candidates.push({
      protocol: PROTOCOLS.hygiene,
      title: 'Revoke unused token approvals and avoid unknown inbound tokens',
      why: `security.level is ${level} with elevated suspicious-token signals`,
      step: 'Review approvals on a block explorer; do not interact with spam tokens or suspicious links',
      risk_note: 'Low'
    });
  }

  // Low DeFi exposure → Merchant Moe entry swap on Mantle.
  if (observed.defi_protocol_count < 2) {
    candidates.push({
      protocol: PROTOCOLS.merchantMoe,
      title: 'Small USDC→MNT swap to enter Mantle ecosystem',
      why: `defi_protocol_count=${observed.defi_protocol_count}; limited Mantle DeFi exposure detected`,
      step: 'Bridge a small test amount to Mantle, then swap USDC→MNT on Merchant Moe',
      risk_note: 'Medium'
    });
  }

  // Defensive capital profile → Agni stable LP.
  if (observed.stablecoin_ratio >= 0.5) {
    candidates.push({
      protocol: PROTOCOLS.agni,
      title: 'Provide USDC/USDT stable liquidity',
      why: `stablecoin_ratio=${observed.stablecoin_ratio} suggests a defensive capital posture`,
      step: 'Add a small allocation to a USDC/USDT pool on Agni Finance',
      risk_note: 'Medium'
    });
  }

  // Whale-like capital + manageable risk → mETH staking.
  if (observed.net_worth_usd >= 10_000 && (level === 'Low' || level === 'Medium')) {
    candidates.push({
      protocol: PROTOCOLS.meth,
      title: 'Stake a portion of ETH holdings for long-term Mantle alignment',
      why: `net_worth_usd=${observed.net_worth_usd} with manageable risk level (${level})`,
      step: 'Convert a small ETH slice to mETH via the official Mantle staking flow',
      risk_note: 'Medium'
    });
  }

  // Archetype-specific tuning (swap priority order, not duplicate protocols).
  if (inferred.archetype === 'DeFi Owl' || inferred.archetype === 'Diamond Dragon') {
    const methIdx = candidates.findIndex((c) => c.protocol === PROTOCOLS.meth);
    const agniIdx = candidates.findIndex((c) => c.protocol === PROTOCOLS.agni);
    if (methIdx > -1 && agniIdx > -1 && methIdx > agniIdx) {
      const [meth] = candidates.splice(methIdx, 1);
      candidates.splice(agniIdx, 0, meth);
    }
  }

  if (inferred.archetype === 'Airdrop Fox' || inferred.archetype === 'Meme Ape') {
    // Prefer hygiene; demote Merchant Moe after hygiene block if both present.
    const moeIdx = candidates.findIndex((c) => c.protocol === PROTOCOLS.merchantMoe);
    if (moeIdx > 0) {
      const [moe] = candidates.splice(moeIdx, 1);
      candidates.push(moe);
    }
  }

  // Fallback: Mantle Bridge when Surf may not show Mantle chain activity yet.
  candidates.push({
    protocol: PROTOCOLS.bridge,
    title: 'Move a test allocation into Mantle ecosystem',
    why: 'Mantle onchain activity may not appear in Surf yet; bridging enables ecosystem access',
    step: 'Bridge a small USDC amount to Mantle mainnet for future DeFi actions',
    risk_note: 'Low'
  });

  return candidates;
}

/** Deduplicate by protocol name, keep first occurrence. */
function uniqueByProtocol(actions: ActionCandidate[]): ActionCandidate[] {
  const seen = new Set<string>();
  return actions.filter((action) => {
    if (seen.has(action.protocol)) return false;
    seen.add(action.protocol);
    return true;
  });
}

// Pad to 3 actions when signal rules produce fewer matches (e.g. mock wallets).
const FALLBACK_ACTIONS: ActionCandidate[] = [
  {
    protocol: PROTOCOLS.merchantMoe,
    title: 'Explore Mantle via a small USDC→MNT swap',
    why: 'General Mantle ecosystem entry for wallets without strong Mantle DeFi signals',
    step: 'Bridge a small test amount to Mantle, then swap USDC→MNT on Merchant Moe',
    risk_note: 'Medium'
  },
  {
    protocol: PROTOCOLS.agni,
    title: 'Add small USDC/USDT liquidity on Agni Finance',
    why: 'Stable LP suits balanced wallets seeking Mantle-native yield exposure',
    step: 'Deposit a small USDC/USDT pair into an Agni Finance pool',
    risk_note: 'Medium'
  },
  {
    protocol: PROTOCOLS.meth,
    title: 'Research mETH staking for long-term Mantle alignment',
    why: 'mETH fits wallets with ETH exposure seeking Mantle LST participation',
    step: 'Review official mETH staking docs and start with a small allocation',
    risk_note: 'Medium'
  }
];

function ensureThreeActions(actions: ActionCandidate[]): AgentAction[] {
  const result = [...actions];
  const seen = new Set(result.map((a) => a.protocol));
  for (const fallback of FALLBACK_ACTIONS) {
    if (result.length >= 3) break;
    if (seen.has(fallback.protocol)) continue;
    result.push(fallback);
    seen.add(fallback.protocol);
  }
  return result.slice(0, 3);
}

/**
 * Public entry: returns exactly 3 agent actions for API + UI + Skill parity.
 */
export function buildAgentPlan(
  observed: WalletObserved,
  inferred: WalletInferred,
  security: SecurityCheckup
): AgentPlan {
  const actions = ensureThreeActions(uniqueByProtocol(collectCandidates(observed, inferred, security)));

  const mantleOnChain = observed.chains?.includes('mantle') ?? false;
  const mantle_note = mantleOnChain
    ? undefined
    : 'Mantle onchain activity not yet visible in Surf; actions are ecosystem-entry recommendations.';

  return { actions, mantle_note };
}