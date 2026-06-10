'use client';

import { Header } from '@/components/Header';
import { useLanguage } from '@/components/LanguageProvider';

const READ_WALLET_CODE = `POST /api/capability/read-wallet
Content-Type: application/json

{
  "wallet": "0x..."
}`;

const RESPONSE_CODE = `{
  "wallet": "0x...",
  "observed": {
    "tx_count": 248,
    "token_count": 36,
    "source": "surfai"
  },
  "omikuji": {
    "rank": "Middle Blessing",
    "rank_en": "Middle Blessing",
    "number": "OMI-4821",
    "sections": [
      { "label": "Wish / 願望", "text": "..." },
      { "label": "Business / 商売", "text": "..." }
    ]
  },
  "agent_plan": {
    "agent_posture": "Careful Risk Observer",
    "mantle_note": "Lucky research path — learning prompts only, not trade instructions.",
    "actions": [
      {
        "protocol": "Lendle",
        "strategy": "Review",
        "title": "Review Lendle safety docs after reading risk omens",
        "why": "risk=Critical — start with supply-market safety text only",
        "step": "Review Lendle docs and approval hygiene guides. Do not execute swaps from this omikuji.",
        "research_prompt": "Learn how supply markets describe pauses and user safety"
      }
    ]
  }
}`;

export function AgentGuideContent() {
  const { dict } = useLanguage();
  const { agentGuide } = dict;

  return (
    <main className="min-h-screen pb-20">
      <Header />
      <section className="mx-auto max-w-5xl px-5 pt-10">
        <p className="text-xs uppercase tracking-[0.35em] text-amber-200">{agentGuide.eyebrow}</p>
        <h1 className="mt-3 text-4xl font-black text-white sm:text-6xl">{agentGuide.title}</h1>
        <p className="mt-5 max-w-3xl text-lg leading-8 text-slate-300">{agentGuide.intro}</p>

        <div className="mt-6 rounded-3xl border border-amber-300/20 bg-amber-400/10 p-5">
          <h2 className="text-xl font-black text-amber-100">{agentGuide.flowTitle}</h2>
          <p className="mt-2 text-slate-300">{agentGuide.flowBody}</p>
          <p className="mt-2 text-sm text-slate-400">{agentGuide.flowNote}</p>
        </div>

        <GuideBlock title={agentGuide.capabilityTitle} code={READ_WALLET_CODE} />
        <GuideBlock title={agentGuide.responseTitle} code={RESPONSE_CODE} />
        <div className="mt-8 rounded-3xl border border-white/10 bg-white/5 p-5">
          <h2 className="text-2xl font-black text-white">{agentGuide.safetyTitle}</h2>
          <ul className="mt-3 space-y-2 text-slate-300">
            {agentGuide.safetyItems.map((item) => (
              <li key={item}>• {item}</li>
            ))}
          </ul>
        </div>
      </section>
    </main>
  );
}

function GuideBlock({ title, code }: { title: string; code: string }) {
  return (
    <div className="mt-8 rounded-3xl border border-white/10 bg-white/5 p-5">
      <h2 className="text-2xl font-black text-white">{title}</h2>
      <pre className="mt-4 overflow-auto rounded-2xl bg-black/40 p-4 text-sm leading-6 text-amber-100">{code}</pre>
    </div>
  );
}