'use client';

import { useEffect, useState } from 'react';
import { Header } from '@/components/Header';

const STEPS = [
  { id: 1, label: 'SurfAI Analyze', detail: 'Reading wallet transfers, tokens, and DeFi protocols…' },
  { id: 2, label: 'Risk Judge', detail: 'Scoring suspicious tokens, approvals, and hack exposure…' },
  { id: 3, label: 'Omikuji Draw', detail: 'Mapping palm lines to fortune rank and wallet number…' },
  { id: 4, label: 'Mantle DeFi Propose', detail: 'Selecting Merchant Moe, Agni Finance, mETH, or Bridge actions…' }
] as const;

export default function TarotLoading() {
  const [activeStep, setActiveStep] = useState(0);

  // Cycle through agent steps while Next.js loads the server page.
  useEffect(() => {
    const timer = setInterval(() => {
      setActiveStep((prev) => (prev + 1) % STEPS.length);
    }, 1400);
    return () => clearInterval(timer);
  }, []);

  return (
    <main className="min-h-screen pb-20">
      <Header />
      <section className="mx-auto w-full max-w-3xl px-5 pt-8">
        <div className="mb-4 rounded-2xl border border-amber-300/25 bg-amber-400/10 px-4 py-3">
          <p className="text-xs font-bold uppercase tracking-[0.28em] text-amber-200">AI Agent Running</p>
          <p className="mt-1 text-sm text-amber-50">Analyze → Judge → Propose</p>
        </div>

        <div className="bg-[#fffdf7] p-3 text-[#18110f] shadow-2xl sm:p-5">
          <div className="border-x border-dashed border-[#d90000]/70 px-4 py-1 sm:px-5">
            <div className="border border-[#d90000] px-4 py-7 sm:px-7">
              <div className="border border-[#d90000] px-4 py-10 text-center sm:px-6">
                <p className="text-xs font-bold uppercase tracking-[0.32em] text-[#9f0000]">Mantle Ark Omikuji</p>
                <h1 className="mt-4 font-serif text-4xl font-black leading-none text-[#d90000] sm:text-6xl">
                  Agent Thinking…
                </h1>
                <p className="mt-4 text-sm font-bold tracking-[0.2em] text-[#9f0000]">SURFAI → OMIKUJI → MANTLE DEFI</p>
              </div>

              <div className="mt-7 space-y-3 border-t border-[#d90000]/25 pt-6">
                {STEPS.map((step, index) => {
                  const state = index < activeStep ? 'done' : index === activeStep ? 'active' : 'pending';
                  return (
                    <div
                      key={step.id}
                      className={`rounded-lg border px-4 py-3 transition-colors ${
                        state === 'active'
                          ? 'border-[#d90000] bg-[#fff3ee]'
                          : state === 'done'
                            ? 'border-emerald-600/30 bg-emerald-50'
                            : 'border-[#d90000]/15 bg-white'
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <span
                          className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-xs font-black ${
                            state === 'done'
                              ? 'bg-emerald-600 text-white'
                              : state === 'active'
                                ? 'animate-pulse bg-[#d90000] text-white'
                                : 'bg-[#ead8cf] text-[#6f5a50]'
                          }`}
                        >
                          {state === 'done' ? '✓' : step.id}
                        </span>
                        <div>
                          <p className="text-sm font-black text-[#18110f]">{step.label}</p>
                          <p className="text-xs leading-6 text-[#6f5a50]">{step.detail}</p>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>

              <p className="mt-6 text-center text-xs leading-6 text-[#6f5a50]">
                Public wallet signals only. Not financial advice.
              </p>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}