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
    "fortune_title": "Middle Blessing of the Adventure Line",
    "wallet_spirit": "A growing active Explorer with a balanced and exploratory posture.",
    "this_month": "...",
    "next_month": "...",
    "blessing": "...",
    "caution": "...",
    "lucky_action": "...",
    "sections": [
      { "label": "Wish", "text": "..." },
      { "label": "Business", "text": "..." },
      { "label": "Health", "text": "..." }
    ],
    "ritual_steps": ["..."],
    "deep_reading": ["..."]
  },
  "numerology": {
    "wallet_number": 5,
    "type": "Explorer",
    "source": "wallet_address_hex"
  },
  "five_elements": { "wood": "Strong", "fire": "Medium" },
  "palm": { "wealth_line": 42, "adventure_line": 81 },
  "omens": { "suspicious_token_exposure": "High" },
  "agent_plan": {
    "mantle_note": "Mantle onchain activity not yet visible in Surf; actions are ecosystem-entry recommendations.",
    "actions": [
      {
        "protocol": "Wallet Hygiene",
        "title": "Revoke unused token approvals",
        "why": "security.level is Critical",
        "step": "Review approvals; ignore spam tokens",
        "risk_note": "Low"
      },
      {
        "protocol": "Agni Finance",
        "title": "Provide USDC/USDT stable liquidity",
        "why": "stablecoin_ratio >= 0.5",
        "step": "Add small LP on Agni Finance",
        "risk_note": "Medium"
      },
      {
        "protocol": "Mantle Bridge",
        "title": "Move a test allocation into Mantle",
        "why": "Enable Mantle ecosystem access",
        "step": "Bridge a small USDC test amount",
        "risk_note": "Low"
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
          Mantle Ark Omikuji is an AI agent that analyzes a public wallet with SurfAI, judges risk, draws a Japanese omikuji fortune,
          and proposes three concrete Mantle DeFi actions (Merchant Moe, Agni Finance, mETH, Mantle Bridge).
        </p>

        <div className="mt-6 rounded-3xl border border-amber-300/20 bg-amber-400/10 p-5">
          <h2 className="text-xl font-black text-amber-100">Agent pipeline</h2>
          <p className="mt-2 text-slate-300">SurfAI Analyze → Risk Judge → Omikuji Draw → Mantle DeFi Propose</p>
          <p className="mt-2 text-sm text-slate-400">
            Custom Surf Skill: <code className="text-amber-200">.grok/skills/mantle-ark-omikuji/SKILL.md</code> — run with <code className="text-amber-200">/mantle-ark-omikuji</code>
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
            <li>• No financial advice or price prediction.</li>
            <li>• Bot-like, suspicious-token, and hack-exposure fields are risk omens, not accusations.</li>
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
