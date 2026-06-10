'use client';

import html2canvas from 'html2canvas';
import { useRef } from 'react';
import type { WalletDiagnosis } from '@/lib/types';

function rankClass(rank: string): string {
  return rank.length > 13 ? 'text-4xl sm:text-6xl' : 'text-5xl sm:text-7xl';
}

export function PersonalityCard({ diagnosis }: { diagnosis: WalletDiagnosis }) {
  const cardRef = useRef<HTMLDivElement>(null);
  const { wallet, observed, inferred, omikuji, numerology, five_elements, palm, omens, evidence, safety } = diagnosis;

  async function downloadCard() {
    if (!cardRef.current) return;
    const canvas = await html2canvas(cardRef.current, { backgroundColor: '#fffdf7', scale: 2 });
    const link = document.createElement('a');
    link.download = `mantle-ark-omikuji-${omikuji.number.toLowerCase()}.png`;
    link.href = canvas.toDataURL('image/png');
    link.click();
  }

  function shareOnX() {
    const text = `My AI omikuji is ${omikuji.rank} — ${omikuji.number}. Wallet Number ${numerology.wallet_number}, ${numerology.type}. #MantleAIHackathon`;
    const url = encodeURIComponent(window.location.href);
    window.open(`https://twitter.com/intent/tweet?text=${encodeURIComponent(text)}&url=${url}`, '_blank');
  }

  return (
    <div className="mx-auto w-full max-w-3xl">
      <div ref={cardRef} className="bg-[#fffdf7] p-3 text-[#18110f] shadow-2xl sm:p-5">
        <div className="border-x border-dashed border-[#d90000]/70 px-4 py-1 sm:px-5">
          <div className="border border-[#d90000] px-4 py-7 sm:px-7">
            <header className="border border-[#d90000] px-4 py-6 text-center sm:px-6">
              <p className="text-xs font-bold uppercase tracking-[0.32em] text-[#9f0000]">Mantle Ark Omikuji</p>
              <h1 className={`mt-4 font-serif font-black leading-none text-[#d90000] ${rankClass(omikuji.rank)}`}>
                {omikuji.rank}
              </h1>
              <p className="mt-4 text-sm font-bold tracking-[0.2em] text-[#9f0000]">AI Onchain Omikuji Rank</p>
              <p className="mt-2 text-xs font-semibold text-[#5c4b43]">No. {omikuji.number}</p>
            </header>

            <section className="mt-7 space-y-3 text-[15px] leading-8 sm:text-base">
              <p>{omikuji.this_month}</p>
              <p>{omikuji.caution}</p>
              <p>{omikuji.blessing}</p>
              <p>{omikuji.golden_words}</p>
            </section>

            <section className="mt-7 space-y-3 border-t border-[#d90000]/25 pt-6 text-[15px] leading-8 sm:text-base">
              {omikuji.sections.map((section) => (
                <OmikujiLine key={section.label} label={section.label} text={section.text} />
              ))}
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
