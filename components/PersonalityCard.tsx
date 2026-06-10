'use client';

import html2canvas from 'html2canvas';
import { useRef } from 'react';
import type { AgentAction, WalletDiagnosis } from '@/lib/types';

const RANK_JP: Record<string, string> = {
  'Great Blessing': '大吉',
  'Blessing': '吉',
  'Middle Blessing': '中吉',
  'Small Blessing': '小吉',
  'Future Blessing': '末吉',
  'Caution': '凶',
  'Great Caution': '大凶'
};

function rankClass(rank: string): string {
  return rank.length > 13 ? 'text-4xl sm:text-6xl' : 'text-5xl sm:text-7xl';
}

export function PersonalityCard({ diagnosis }: { diagnosis: WalletDiagnosis }) {
  const cardRef = useRef<HTMLDivElement>(null);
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

  async function downloadCard() {
    if (!cardRef.current) return;
    const canvas = await html2canvas(cardRef.current, { backgroundColor: '#fffdf7', scale: 2 });
    const link = document.createElement('a');
    link.download = `mantle-ark-omikuji-${omikuji.number.toLowerCase()}.png`;
    link.href = canvas.toDataURL('image/png');
    link.click();
  }

  function shareOnX() {
    const topAction = agent_plan.actions[0]?.protocol ?? 'Mantle DeFi';
    const text = `My AI omikuji is ${omikuji.rank} (${RANK_JP[omikuji.rank] ?? omikuji.rank}). Agent suggests ${topAction}. #MantleAIHackathon`;
    const url = encodeURIComponent(window.location.href);
    window.open(`https://twitter.com/intent/tweet?text=${encodeURIComponent(text)}&url=${url}`, '_blank');
  }

  return (
    <div className="mx-auto w-full max-w-3xl">
      {/* Agent pipeline badge — outside card, demo flair */}
      <div className="mb-4 rounded-2xl border border-amber-300/25 bg-amber-400/10 px-4 py-3">
        <p className="text-xs font-bold uppercase tracking-[0.28em] text-amber-200">AI Agent Pipeline</p>
        <div className="mt-2 flex flex-wrap items-center gap-2 text-xs font-semibold text-amber-50 sm:text-sm">
          <AgentStep done label="1. SurfAI Analyze" />
          <span className="text-amber-300/60">→</span>
          <AgentStep done label="2. Risk Judge" />
          <span className="text-amber-300/60">→</span>
          <AgentStep done label="3. Mantle DeFi Propose" />
        </div>
      </div>

      <div ref={cardRef} className="bg-[#fffdf7] p-3 text-[#18110f] shadow-2xl sm:p-5">
        <div className="border-x border-dashed border-[#d90000]/70 px-4 py-1 sm:px-5">
          <div className="border border-[#d90000] px-4 py-7 sm:px-7">
            <header className="border border-[#d90000] px-4 py-6 text-center sm:px-6">
              <p className="text-xs font-bold uppercase tracking-[0.32em] text-[#9f0000]">Mantle Ark Omikuji</p>
              <h1 className={`mt-4 font-serif font-black leading-none text-[#d90000] ${rankClass(omikuji.rank)}`}>
                {omikuji.rank}
              </h1>
              <p className="mt-2 font-serif text-2xl font-black text-[#9f0000] sm:text-3xl">
                {RANK_JP[omikuji.rank] ?? omikuji.rank}
              </p>
              <p className="mt-4 text-sm font-bold tracking-[0.2em] text-[#9f0000]">AI Onchain Omikuji Rank</p>
              <p className="mt-2 text-xs font-semibold text-[#5c4b43]">No. {omikuji.number}</p>
            </header>

            <section className="mt-7 space-y-3 text-[15px] leading-8 sm:text-base">
              <p className="font-semibold italic text-[#9f0000]">{omikuji.golden_words}</p>
              <p>{omikuji.this_month}</p>
              <p>{omikuji.caution}</p>
              <p>{omikuji.blessing}</p>
            </section>

            <section className="mt-7 space-y-3 border-t border-[#d90000]/25 pt-6 text-[15px] leading-8 sm:text-base">
              {omikuji.sections.map((section) => (
                <OmikujiLine key={section.label} label={section.label} text={section.text} />
              ))}
            </section>

            {/* Agent Plan — included in PNG export */}
            <section className="mt-7 border-t border-[#d90000]/25 pt-6">
              <h2 className="text-center text-sm font-black uppercase tracking-[0.28em] text-[#9f0000]">
                Agent Plan — Mantle DeFi Actions
              </h2>
              {agent_plan.mantle_note ? (
                <p className="mt-3 text-center text-xs leading-6 text-[#6f5a50]">{agent_plan.mantle_note}</p>
              ) : null}
              <ol className="mt-5 space-y-4">
                {agent_plan.actions.map((action, index) => (
                  <AgentActionItem key={`${action.protocol}-${index}`} index={index + 1} action={action} />
                ))}
              </ol>
            </section>

            <section className="mt-7 border-t border-[#d90000]/25 pt-6">
              <h2 className="text-center text-sm font-black uppercase tracking-[0.28em] text-[#9f0000]">Onchain Palm Reading</h2>
              <div className="mt-5 grid gap-x-4 gap-y-3 text-sm sm:grid-cols-2">
                <ReadingItem label="Wallet Number" value={`${numerology.wallet_number} / ${numerology.type}`} />
                <ReadingItem label="Pattern" value={inferred.archetype} />
                <ReadingItem label="Strongest Element" value={five_elements.message.split(' ')[0]} />
                <ReadingItem label="Source" value={observed.source || 'unknown'} />
              </div>
            </section>

            <section className="mt-7 border-t border-[#d90000]/25 pt-6">
              <h2 className="text-center text-sm font-black uppercase tracking-[0.28em] text-[#9f0000]">Fortune Lines</h2>
              <div className="mt-5 space-y-2">
                <PalmLine label="Wealth" value={palm.wealth_line} />
                <PalmLine label="Adventure" value={palm.adventure_line} />
                <PalmLine label="Protection" value={palm.protection_line} />
                <PalmLine label="DeFi Wisdom" value={palm.defi_wisdom_line} />
                <PalmLine label="Misfortune" value={palm.misfortune_line} />
              </div>
            </section>

            <section className="mt-7 border-t border-[#d90000]/25 pt-6">
              <h2 className="text-center text-sm font-black uppercase tracking-[0.28em] text-[#9f0000]">Risk Omens</h2>
              <div className="mt-5 grid gap-x-4 gap-y-3 text-sm sm:grid-cols-2">
                <ReadingItem label="Security Level" value={diagnosis.security.level} />
                <ReadingItem label="Diagnosis" value={diagnosis.security.diagnosis_name} />
                <ReadingItem label="Suspicious Token" value={omens.suspicious_token_exposure} />
                <ReadingItem label="Dust Attack" value={omens.dust_attack_symptoms} />
                <ReadingItem label="Bot-like Rhythm" value={omens.bot_like_activity} />
                <ReadingItem label="Hack Exposure" value={omens.hack_exposure_risk} />
              </div>
            </section>

            <section className="mt-7 border-t border-[#d90000]/25 pt-6 text-sm leading-7">
              <h2 className="text-center text-sm font-black uppercase tracking-[0.28em] text-[#9f0000]">Observed Onchain Signs</h2>
              <ul className="mt-4 space-y-2">
                {evidence.map((item) => <li key={item}>- {item}</li>)}
              </ul>
            </section>

            <footer className="mt-7 border-t border-[#d90000]/25 pt-5 text-center text-xs leading-6 text-[#6f5a50]">
              <p className="break-all">Wallet: {wallet}</p>
              <p className="mt-2">Wallet Number is derived from the address hex value. It does not use birthdate, owner identity, or first transaction age.</p>
            </footer>
          </div>
        </div>
      </div>

      <div className="mt-5 flex flex-col gap-3 sm:flex-row">
        <button onClick={shareOnX} className="rounded-lg bg-[#d90000] px-5 py-3 font-bold text-white hover:bg-[#b80000]">
          Share on X
        </button>
        <button onClick={downloadCard} className="rounded-lg border border-white/20 px-5 py-3 font-bold text-white hover:bg-white/10">
          Download PNG
        </button>
      </div>

      <p className="mt-4 text-xs text-slate-400">{safety.disclaimer}</p>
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
      {done ? '✓ ' : ''}{label}
    </span>
  );
}

