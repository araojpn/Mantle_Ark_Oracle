import type { CompatibilityResult as CompatibilityResultType } from '@/lib/types';

export function CompatibilityResult({ result }: { result: CompatibilityResultType }) {
  return (
    <div className="mt-8 rounded-3xl border border-white/10 bg-slate-950/80 p-6 shadow-glow">
      <p className="text-xs uppercase tracking-[0.35em] text-amber-200">2 Wallet Compatibility Omikuji</p>
      <div className="mt-3 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <h2 className="text-5xl font-black text-white sm:text-7xl">{result.rank}</h2>
          <p className="mt-2 text-xl font-bold text-amber-100">{result.rank_en} · {result.score}/100</p>
          <p className="mt-1 text-2xl font-bold text-purple-100">{result.relationship}</p>
        </div>
        <div className="rounded-2xl border border-white/10 bg-white/10 px-5 py-4">
          <p className="text-sm text-slate-300">{result.wallet_a.omikuji.rank} · {result.wallet_a.inferred.archetype}</p>
          <p className="text-center text-slate-500">×</p>
          <p className="text-sm text-slate-300">{result.wallet_b.omikuji.rank} · {result.wallet_b.inferred.archetype}</p>
        </div>
      </div>

      <p className="mt-6 text-lg leading-8 text-slate-100">{result.summary}</p>

      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        <Block title="Resonance Line" body={result.resonance_line} />
        <Block title="Conflict Line" body={result.conflict_line} />
        <Block title="This Month Pair Luck" body={result.this_month} />
        <Block title="Next Month Pair Luck" body={result.next_month} />
      </div>

      <div className="mt-6 rounded-2xl bg-black/25 p-4">
        <p className="font-bold text-white">Compatibility evidence</p>
        <ul className="mt-3 space-y-2 text-sm text-slate-300">
          {result.evidence.map((item) => <li key={item}>• {item}</li>)}
        </ul>
      </div>

      <p className="mt-5 rounded-2xl border border-amber-200/20 bg-amber-200/10 p-4 font-bold text-amber-100">{result.golden_words}</p>
      <p className="mt-4 text-xs text-slate-400">{result.safety.disclaimer}</p>
    </div>
  );
}

function Block({ title, body }: { title: string; body: string }) {
  return (
    <div className="rounded-2xl bg-black/25 p-4">
      <p className="font-bold text-white">{title}</p>
      <p className="mt-2 text-sm leading-6 text-slate-300">{body}</p>
    </div>
  );
}
