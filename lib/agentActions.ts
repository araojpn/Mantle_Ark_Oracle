import type { AgentAction, AgentPlan, SecurityCheckup, WalletInferred, WalletObserved } from './types';

const PROTOCOLS = {
  merchantMoe: 'Merchant Moe',
  agni: 'Agni Finance',
  meth: 'mETH',
  lendle: 'Lendle',
  init: 'INIT Capital'
} as const;

const LEARN_FOOTER = 'No execution from this omikuji — read docs only.';

export type AgentPosture =
  | 'Curious DeFi Reader'
  | 'Stable Flow Observer'
  | 'Ecosystem Explorer'
  | 'Deep Wallet Scholar'
  | 'Careful Risk Observer';

type StrategyTemplate = Omit<AgentAction, 'why'> & { whyTemplate: string };

function detectPosture(
  observed: WalletObserved,
  inferred: WalletInferred,
  security: SecurityCheckup
): AgentPosture {
  if (security.level === 'Critical' || security.level === 'High') {
    return 'Careful Risk Observer';
  }
  if (inferred.archetype === 'Diamond Dragon' || observed.net_worth_usd >= 50_000) {
    return 'Deep Wallet Scholar';
  }
  if (inferred.archetype === 'DeFi Owl' || observed.defi_protocol_count >= 4) {
    return 'Curious DeFi Reader';
  }
  if (observed.stablecoin_ratio >= 0.55 || inferred.archetype === 'Stable Turtle') {
    return 'Stable Flow Observer';
  }
  return 'Ecosystem Explorer';
}

function personalize(template: StrategyTemplate, observed: WalletObserved, security: SecurityCheckup): AgentAction {
  const learnPrefix =
    security.level === 'High' || security.level === 'Critical'
      ? 'Review wallet hygiene guides and approval safety notes first. '
      : '';

  return {
    protocol: template.protocol,
    strategy: template.strategy,
    title: template.title,
    why: template.whyTemplate
      .replace('{defi_count}', String(observed.defi_protocol_count))
      .replace('{stable_ratio}', String(observed.stablecoin_ratio))
      .replace('{risk}', security.level),
    step: `${learnPrefix}${template.step}. ${LEARN_FOOTER}`,
    research_prompt: template.research_prompt
  };
}

