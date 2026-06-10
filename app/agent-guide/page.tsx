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
  "omens": { "suspicious_token_exposure": "High" }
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
          Mantle Ark Omikuji turns a public wallet address into a Japanese omikuji-style AI fortune card.
          SurfAI wallet signals are interpreted as wallet number, omikuji type, paper-style fortune sections, palm lines, risk omens, and monthly luck.
        </p>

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
