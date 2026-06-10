import type { AgentAction, AgentPlan, SecurityCheckup, WalletInferred, WalletObserved } from './types';

const PROTOCOLS = {
  merchantMoe: 'Merchant Moe',
  agni: 'Agni Finance',
  meth: 'mETH',
  lendle: 'Lendle',
  init: 'INIT Capital'
} as const;

export type AgentPosture =
  | 'DeFi Native Yield'
  | 'Stable Yield Allocator'
  | 'Growth Explorer'
  | 'Whale Compounder'
  | 'Risk-Aware Rebalancer';

type StrategyTemplate = Omit<AgentAction, 'why'> & { whyTemplate: string };

/** Map wallet signals to an agent posture label shown in UI. */
function detectPosture(
  observed: WalletObserved,
  inferred: WalletInferred,
  security: SecurityCheckup
): AgentPosture {
  // Elevated risk overrides whale signals — agent still proposes DeFi, but via recovery playbook.
  if (security.level === 'Critical' || security.level === 'High') {
    return 'Risk-Aware Rebalancer';
  }
  if (inferred.archetype === 'Diamond Dragon' || observed.net_worth_usd >= 50_000) {
    return 'Whale Compounder';
  }
  if (inferred.archetype === 'DeFi Owl' || observed.defi_protocol_count >= 4) {
    return 'DeFi Native Yield';
  }
  if (observed.stablecoin_ratio >= 0.55 || inferred.archetype === 'Stable Turtle') {
    return 'Stable Yield Allocator';
  }
  if (inferred.archetype === 'Meme Ape' || inferred.archetype === 'Airdrop Fox') {
    return 'Growth Explorer';
  }
  return 'Growth Explorer';
}

/** Fill strategy templates with wallet-specific context. */
function personalize(template: StrategyTemplate, observed: WalletObserved, security: SecurityCheckup): AgentAction {
  const hygienePrefix =
    security.level === 'High' || security.level === 'Critical'
      ? 'After revoking stale approvals, '
      : '';

  return {
    protocol: template.protocol,
    strategy: template.strategy,
    title: template.title,
    why: template.whyTemplate
      .replace('{defi_count}', String(observed.defi_protocol_count))
      .replace('{stable_ratio}', String(observed.stablecoin_ratio))
      .replace('{net_worth}', String(observed.net_worth_usd))
      .replace('{risk}', security.level),
    step: `${hygienePrefix}${template.step}`,
    allocation_hint: template.allocation_hint,
    risk_note: template.risk_note
  };
}

