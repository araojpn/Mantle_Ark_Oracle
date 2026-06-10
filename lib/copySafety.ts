import type { AgentAction, AgentPlan } from './types';

const REPLACEMENTS: Array<{ pattern: RegExp; replacement: string }> = [
  { pattern: /Mantle DeFi Agent Plan/gi, replacement: 'Mantle DeFi Lucky Research Path' },
  { pattern: /Mantle DeFi Propose/gi, replacement: 'Mantle DeFi Research' },
  {
    pattern: /Building Agni LP, Merchant Moe, Lendle, and mETH strategies/gi,
    replacement: 'Preparing Mantle DeFi learning prompts from public docs and wallet risk omens'
  },
  { pattern: /Building Agni LP/gi, replacement: 'Preparing Mantle DeFi learning prompts' },
  { pattern: /Diagnosis Critical Airdrop Infection/gi, replacement: 'Risk Omen: Suspicious Airdrop Rash' },
  { pattern: /Critical Airdrop Infection/gi, replacement: 'Suspicious Airdrop Rash' },
  { pattern: /Airdrop Infection/gi, replacement: 'Suspicious Airdrop Rash' },
  { pattern: /\bInfection\b/gi, replacement: 'Rash' },
  { pattern: /\bAllocation\b/gi, replacement: 'Research Focus' },
  { pattern: /LP position/gi, replacement: 'LP risk research' },
  { pattern: /take profit/gi, replacement: 'risk concept study' },
  { pattern: /Diagnosis Critical/gi, replacement: 'Risk Omen' },
  { pattern: /This wallet is hacked/gi, replacement: 'Hack exposure signals were observed' },
  { pattern: /This wallet is a bot/gi, replacement: 'Bot-like rhythm signals were observed' },
  { pattern: /This wallet is a scammer/gi, replacement: 'Suspicious token exposure signals were observed' },
  { pattern: /Swap ([A-Za-z0-9→\s]+) to MNT/gi, replacement: 'Observe swap routes in $1 documentation' },
  { pattern: /\bhold MNT\b/gi, replacement: 'study holding behavior on Mantle' },
  { pattern: /\brebalance\b/gi, replacement: 'research path' },
  { pattern: /\bposition\b/gi, replacement: 'concept' },
  { pattern: /5[–-]8\s*%/g, replacement: '' },
  { pattern: /3[–-]5\s*%/g, replacement: '' },
  { pattern: /5[–-]10\s*%/g, replacement: '' },
  { pattern: /Swap a single USDC tranche to MNT/gi, replacement: 'Observe Merchant Moe route documentation' },
  { pattern: /hold MNT 2 weeks/gi, replacement: 'read Mantle ecosystem docs first' },
  { pattern: /add USDC\/USDT LP/gi, replacement: 'compare Agni stable-pool documentation' },
  { pattern: /LP on Agni/gi, replacement: 'Agni documentation research' },
  { pattern: /\brebalancer\b/gi, replacement: 'documentation comparison' },
  { pattern: /Security Critical/gi, replacement: 'Security Omen: Critical' },
  { pattern: /Great Curse/gi, replacement: 'Great Caution' },
  { pattern: /\bCurse\b/gi, replacement: 'Caution' },
  { pattern: /small USDC→MNT swap/gi, replacement: 'read Merchant Moe route documentation' },
  { pattern: /USDC→MNT swap/gi, replacement: 'route documentation study' },
  { pattern: /swap USDC→MNT/gi, replacement: 'read route documentation' }
];

export function sanitizeText(value: string): string {
  let text = value;
  for (const { pattern, replacement } of REPLACEMENTS) {
    text = text.replace(pattern, replacement);
  }
  return text.replace(/\s{2,}/g, ' ').trim();
}

export function sanitizeAgentAction(action: AgentAction): AgentAction {
  return {
    protocol: action.protocol,
    strategy: action.strategy,
    title: sanitizeText(action.title),
    why: sanitizeText(action.why),
    step: sanitizeText(action.step),
    research_prompt: sanitizeText(action.research_prompt)
  };
}

export function sanitizeAgentPlan(plan: AgentPlan): AgentPlan {
  return {
    agent_posture: sanitizeText(plan.agent_posture),
    mantle_note: plan.mantle_note ? sanitizeText(plan.mantle_note) : plan.mantle_note,
    actions: plan.actions.map(sanitizeAgentAction)
  };
}

export function formatSecurityOmen(level: string): string {
  return `Security Omen: ${sanitizeText(level)}`;
}

export function formatRiskOmen(name: string): string {
  const cleaned = sanitizeText(name);
  if (cleaned.startsWith('Risk Omen:')) return cleaned;
  return `Risk Omen: ${cleaned}`;
}