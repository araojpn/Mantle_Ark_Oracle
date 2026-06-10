import type { CompatibilityResult as CompatibilityResultType } from '@/lib/types';

const RANK_JP: Record<string, string> = {
  'Great Blessing': '大吉',
  Blessing: '吉',
  'Middle Blessing': '中吉',
  'Small Blessing': '小吉',
  'Future Blessing': '末吉',
  Caution: '凶',
  'Great Caution': '大凶'
};

export function CompatibilityResult({ result }: { result: CompatibilityResultType }) {
  const rankJp = RANK_JP[result.rank] ?? result.rank;

  return (
    <div className="mt-8 rounded-3xl border border-white/10 bg-slate-950/80 p-6 shadow-glow">
      <p className="text-xs uppercase tracking-[0.35em] text-amber-200">Pair Omikuji / 相性おみくじ</p>
      <div className="mt-3 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <h2 className="font-serif text-5xl font-black text-white sm:text-7xl">{rankJp}</h2>
          <p className="mt-2 text-xl font-bold text-amber-100">
            {result.rank_en} · {result.score}/100
          </p>
          <p className="mt-1 text-2xl font-bold text-purple-100">{result.relationship}</p>
        </div>
        <div className="rounded-2xl border border-white/10 bg-white/10 px-5 py-4">
          <p className="text-sm text-slate-300">
            {result.wallet_a.omikuji.rank} · {result.wallet_a.inferred.archetype}
          </p>
          <p className="text-center text-slate-500">×</p>
          <p className="text-sm text-slate-300">
            {result.wallet_b.omikuji.rank} · {result.wallet_b.inferred.archetype}
          </p>
        </div>
      </div>

      <p className="mt-6 whitespace-pre-wrap text-lg leading-8 text-slate-100">{result.summary}</p>

      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        <Block title="Resonance Line / 共鳴" body={result.resonance_line} />
        <Block title="Conflict Line / 摩擦" body={result.conflict_line} />
        <Block title="This Month / 今月" body={result.this_month} />
        <Block title="Next Month / 来月" body={result.next_month} />
      </div>

      <div className="mt-6 rounded-2xl bg-black/25 p-4">
        <p className="font-bold text-white">Pair evidence</p>
        <ul className="mt-3 space-y-2 text-sm text-slate-300">
          {result.evidence.map((item) => (
            <li key={item} className="whitespace-pre-wrap">
              • {item}
            </li>
          ))}
        </ul>
      </div>

      <p className="mt-5 rounded-2xl border border-amber-200/20 bg-amber-200/10 p-4 font-bold text-amber-100">
        {result.golden_words}
      </p>
      <p className="mt-4 text-sm leading-6 text-slate-400">{result.safety.disclaimer}</p>
    </div>
  );
}

function Block({ title, body }: { title: string; body: string }) {
  return (
    <div className="rounded-2xl bg-black/25 p-4">
      <p className="font-bold text-white">{title}</p>
      <p className="mt-2 whitespace-pre-wrap text-sm leading-6 text-slate-300">{body}</p>
    </div>
  );
}