/** Posture-specific Mantle DeFi playbooks — concrete pools and yield paths. */
const PLAYBOOKS: Record<AgentPosture, StrategyTemplate[]> = {
  'DeFi Native Yield': [
    {
      protocol: PROTOCOLS.agni,
      strategy: 'Volatile LP',
      title: 'Deploy into Agni MNT/ETH pool for swap-fee yield',
      whyTemplate: 'defi_protocol_count={defi_count} signals protocol literacy; MNT/ETH LP fits active DeFi wallets on Mantle',
      step: 'Bridge to Mantle, add balanced MNT+ETH liquidity on Agni Finance MNT/ETH pool, monitor IL vs fee APR',
      allocation_hint: '10–15% of Mantle allocation',
      risk_note: 'Medium'
    },
    {
      protocol: PROTOCOLS.merchantMoe,
      strategy: 'DEX Routing',
      title: 'Route recurring swaps through Merchant Moe MNT/USDC',
      whyTemplate: 'Merchant Moe is Mantle-native DEX; routing size-limited swaps builds ecosystem footprint without overexposure',
      step: 'Set a weekly USDC→MNT DCA via Merchant Moe, pair with limit-style small clips instead of one large market buy',
      allocation_hint: '3–5% per clip, max 15%/month',
      risk_note: 'Medium'
    },
    {
      protocol: PROTOCOLS.meth,
      strategy: 'LST Yield',
      title: 'Stack mETH LST yield under Mantle restaking narrative',
      whyTemplate: 'net_worth_usd={net_worth} supports a core mETH position for Mantle-aligned ETH yield',
      step: 'Convert a core ETH slice to mETH, hold for LST yield + Mantle ecosystem alignment; avoid looping on first entry',
      allocation_hint: '20–30% of ETH holdings',
      risk_note: 'Medium'
    }
  ],
  'Stable Yield Allocator': [
    {
      protocol: PROTOCOLS.agni,
      strategy: 'Stable LP',
      title: 'Farm USDC/USDT stable pool on Agni Finance',
      whyTemplate: 'stablecoin_ratio={stable_ratio} favors low-volatility LP; Agni stable pools are the primary Mantle stable yield lane',
      step: 'Bridge USDC to Mantle, deposit USDC/USDT into Agni stable pool, compound rewards weekly',
      allocation_hint: '15–25% of stable holdings',
      risk_note: 'Low'
    },
    {
      protocol: PROTOCOLS.lendle,
      strategy: 'Lending Supply',
      title: 'Supply USDC on Lendle for base lending yield',
      whyTemplate: 'Stable-heavy wallets benefit from lending supply before volatile LP; Lendle is a core Mantle money market',
      step: 'Supply USDC on Lendle, keep borrow disabled, use supply APY as baseline Mantle yield floor',
      allocation_hint: '10–20% of stables',
      risk_note: 'Low'
    },
    {
      protocol: PROTOCOLS.meth,
      strategy: 'LST Sleeve',
      title: 'Add mETH as ETH yield sleeve alongside stables',
      whyTemplate: 'Balanced allocator can pair stable yield with mETH LST for Mantle-native ETH exposure',
      step: 'Allocate a minority ETH slice to mETH while keeping majority in stable yield lanes',
      allocation_hint: '10–15% of ETH sleeve',
      risk_note: 'Medium'
    }
  ],
  'Growth Explorer': [
    {
      protocol: PROTOCOLS.merchantMoe,
      strategy: 'Ecosystem Entry',
      title: 'Open Mantle position via Merchant Moe MNT/USDC LP',
      whyTemplate: 'defi_protocol_count={defi_count} is low; Merchant Moe LP is the fastest Mantle-native growth entry',
      step: 'Bridge USDC, swap 40% to MNT on Merchant Moe, add remaining USDC+MNT as MNT/USDC LP',
      allocation_hint: '8–12% of portfolio',
      risk_note: 'Medium'
    },
    {
      protocol: PROTOCOLS.agni,
      strategy: 'Farm Boost',
      title: 'Stake Agni LP tokens for boosted farm rewards',
      whyTemplate: 'Explorer wallets can accept medium risk; Agni farms amplify LP positions on Mantle',
      step: 'After creating Agni MNT/USDC LP, stake LP tokens in the matching farm and track reward token exposure',
      allocation_hint: '5–10% incremental on top of LP',
      risk_note: 'Medium'
    },
    {
      protocol: PROTOCOLS.init,
      strategy: 'Leveraged Loop (capped)',
      title: 'Test INIT Capital ETH supply with conservative LTV',
      whyTemplate: 'Growth posture with risk={risk} can trial Mantle leverage infra at small size after LP base is set',
      step: 'Supply ETH on INIT Capital at low LTV (<40%), do not loop on first entry; use only as yield experiment',
      allocation_hint: '3–5% of ETH, no looping',
      risk_note: 'High'
    }
  ],
  'Whale Compounder': [
    {
      protocol: PROTOCOLS.meth,
      strategy: 'Core LST',
      title: 'Anchor portfolio with mETH as Mantle LST core',
      whyTemplate: 'net_worth_usd={net_worth} supports a core mETH sleeve for long-horizon Mantle alignment',
      step: 'Move core ETH exposure to mETH, treat as hold+compound base layer before satellite DeFi positions',
      allocation_hint: '30–40% of ETH holdings',
      risk_note: 'Medium'
    },
    {
      protocol: PROTOCOLS.agni,
      strategy: 'Concentrated LP',
      title: 'Run Agni MNT/ETH concentrated LP for fee capture',
      whyTemplate: 'Whale-like capital can absorb IL risk; concentrated LP on Mantle DEX captures swap volume',
      step: 'Deploy balanced MNT/ETH into Agni concentrated range; rebalance when price exits range',
      allocation_hint: '10–15% of Mantle sleeve',
      risk_note: 'High'
    },
    {
      protocol: PROTOCOLS.lendle,
      strategy: 'Stable Carry',
      title: 'Park stable reserves on Lendle while DeFi sleeves run',
      whyTemplate: 'Large wallets need a stable yield floor; Lendle supply offsets risk from volatile LP sleeves',
      step: 'Supply excess USDC/USDT on Lendle; keep 3-month liquidity reserve outside DeFi',
      allocation_hint: '20% of stable reserves',
      risk_note: 'Low'
    }
  ],
  'Risk-Aware Rebalancer': [
    {
      protocol: PROTOCOLS.lendle,
      strategy: 'Safe Supply',
      title: 'Rebuild Mantle exposure via Lendle USDC supply only',
      whyTemplate: 'risk={risk} with spam exposure — start with supply-only lending before any LP or leverage',
      step: 'Revoke risky approvals first, then supply USDC on Lendle with borrowing disabled',
      allocation_hint: '5–8% of stables',
      risk_note: 'Low'
    },
    {
      protocol: PROTOCOLS.merchantMoe,
      strategy: 'Measured Entry',
      title: 'Single-sided USDC→MNT swap then hold (no LP yet)',
      whyTemplate: 'After hygiene reset, a measured MNT position signals Mantle participation without IL risk',
      step: 'Swap a single USDC tranche to MNT on Merchant Moe; hold MNT 2 weeks before considering LP',
      allocation_hint: '3–5% one-time',
      risk_note: 'Medium'
    },
    {
      protocol: PROTOCOLS.agni,
      strategy: 'Stable LP (delayed)',
      title: 'Enter Agni USDC/USDT only after 14-day clean signing period',
      whyTemplate: 'Stable LP is the first yield step after risk symptoms cool down; avoids volatile IL while rebuilding',
      step: 'Wait 14 days with no suspicious token interactions, then add USDC/USDT LP on Agni Finance',
      allocation_hint: '5–10% of stables after cooldown',
      risk_note: 'Medium'
    }
  ]
};

/**
 * Build exactly 3 proactive Mantle DeFi actions tuned to wallet signals.
 */
export function buildAgentPlan(
  observed: WalletObserved,
  inferred: WalletInferred,
  security: SecurityCheckup
): AgentPlan {
  const agent_posture = detectPosture(observed, inferred, security);
  const templates = PLAYBOOKS[agent_posture];
  const actions = templates.map((t) => personalize(t, observed, security));

  const mantleOnChain = observed.chains?.includes('mantle') ?? false;
  const mantle_note = mantleOnChain
    ? `Agent posture: ${agent_posture}. Mantle onchain activity detected — strategies target live Mantle positions.`
    : `Agent posture: ${agent_posture}. Mantle positions not visible in Surf yet — strategies assume Mantle bridge + deploy path.`;

  return { actions, agent_posture, mantle_note };
}