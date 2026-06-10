import { Header } from '@/components/Header';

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

const COMPAT_CODE = `POST /api/capability/compatibility
Content-Type: application/json

{
  "wallet_a": "0x...",
  "wallet_b": "0x..."
}`;

export default function AgentGuidePage() {
  return (
    <main className="min-h-screen pb-20">
      <Header />
      <section className="mx-auto max-w-5xl px-5 pt-10">
        <p className="text-xs uppercase tracking-[0.35em] text-amber-200">Agent Guide</p>
        <h1 className="mt-3 text-4xl font-black text-white sm:text-6xl">Mantle Ark Omikuji Capability</h1>
        <p className="mt-5 max-w-3xl text-lg leading-8 text-slate-300">
          Mantle Ark Omikuji is an AI omikuji agent that analyzes a public wallet with SurfAI, reads risk omens,
          draws a Japanese fortune, and returns Mantle DeFi <strong>lucky research paths</strong> — learning prompts only.
        </p>

        <div className="mt-6 rounded-3xl border border-amber-300/20 bg-amber-400/10 p-5">
          <h2 className="text-xl font-black text-amber-100">Omikuji flow</h2>
          <p className="mt-2 text-slate-300">SurfAI Analyze → Risk Omens → Omikuji Draw → Mantle DeFi Research</p>
          <p className="mt-2 text-sm text-slate-400">
            DeFi suggestions are learning prompts, not execution instructions. No swaps, LP, allocations, buying, or selling.
          </p>
        </div>

        <GuideBlock title="Capability: read wallet omikuji" code={READ_WALLET_CODE} />
        <GuideBlock title="Response shape" code={RESPONSE_CODE} />
        <GuideBlock title="Capability: pair omikuji" code={COMPAT_CODE} />

        <div className="mt-8 rounded-3xl border border-white/10 bg-white/5 p-5">
          <h2 className="text-2xl font-black text-white">Safety</h2>
          <ul className="mt-3 space-y-2 text-slate-300">
            <li>• Public wallet signals only.</li>
            <li>• No real-world owner identification.</li>
            <li>• Risk omens use soft language — not accusations.</li>
            <li>• DeFi paths are Explore / Learn / Observe / Review / Compare only.</li>
            <li>• No financial advice or price prediction.</li>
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