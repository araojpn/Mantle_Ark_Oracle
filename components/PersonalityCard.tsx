'use client';

import html2canvas from 'html2canvas';
import { useRef } from 'react';
import type { WalletDiagnosis } from '@/lib/types';

export function PersonalityCard({ diagnosis }: { diagnosis: WalletDiagnosis }) {
  const cardRef = useRef<HTMLDivElement>(null);
  const { inferred, observed, evidence, wallet } = diagnosis;

  async function downloadCard() {
    if (!cardRef.current) return;
    const canvas = await html2canvas(cardRef.current, { backgroundColor: '#070712', scale: 2 });
    const link = document.createElement('a');
    link.download = `mantle-ark-${inferred.archetype.replaceAll(' ', '-').toLowerCase()}.png`;
    link.href = canvas.toDataURL('image/png');
    link.click();
  }

  function shareOnX() {
    const text = `My onchain wallet soul is ${inferred.archetype} — Level ${inferred.level}. Check yours with Mantle Ark Oracle. #MantleAIHackathon`;
    const url = encodeURIComponent(window.location.href);
    window.open(`https://twitter.com/intent/tweet?text=${encodeURIComponent(text)}&url=${url}`, '_blank');
  }

  return (
    <div className="mx-auto w-full max-w-3xl">
      <div ref={cardRef} className="card-grid overflow-hidden rounded-[2rem] border border-white/15 bg-slate-950 p-6 shadow-glow">
        <div className="rounded-[1.5rem] border border-purple-300/30 bg-gradient-to-br from-purple-950/70 via-slate-950 to-cyan-950/60 p-6">
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="text-xs uppercase tracking-[0.35em] text-purple-200">Wallet Soul</p>
              <h1 className="mt-2 text-4xl font-black text-white sm:text-6xl">{inferred.animal}</h1>
              <p className="mt-2 text-xl font-bold text-purple-100">{inferred.archetype}</p>
            </div>
            <div className="rounded-2xl border border-white/10 bg-white/10 px-4 py-3 text-right">
              <p className="text-xs text-slate-300">LEVEL</p>
              <p className="text-3xl font-black text-white">{inferred.level}</p>
            </div>
          </div>

          <div className="mt-7 grid grid-cols-2 gap-3 sm:grid-cols-4">
            <Metric label="Element" value={inferred.element} />
            <Metric label="Risk" value={`${inferred.risk_score}`} />
            <Metric label="Activity" value={`${inferred.activity_score}`} />
            <Metric label="Tokens" value={`${observed.token_count}`} />
          </div>

          <p className="mt-7 text-lg leading-8 text-slate-100">{inferred.summary}</p>

          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            <InfoList title="Strengths" items={inferred.strengths} />
            <InfoList title="Weaknesses" items={inferred.weaknesses} />
          </div>

          <div className="mt-6 rounded-2xl bg-black/25 p-4">
            <p className="font-bold text-white">Observed evidence</p>
            <ul className="mt-3 space-y-2 text-sm text-slate-300">
              {evidence.map((item) => <li key={item}>• {item}</li>)}
            </ul>
          </div>

          <p className="mt-5 break-all text-xs text-slate-500">{wallet}</p>
        </div>
      </div>

      <div className="mt-5 flex flex-col gap-3 sm:flex-row">
        <button onClick={shareOnX} className="rounded-2xl bg-white px-5 py-3 font-bold text-slate-950 hover:bg-slate-200">
          Share on X
        </button>
        <button onClick={downloadCard} className="rounded-2xl border border-white/15 px-5 py-3 font-bold text-white hover:bg-white/10">
          Download PNG
        </button>
      </div>

      <p className="mt-4 text-xs text-slate-400">{diagnosis.safety.disclaimer}</p>
    </div>
  );
}

function Metric({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-2xl border border-white/10 bg-white/10 p-4">
      <p className="text-xs text-slate-400">{label}</p>
      <p className="mt-1 text-xl font-black text-white">{value}</p>
    </div>
  );
}

function InfoList({ title, items }: { title: string; items: string[] }) {
  return (
    <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
      <p className="font-bold text-white">{title}</p>
      <ul className="mt-2 space-y-1 text-sm text-slate-300">
        {items.map((item) => <li key={item}>• {item}</li>)}
      </ul>
    </div>
  );
}