function AgentActionItem({ index, action }: { index: number; action: AgentAction }) {
  const riskColor =
    action.risk_note === 'Low'
      ? 'text-emerald-700'
      : action.risk_note === 'Medium'
        ? 'text-amber-700'
        : 'text-red-700';

  return (
    <li className="rounded-lg border border-[#d90000]/20 bg-[#fff9f2] p-4 text-sm leading-7">
      <p className="font-black text-[#18110f]">
        {index}. [{action.protocol}] {action.title}
      </p>
      <p className="mt-1 text-[#5c4b43]">
        <span className="font-bold text-[#18110f]">Why:</span> {action.why}
      </p>
      <p className="text-[#5c4b43]">
        <span className="font-bold text-[#18110f]">Step:</span> {action.step}
      </p>
      <p className={`mt-1 font-bold ${riskColor}`}>Risk: {action.risk_note}</p>
    </li>
  );
}

function OmikujiLine({ label, text }: { label: string; text: string }) {
  return (
    <p>
      <span className="font-black text-[#18110f]">[{label}]</span>{' '}
      <span>{text}</span>
    </p>
  );
}

function ReadingItem({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex justify-between gap-3 border-b border-[#d90000]/15 pb-2">
      <span className="font-bold text-[#6f5a50]">{label}</span>
      <span className="break-words text-right font-black text-[#18110f]">{value}</span>
    </div>
  );
}

function PalmLine({ label, value }: { label: string; value: number }) {
  return (
    <div>
      <div className="flex justify-between gap-3 text-sm">
        <span className="font-bold text-[#6f5a50]">{label}</span>
        <span className="font-black text-[#18110f]">{value}/100</span>
      </div>
      <div className="mt-1 h-1.5 overflow-hidden bg-[#ead8cf]">
        <div className="h-full bg-[#d90000]" style={{ width: `${Math.max(0, Math.min(100, value))}%` }} />
      </div>
    </div>
  );
}