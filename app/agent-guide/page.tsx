import { Header } from '@/components/Header';

export default function AgentGuidePage() {
  return (
    <main className="min-h-screen pb-20">
      <Header />
      <section className="mx-auto w-full max-w-4xl px-5 pt-10">
        <h1 className="text-4xl font-black text-white sm:text-6xl">Agent Guide</h1>
        <p className="mt-5 text-lg leading-8 text-slate-300">
          Mantle Ark Oracle exposes a simple Capability-style API. Any agent can send public wallet addresses and receive observed wallet signals, inferred personality data, safety notes, and a shareable card URL.
        </p>

        <GuideBlock title="Read one wallet" code={`curl -X POST https://YOUR_APP_URL/api/capability/read-wallet \\
  -H "Content-Type: application/json" \\
  -d '{"wallet":"0x8ba1f109551bd432803012645ac136ddd64dba72"}'`} />

        <GuideBlock title="Check compatibility" code={`curl -X POST https://YOUR_APP_URL/api/capability/compatibility \\
  -H "Content-Type: application/json" \\
  -d '{"wallet_a":"0x8ba1f109551bd432803012645ac136ddd64dba72","wallet_b":"0x742d35cc6634c0532925a3b844bc454e4438f44e"}'`} />

        <GuideBlock title="Safety model" code={`observed = public wallet signals\ninferred = entertainment interpretation\nnever infer real-world identity\nnever provide financial advice`} />
      </section>
    </main>
  );
}

function GuideBlock({ title, code }: { title: string; code: string }) {
  return (
    <div className="mt-8 rounded-3xl border border-white/10 bg-white/10 p-5">
      <h2 className="text-xl font-black text-white">{title}</h2>
      <pre className="mt-4 overflow-x-auto rounded-2xl bg-black/50 p-4 text-sm text-slate-200"><code>{code}</code></pre>
    </div>
  );
}
