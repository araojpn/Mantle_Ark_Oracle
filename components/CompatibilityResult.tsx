import type { CompatibilityResult as CompatibilityResultType } from '@/lib/types';

export function CompatibilityResult({ result }: { result: CompatibilityResultType }) {
  return (
    <div className="mt-8">
      <div className="bg-[#fffdf7] p-3 text-[#18110f] shadow-2xl sm:p-5">
        <div className="border-x border-dashed border-[#d90000]/70 px-3 py-1 sm:px-5">
          <div className="border border-[#d90000] px-4 py-6 sm:px-7 sm:py-8">
            <header className="rounded-xl border border-[#d90000]/40 bg-gradient-to-b from-[#fff5f0] to-[#fffdf7] px-4 py-6 text-center sm:px-6">
              <p className="text-xs font-bold uppercase tracking-[0.32em] text-[#9f0000]">Pair Omikuji / 相性おみくじ</p>
              <p className="mt-4 text-xs font-bold tracking-[0.25em] text-[#9f0000]/80">本日の相性御神籤</p>
              <h2 className="mt-2 font-serif text-4xl font-black leading-none text-[#d90000] sm:text-6xl">{result.rank}</h2>
              <p className="mt-2 font-serif text-base uppercase tracking-[0.2em] text-[#6f5a50] sm:text-lg">
                {result.rank_en}
              </p>
              <p className="mt-1 text-xs font-semibold uppercase tracking-[0.16em] text-[#9f0000]/60">
                Pair Rank / 相性ランク
              </p>
              <p className="mt-4 text-lg font-black text-[#18110f]">
                Compatibility Score / 相性スコア：{result.score}/100
              </p>
              <p className="mt-3 text-xl font-black text-[#18110f]">
                Pair Type / 相性タイプ：{result.pair_type}
              </p>
              <p className="mt-2 text-sm font-semibold text-[#6f5a50]">{result.relationship}</p>
            </header>

            <div className="mt-5 grid gap-3 sm:grid-cols-2">
              <WalletChip
                label="Wallet A"
                rank={result.wallet_a.omikuji.rank}
                rankEn={result.wallet_a.omikuji.rank_en}
                archetype={result.wallet_a.inferred.archetype}
                walletType={result.wallet_a.numerology.type}
              />
              <WalletChip
                label="Wallet B"
                rank={result.wallet_b.omikuji.rank}
                rankEn={result.wallet_b.omikuji.rank_en}
                archetype={result.wallet_b.inferred.archetype}
                walletType={result.wallet_b.numerology.type}
              />
            </div>

            <p className="mt-6 whitespace-pre-wrap text-sm leading-7 text-[#3d302a]">{result.summary}</p>

            <div className="mt-6 grid gap-3 sm:grid-cols-2">
              <FortuneBlock title="Resonance Line / 共鳴線" body={result.resonance_line} />
              <FortuneBlock title="Conflict Line / 衝突線" body={result.conflict_line} accent />
              <FortuneBlock title="This Month / 今月のペア運" body={result.this_month} />
              <FortuneBlock title="Next Month / 来月のペア運" body={result.next_month} />
            </div>

            <section className="mt-6 rounded-xl border border-[#d90000]/30 bg-[#fff3ee] px-4 py-4">
              <p className="text-xs font-black tracking-wide text-[#9f0000]">Golden Words / 一言金言</p>
              <p className="mt-2 whitespace-pre-wrap text-base font-semibold leading-7 text-[#3d302a]">
                {result.golden_words}
              </p>
            </section>

            <div className="mt-6 rounded-xl border border-[#d90000]/15 bg-white p-4">
              <p className="text-xs font-black uppercase tracking-[0.2em] text-[#9f0000]">Pair Evidence / 証跡</p>
              <ul className="mt-3 space-y-1.5 text-sm leading-6 text-[#5c4b43]">
                {result.evidence.map((item) => (
                  <li key={item} className="flex gap-2">
                    <span className="shrink-0 text-[#d90000]">•</span>
                    <span className="min-w-0 whitespace-pre-wrap">{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <footer className="mt-6 border-t border-[#d90000]/20 pt-4 text-center text-[11px] leading-5 text-[#6f5a50]">
              <p>Entertainment only — not investment advice. Public onchain signals only.</p>
              <p className="mt-2">{result.safety.disclaimer}</p>
            </footer>
          </div>
        </div>
      </div>
    </div>
  );
}

function WalletChip({
  label,
  rank,
  rankEn,
  archetype,
  walletType
}: {
  label: string;
  rank: string;
  rankEn: string;
  archetype: string;
  walletType: string;
}) {
  return (
    <div className="rounded-lg border border-[#d90000]/15 bg-white px-3 py-3 text-center">
      <p className="text-xs font-black uppercase tracking-wide text-[#9f0000]">{label}</p>
      <p className="mt-1 text-sm font-bold text-[#18110f]">
        {walletType} · {archetype}
      </p>
      <p className="mt-1 text-xs text-[#6f5a50]">
        {rank} / {rankEn}
      </p>
    </div>
  );
}

function FortuneBlock({ title, body, accent }: { title: string; body: string; accent?: boolean }) {
  return (
    <div
      className={`rounded-lg border px-4 py-4 ${accent ? 'border-[#d90000]/30 bg-[#fff3ee]' : 'border-[#d90000]/15 bg-white'}`}
    >
      <p className="text-xs font-black tracking-wide text-[#9f0000]">{title}</p>
      <p className="mt-2 whitespace-pre-wrap text-sm leading-7 text-[#3d302a]">{body}</p>
    </div>
  );
}