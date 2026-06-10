'use client';

import html2canvas from 'html2canvas';
import { useRef, useState } from 'react';
import { formatRiskOmen, formatSecurityOmen } from '@/lib/copySafety';
import type { AgentAction, WalletDiagnosis } from '@/lib/types';

const RANK_JP: Record<string, string> = {
  'Great Blessing': '大吉',
  Blessing: '吉',
  'Middle Blessing': '中吉',
  'Small Blessing': '小吉',
  'Future Blessing': '末吉',
  Caution: '凶',
  'Great Caution': '大凶'
};

function rankClass(rank: string): string {
  return rank.length > 4 ? 'text-4xl sm:text-6xl' : 'text-5xl sm:text-7xl';
}

export function PersonalityCard({ diagnosis }: { diagnosis: WalletDiagnosis }) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [isSaving, setIsSaving] = useState(false);
  const {
    wallet,
    observed,
    inferred,
    omikuji,
    numerology,
    five_elements,
    palm,
    omens,
    evidence,
    agent_plan,
    safety
  } = diagnosis;

  const rankJp = RANK_JP[omikuji.rank] ?? omikuji.rank;

  async function downloadCard() {
    if (!cardRef.current || isSaving) return;
    setIsSaving(true);
    try {
      const canvas = await html2canvas(cardRef.current, { backgroundColor: '#fffdf7', scale: 2, useCORS: true });
      const link = document.createElement('a');
      link.download = `mantle-ark-omikuji-${omikuji.number.toLowerCase()}.png`;
      link.href = canvas.toDataURL('image/png');
      link.click();
    } finally {
      setIsSaving(false);
    }
  }

  function shareOnX() {
    const text = `御神籤：${rankJp} — Mantle Ark Omikuji ${omikuji.number}. Lucky research, not trade advice. #MantleAIHackathon`;
    const url = encodeURIComponent(window.location.href);
    window.open(`https://twitter.com/intent/tweet?text=${encodeURIComponent(text)}&url=${url}`, '_blank');
  }

  return (
    <div className="mx-auto w-full max-w-4xl">
      <div className="mb-4 rounded-2xl border border-amber-300/25 bg-amber-400/10 px-4 py-3">
        <p className="text-xs font-bold uppercase tracking-[0.28em] text-amber-200">AI Omikuji Flow</p>
        <div className="mt-2 flex flex-wrap items-center gap-2 text-xs font-semibold text-amber-50 sm:text-sm">
          <AgentStep done label="SurfAI Analyze" />
          <span className="text-amber-300/60">→</span>
          <AgentStep done label="Risk Judge" />
          <span className="text-amber-300/60">→</span>
          <AgentStep done label="Omikuji Draw" />
          <span className="text-amber-300/60">→</span>
          <AgentStep done label="Mantle DeFi Research" />
        </div>
      </div>

      <div ref={cardRef} className="bg-[#fffdf7] p-3 text-[#18110f] shadow-2xl sm:p-5">
        <div className="border-x border-dashed border-[#d90000]/70 px-3 py-1 sm:px-5">
          <div className="border border-[#d90000] px-4 py-6 sm:px-7 sm:py-8">
            <header className="rounded-xl border border-[#d90000]/40 bg-gradient-to-b from-[#fff5f0] to-[#fffdf7] px-4 py-6 text-center sm:px-6">
              <p className="text-xs font-bold uppercase tracking-[0.32em] text-[#9f0000]">Mantle Ark Omikuji</p>
              <p className="mt-3 text-sm font-bold tracking-[0.22em] text-[#9f0000]">御神籤</p>
              <h1 className={`mt-2 font-serif font-black leading-none text-[#d90000] ${rankClass(rankJp)}`}>
                {rankJp}
              </h1>
              <p className="mt-2 font-serif text-base text-[#6f5a50] sm:text-lg">{omikuji.rank}</p>
              <p className="mt-1 text-xs font-semibold tracking-[0.16em] text-[#9f0000]/80">AI Onchain Omikuji Rank</p>
              <p className="mt-4 text-base font-semibold italic leading-relaxed text-[#5c4b43] sm:text-lg">
                {omikuji.golden_words}
              </p>
              <p className="mt-3 text-xs font-semibold tracking-[0.18em] text-[#9f0000]">
                {omikuji.number} · Wallet No. {numerology.wallet_number} {numerology.type}
              </p>
            </header>

            <section className="mt-6 rounded-xl border-2 border-[#d90000] bg-[#fff9f4] p-4 sm:p-5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h2 className="text-sm font-black uppercase tracking-[0.2em] text-[#9f0000]">
                  Mantle DeFi Lucky Research Path
                </h2>
                <span className="rounded-full bg-[#d90000] px-3 py-1 text-xs font-bold text-white">
                  {agent_plan.agent_posture}
                </span>
              </div>
              <p className="mt-2 text-xs leading-6 text-[#6f5a50]">
                Learning prompts only — Explore, Learn, Observe, Review, Compare. Not execution instructions. No swaps,
                LP, allocations, buying, selling, or holding advice.
              </p>
              {agent_plan.mantle_note ? (
                <p className="mt-2 text-xs leading-6 text-[#6f5a50]">{agent_plan.mantle_note}</p>
              ) : null}
              <ol className="mt-4 list-none space-y-3">
                {agent_plan.actions.map((action, index) => (
                  <ResearchPathItem key={`${action.protocol}-${action.strategy}`} index={index + 1} action={action} />
                ))}
              </ol>
            </section>

            <section className="mt-6">
              <h2 className="mb-3 text-center text-xs font-black uppercase tracking-[0.28em] text-[#9f0000]">
                Monthly Fortune / 月運
              </h2>
              <div className="grid gap-3 sm:grid-cols-2">
                <SummaryCard label="This Month / 今月" text={omikuji.this_month} />
                <SummaryCard label="Next Month / 来月" text={omikuji.next_month} />
                <SummaryCard label="Blessing / 吉文" text={omikuji.blessing} />
                <SummaryCard label="Caution / 注意" text={omikuji.caution} accent />
              </div>
            </section>

            {omikuji.oracle_message ? (
              <section className="mt-6">
                <SummaryCard label="Oracle Message / 神託" text={omikuji.oracle_message} accent />
              </section>
            ) : null}

            <section className="mt-6">
              <h2 className="mb-3 text-center text-xs font-black uppercase tracking-[0.28em] text-[#9f0000]">
                Paper Fortune / おみくじ
              </h2>
              <div className="grid gap-3 sm:grid-cols-2">
                {omikuji.sections.map((section) => (
                  <div key={section.label} className="rounded-lg border border-[#d90000]/15 bg-white px-3 py-3">
                    <p className="text-xs font-black tracking-wide text-[#9f0000]">{section.label}</p>
                    <p className="mt-2 whitespace-pre-wrap text-sm leading-7 text-[#3d302a]">{section.text}</p>
                  </div>
                ))}
              </div>
            </section>

            <div className="mt-6 grid gap-4 lg:grid-cols-2">
              <section className="rounded-xl border border-[#d90000]/20 p-4">
                <h2 className="text-center text-xs font-black uppercase tracking-[0.28em] text-[#9f0000]">
                  Palm Reading / 手相
                </h2>
                <div className="mt-3 grid gap-x-3 gap-y-2 text-sm sm:grid-cols-2">
                  <ReadingItem label="Pattern" value={inferred.archetype} />
                  <ReadingItem label="Element" value={five_elements.message.split(' ')[0]} />
                  <ReadingItem label="Source" value={observed.source || 'unknown'} />
                  <ReadingItem label="Spirit" value={omikuji.wallet_spirit} />
                </div>
                <div className="mt-4 space-y-2">
                  <PalmLine label="Wealth Line / 財運線" value={palm.wealth_line} />
                  <PalmLine label="DeFi Wisdom / 知恵線" value={palm.defi_wisdom_line} />
                  <PalmLine label="Misfortune Line / 凶線" value={palm.misfortune_line} />
                </div>
              </section>

              <section className="rounded-xl border border-[#d90000]/20 p-4">
                <h2 className="text-center text-xs font-black uppercase tracking-[0.28em] text-[#9f0000]">
                  Risk Omens / 兆し
                </h2>
                <div className="mt-3 grid gap-2 text-sm">
                  <OmenRow value={formatSecurityOmen(diagnosis.security.level)} />
                  <OmenRow value={formatRiskOmen(diagnosis.security.diagnosis_name)} />
                  <ReadingItem label="Suspicious Token Exposure" value={omens.suspicious_token_exposure} />
                  <ReadingItem label="Hack Exposure" value={omens.hack_exposure_risk} />
                  <ReadingItem label="Bot-like Rhythm" value={omens.bot_like_activity} />
                  <ReadingItem label="Targeted-like Exposure" value={omens.targeted_like_exposure} />
                </div>
                <ul className="mt-4 space-y-1.5 text-xs leading-6 text-[#5c4b43]">
                  {evidence.slice(0, 4).map((item) => (
                    <li key={item} className="flex gap-2">
                      <span className="shrink-0 text-[#d90000]">•</span>
                      <span className="min-w-0 whitespace-pre-wrap">{item}</span>
                    </li>
                  ))}
                </ul>
              </section>
            </div>

            <footer className="mt-6 border-t border-[#d90000]/20 pt-4 text-center text-[11px] leading-5 text-[#6f5a50]">
              <p className="break-all font-mono">{wallet}</p>
              <p className="mt-2">
                DeFi paths are learning prompts only. No swaps, LP, allocations, buying, selling, or holding advice.
              </p>
            </footer>
          </div>
        </div>
      </div>

      <div className="mt-5 flex flex-col gap-3 sm:flex-row">
        <button onClick={shareOnX} className="rounded-lg bg-[#d90000] px-5 py-3 font-bold text-white hover:bg-[#b80000]">
          Share on X
        </button>
        <button
          onClick={downloadCard}
          disabled={isSaving}
          className="rounded-lg border border-white/20 px-5 py-3 font-bold text-white hover:bg-white/10 disabled:cursor-wait disabled:opacity-60"
        >
          {isSaving ? 'Saving PNG…' : 'Save Fortune Card (PNG)'}
        </button>
      </div>

      <p className="mt-4 text-sm leading-6 text-slate-400">{safety.disclaimer}</p>
    </div>
  );
}