/** Learning-path templates — observation and docs only, never execution instructions. */
const PLAYBOOKS: Record<AgentPosture, StrategyTemplate[]> = {
  'Curious DeFi Reader': [
    {
      protocol: PROTOCOLS.agni,
      strategy: 'Explore',
      title: 'Explore how Agni Finance explains Mantle liquidity pools',
      whyTemplate: 'defi_protocol_count={defi_count} suggests you may enjoy reading how Mantle DEX pools are documented',
      step: 'Read Agni Finance docs on pool types, fees, and risk labels',
      research_prompt: 'Compare pool docs, fee flow diagrams, and official FAQ pages'
    },
    {
      protocol: PROTOCOLS.merchantMoe,
      strategy: 'Observe',
      title: 'Observe Merchant Moe as a Mantle-native DEX map',
      whyTemplate: 'Merchant Moe is a common Mantle entry point to study before any real action elsewhere',
      step: 'Browse Merchant Moe docs and token route pages without connecting a wallet',
      research_prompt: 'Note supported pairs, bridge notes, and ecosystem links'
    },
    {
      protocol: PROTOCOLS.meth,
      strategy: 'Learn',
      title: 'Learn the mETH staking story on Mantle',
      whyTemplate: 'mETH is core Mantle lore — useful context for any wallet reading',
      step: 'Review official mETH docs, restaking overview, and risk disclosures',
      research_prompt: 'Focus on how LST yield is described in official docs — no sizing or execution'
    }
  ],
  'Stable Flow Observer': [
    {
      protocol: PROTOCOLS.agni,
      strategy: 'Compare',
      title: 'Compare Agni stable-pool docs with other Mantle guides',
      whyTemplate: 'stablecoin_ratio={stable_ratio} fits a calm reading path focused on stable-flow mechanics',
      step: 'Read Agni USDC/USDT pool documentation and compare wording with Mantle ecosystem primers',
      research_prompt: 'Look for IL explanations, reward token notes, and audit links'
    },
    {
      protocol: PROTOCOLS.lendle,
      strategy: 'Review',
      title: 'Review Lendle money-market docs on Mantle',
      whyTemplate: 'Stable-heavy wallets often start learning from lending market structure',
      step: 'Review Lendle supply-market docs, oracle notes, and safety sections',
      research_prompt: 'Learn supply vs borrow mechanics from docs only'
    },
    {
      protocol: PROTOCOLS.meth,
      strategy: 'Learn',
      title: 'Learn how mETH fits beside stable-flow reading',
      whyTemplate: 'A short mETH doc pass rounds out Mantle stable + ETH context',
      step: 'Read mETH overview pages and how Mantle describes ETH restaking',
      research_prompt: 'Treat mETH as study material, not a trading cue'
    }
  ],
  'Ecosystem Explorer': [
    {
      protocol: PROTOCOLS.merchantMoe,
      strategy: 'Explore',
      title: 'Explore Merchant Moe ecosystem pages like a travel map',
      whyTemplate: 'defi_protocol_count={defi_count} is still growing — map reading helps before deeper study',
      step: 'Explore Merchant Moe docs, blog posts, and pair listings as a Mantle tour',
      research_prompt: 'Collect three facts: native pairs, bridge hints, community links'
    },
    {
      protocol: PROTOCOLS.agni,
      strategy: 'Observe',
      title: 'Observe Agni farm docs without touching rewards UI',
      whyTemplate: 'Agni farm pages are good reading for how Mantle yield is explained publicly',
      step: 'Observe Agni farm documentation and reward-token descriptions from the docs sidebar',
      research_prompt: 'Compare how farms describe reward tokens and lock periods'
    },
    {
      protocol: PROTOCOLS.init,
      strategy: 'Review',
      title: 'Review INIT Capital docs for Mantle leverage vocabulary',
      whyTemplate: 'risk={risk} is manageable for doc review — learn the words before any future study',
      step: 'Review INIT Capital risk pages, LTV glossary, and liquidation explainers',
      research_prompt: 'Learn terms only; do not plan trades from this omikuji'
    }
  ],
  'Deep Wallet Scholar': [
    {
      protocol: PROTOCOLS.meth,
      strategy: 'Learn',
      title: 'Learn mETH as Mantle LST chapter one',
      whyTemplate: 'Large-wallet readings often start with how Mantle explains long-horizon ETH products',
      step: 'Study mETH docs, FAQs, and how Mantle frames restaking risk',
      research_prompt: 'Summarize in your own notes — no sizing, no execution'
    },
    {
      protocol: PROTOCOLS.agni,
      strategy: 'Compare',
      title: 'Compare Agni concentrated liquidity pool docs with standard pool guides',
      whyTemplate: 'Advanced readers can compare how concentrated liquidity is explained on Mantle',
      step: 'Compare Agni concentrated liquidity docs against their standard pool guides',
      research_prompt: 'Focus on range, impermanent-loss, and fee language in docs — research first, no execution'
    },
    {
      protocol: PROTOCOLS.lendle,
      strategy: 'Review',
      title: 'Review Lendle reserve and oracle documentation',
      whyTemplate: 'Scholar path balances volatile reading with money-market fundamentals',
      step: 'Review Lendle reserve factors, oracle notes, and market pause policies',
      research_prompt: 'Read safety sections and incident response pages if published'
    }
  ],
  'Careful Risk Observer': [
    {
      protocol: PROTOCOLS.lendle,
      strategy: 'Review',
      title: 'Review Lendle safety docs after reading risk omens',
      whyTemplate: 'risk={risk} with spam exposure — start with supply-market safety text only',
      step: 'Review Lendle docs, risk omens on this card, and approval hygiene guides together',
      research_prompt: 'Learn how supply markets describe pauses, oracles, and user safety'
    },
    {
      protocol: PROTOCOLS.merchantMoe,
      strategy: 'Observe',
      title: 'Observe Merchant Moe docs without trading prompts',
      whyTemplate: 'After risk omens, observation beats action — map the DEX in read-only mode',
      step: 'Observe Merchant Moe documentation and pair pages; ignore any urge to connect a wallet today',
      research_prompt: 'Note ecosystem layout only — no routes, no sizes'
    },
    {
      protocol: PROTOCOLS.agni,
      strategy: 'Compare',
      title: 'Compare Agni stable-pool docs with Mantle security primers',
      whyTemplate: 'Stable docs are gentler reading while risk symptoms are elevated',
      step: 'Compare Agni USDC/USDT docs with Mantle wallet-safety primers from official sources',
      research_prompt: 'Review Lendle, Merchant Moe, and Agni docs together — study only'
    }
  ]
};

export function buildAgentPlan(
  observed: WalletObserved,
  inferred: WalletInferred,
  security: SecurityCheckup
): AgentPlan {
  const agent_posture = detectPosture(observed, inferred, security);
  const actions = PLAYBOOKS[agent_posture].map((t) => personalize(t, observed, security));

  const mantleOnChain = observed.chains?.includes('mantle') ?? false;
  const mantle_note = mantleOnChain
    ? `Lucky research path: ${agent_posture}. Mantle activity was observed — these are learning prompts, not trade instructions.`
    : `Lucky research path: ${agent_posture}. Mantle activity may be off-Surf — use docs and observation only.`;

  return { actions, agent_posture, mantle_note };
}