function AgentStep({ label, done }: { label: string; done?: boolean }) {
  return (
    <span
      className={`rounded-full px-3 py-1 ${
        done ? 'bg-emerald-500/20 text-emerald-100 ring-1 ring-emerald-400/40' : 'bg-white/5 text-slate-300'
      }`}
    >
      {done ? '✓ ' : ''}
      {label}
    </span>
  );
}

function SummaryCard({ label, text, accent }: { label: string; text: string; accent?: boolean }) {
  return (
    <div
      className={`rounded-lg border px-4 py-4 ${accent ? 'border-[#d90000]/30 bg-[#fff3ee]' : 'border-[#d90000]/15 bg-white'}`}
    >
      <p className="text-xs font-black tracking-wide text-[#9f0000]">{label}</p>
      <p className="mt-2 whitespace-pre-wrap text-sm leading-7 text-[#3d302a]">{text}</p>
    </div>
  );
}

function ResearchPathItem({ index, action }: { index: number; action: AgentAction }) {
  return (
    <li className="rounded-lg border border-[#d90000]/25 bg-white p-4">
      <div className="flex flex-wrap items-start gap-2">
        <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#d90000] text-xs font-black text-white">
          {index}
        </span>
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-2">
            <span className="font-black text-[#18110f]">{action.protocol}</span>
            <span className="rounded bg-[#f5e6dc] px-2 py-0.5 text-[11px] font-bold uppercase tracking-wide text-[#9f0000]">
              {action.strategy}
            </span>
            <span className="rounded bg-[#fff3ee] px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide text-[#9f0000]">
              Learning prompt only
            </span>
          </div>
          <p className="mt-1.5 text-sm font-semibold leading-7 text-[#18110f]">{action.title}</p>
        </div>
      </div>
      <dl className="mt-3 space-y-2 text-sm leading-7">
        <div>
          <dt className="text-xs font-bold uppercase tracking-wide text-[#9f0000]">Why</dt>
          <dd className="whitespace-pre-wrap text-[#5c4b43]">{action.why}</dd>
        </div>
        <div>
          <dt className="text-xs font-bold uppercase tracking-wide text-[#9f0000]">Learn</dt>
          <dd className="whitespace-pre-wrap text-[#5c4b43]">{action.step}</dd>
        </div>
        <div>
          <dt className="text-xs font-bold uppercase tracking-wide text-[#9f0000]">Research</dt>
          <dd className="whitespace-pre-wrap text-[#5c4b43]">{action.research_prompt}</dd>
        </div>
      </dl>
    </li>
  );
}

function OmenRow({ value }: { value: string }) {
  return (
    <div className="border-b border-[#d90000]/10 pb-1.5">
      <p className="whitespace-pre-wrap break-words font-black leading-6 text-[#18110f]">{value}</p>
    </div>
  );
}

function ReadingItem({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex flex-col gap-0.5 border-b border-[#d90000]/10 pb-1.5">
      <span className="font-bold text-[#6f5a50]">{label}</span>
      <span className="whitespace-pre-wrap break-words font-black text-[#18110f]">{value}</span>
    </div>
  );
}

function PalmLine({ label, value }: { label: string; value: number }) {
  return (
    <div>
      <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1 text-xs">
        <span className="min-w-0 font-bold leading-5 text-[#6f5a50]">{label}</span>
        <span className="shrink-0 font-black text-[#18110f]">{value}/100</span>
      </div>
      <div className="mt-1 h-1 rounded-full bg-[#ead8cf]">
        <div className="h-full rounded-full bg-[#d90000]" style={{ width: `${Math.max(0, Math.min(100, value))}%` }} />
      </div>
    </div>
  );
}