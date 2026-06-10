'use client';

import html2canvas from 'html2canvas';
import { useRef, type ReactNode } from 'react';
import type { WalletDiagnosis } from '@/lib/types';

const RANK_STYLE: Record<string, string> = {
  '大吉': 'from-yellow-300 via-amber-200 to-white text-slate-950',
  '中吉': 'from-cyan-300 via-sky-200 to-white text-slate-950',
  '小吉': 'from-emerald-300 via-lime-200 to-white text-slate-950',
  '吉': 'from-purple-300 via-fuchsia-200 to-white text-slate-950',
  '末吉': 'from-slate-200 via-white to-slate-300 text-slate-950',
  '凶': 'from-rose-500 via-orange-300 to-white text-slate-950',
  '大凶': 'from-red-700 via-rose-400 to-white text-slate-950'
};

export function PersonalityCard({ diagnosis }: { diagnosis: WalletDiagnosis }) {
  const cardRef = useRef<HTMLDivElement>(null);
  const { wallet, observed, omikuji, birthday, numerology, zodiac, five_elements, palm, omens, evidence, safety } = diagnosis;

  async function downloadCard() {
    if (!cardRef.current) return;
    const canvas = await html2canvas(cardRef.current, { backgroundColor: '#0b0712', scale: 2 });
    const link = document.createElement('a');
    link.download = `mantle-ark-omikuji-${omikuji.number.toLowerCase()}.png`;
    link.href = canvas.toDataURL('image/png');
    link.click();
  }

  function shareOnX() {
    const text = `My onchain omikuji is ${omikuji.rank} (${omikuji.rank_en}) — ${omikuji.number}. Read your wallet transactions like palm lines with Mantle Ark Omikuji. #MantleAIHackathon`;
    const url = encodeURIComponent(window.location.href);
    window.open(`https://twitter.com/intent/tweet?text=${encodeURIComponent(text)}&url=${url}`, '_blank');
  }

  return (
    <div className="mx-auto w-full max-w-5xl">
      <div ref={cardRef} className="overflow-hidden rounded-[2rem] border border-white/15 bg-[#0b0712] p-5 shadow-glow">
        <div className="rounded-[1.6rem] border border-amber-200/25 bg-gradient-to-br from-red-950/60 via-slate-950 to-indigo-950/70 p-6">
          <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-start">
            <div>
              <p className="text-xs uppercase tracking-[0.35em] text-amber-200">Mantle Ark Omikuji</p>
              <h1 className="mt-2 text-4xl font-black text-white sm:text-6xl">AI Onchain Omikuji</h1>
              <p className="mt-3 text-lg font-bold text-amber-100">Wallet Palm Reading & Monthly Fortune</p>
            </div>
            <div className={`rounded-[1.5rem] bg-gradient-to-br ${RANK_STYLE[omikuji.rank]} px-8 py-6 text-center shadow-glow`}>
              <p className="text-xs font-black tracking-[0.25em]">本日の御神籤</p>
              <p className="mt-1 text-6xl font-black leading-none">{omikuji.rank}</p>
              <p className="mt-2 text-sm font-black">{omikuji.rank_en}</p>
              <p className="mt-2 text-xs font-bold">#{omikuji.number}</p>
            </div>
          </div>

          <div className="mt-6 grid gap-3 sm:grid-cols-4">
            <Metric label="Onchain Birthday" value={birthday.onchain_birthday} />
            <Metric label="Wallet Age" value={`${birthday.wallet_age_years} yrs`} />
            <Metric label="Zodiac" value={`${zodiac.sign} / ${zodiac.type}`} />
            <Metric label="Numerology" value={`${numerology.destiny_number} / ${numerology.type}`} />
          </div>

          <div className="mt-6 grid gap-4 lg:grid-cols-2">
            <Panel title="今月の運勢">
              <p className="leading-8 text-slate-100">{omikuji.this_month}</p>
            </Panel>
            <Panel title="来月の運勢">
              <p className="leading-8 text-slate-100">{omikuji.next_month}</p>
            </Panel>
          </div>

          <div className="mt-6 rounded-2xl border border-amber-200/15 bg-black/25 p-5">
            <p className="text-sm font-bold uppercase tracking-[0.22em] text-amber-200">神託メッセージ</p>
            <p className="mt-3 text-lg leading-8 text-slate-100">{omikuji.overall}</p>
            <p className="mt-3 text-base leading-7 text-slate-300">{omikuji.oracle_message}</p>
          </div>

          <div className="mt-6 grid gap-4 lg:grid-cols-2">
            <Panel title="運勢内訳">
              <Stars label="取引運" value={omikuji.trading_luck} />
              <Stars label="DeFi運" value={omikuji.defi_luck} />
              <Stars label="資産成長運" value={omikuji.growth_luck} />
              <Stars label="守護運" value={omikuji.protection_luck} />
              <Stars label="厄災運" value={omikuji.misfortune_luck} />
              <Stars label="NFT運" value={omikuji.nft_luck} />
            </Panel>

            <Panel title="オンチェーン手相">
              <Score label="財運線" value={palm.wealth_line} />
              <Score label="冒険線" value={palm.adventure_line} />
              <Score label="守護線" value={palm.protection_line} />
              <Score label="DeFi知能線" value={palm.defi_wisdom_line} />
              <Score label="NFT感性線" value={palm.nft_sense_line} />
              <Score label="厄災線" value={palm.misfortune_line} />
            </Panel>
          </div>

          <div className="mt-6 grid gap-4 lg:grid-cols-3">
            <Panel title="オンチェーン五行">
              <Element label="木 / Growth" value={five_elements.wood} />
              <Element label="火 / Risk" value={five_elements.fire} />
              <Element label="土 / Guard" value={five_elements.earth} />
              <Element label="金 / Wealth" value={five_elements.metal} />
              <Element label="水 / DeFi" value={five_elements.water} />
              <p className="mt-3 text-sm leading-6 text-slate-300">{five_elements.message}</p>
            </Panel>
            <Panel title="厄災シグナル">
              <Omen label="Suspicious Token" value={omens.suspicious_token_exposure} />
              <Omen label="Dust Attack" value={omens.dust_attack_symptoms} />
              <Omen label="Bot-like Activity" value={omens.bot_like_activity} />
              <Omen label="Hack Exposure" value={omens.hack_exposure_risk} />
              <Omen label="Targeted-like" value={omens.targeted_like_exposure} />
            </Panel>
            <Panel title="開運アクション">
              <p className="leading-7 text-slate-100">{omikuji.lucky_action}</p>
              <p className="mt-4 rounded-2xl border border-white/10 bg-white/5 p-3 text-sm font-bold text-amber-100">{omikuji.golden_words}</p>
            </Panel>
          </div>

          <div className="mt-6 grid gap-4 lg:grid-cols-2">
            <InfoList title="Observed Evidence" items={evidence} />
            <Panel title="SurfAI Signals">
              <div className="grid grid-cols-3 gap-2 sm:grid-cols-6">
                <TinyMetric label="Tx" value={observed.tx_count} />
                <TinyMetric label="Tokens" value={observed.token_count} />
                <TinyMetric label="NFTs" value={observed.nft_count} />
                <TinyMetric label="DeFi" value={observed.defi_protocol_count} />
                <TinyMetric label="Chains" value={observed.chain_count} />
                <TinyMetric label="Source" value={observed.source || 'unknown'} />
              </div>
            </Panel>
          </div>

          <p className="mt-5 break-all text-xs text-slate-500">Wallet: {wallet}</p>
          <p className="mt-2 text-xs text-slate-500">Onchain birthday means the first visible onchain activity we can estimate, not the real wallet creation date.</p>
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

      <p className="mt-4 text-xs text-slate-400">{safety.disclaimer}</p>
    </div>
  );
}

function Metric({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-2xl border border-white/10 bg-white/10 p-4">
      <p className="text-xs text-slate-400">{label}</p>
      <p className="mt-1 break-words text-base font-black text-white">{value}</p>
    </div>
  );
}

function TinyMetric({ label, value }: { label: string; value: number | string }) {
  return (
    <div className="rounded-xl border border-white/10 bg-white/5 p-2 text-center">
      <p className="text-[10px] text-slate-400">{label}</p>
      <p className="mt-1 text-sm font-black text-white">{value}</p>
    </div>
  );
}

function Panel({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
      <p className="font-bold text-white">{title}</p>
      <div className="mt-3 space-y-3">{children}</div>
    </div>
  );
}

function Score({ label, value }: { label: string; value: number }) {
  return (
    <div>
      <div className="flex justify-between text-sm">
        <span className="text-slate-300">{label}</span>
        <span className="font-bold text-white">{value}/100</span>
      </div>
      <div className="mt-1 h-2 overflow-hidden rounded-full bg-white/10">
        <div className="h-full rounded-full bg-amber-200" style={{ width: `${Math.max(0, Math.min(100, value))}%` }} />
      </div>
    </div>
  );
}

function Stars({ label, value }: { label: string; value: number }) {
  return (
    <div className="flex items-center justify-between text-sm">
      <span className="text-slate-300">{label}</span>
      <span className="font-black text-amber-200">{'★'.repeat(value)}{'☆'.repeat(5 - value)}</span>
    </div>
  );
}

function Element({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex justify-between rounded-xl bg-black/25 px-3 py-2 text-sm">
      <span className="text-slate-300">{label}</span>
      <span className="font-bold text-white">{value}</span>
    </div>
  );
}

function Omen({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex justify-between rounded-xl bg-black/25 px-3 py-2 text-sm">
      <span className="text-slate-300">{label}</span>
      <span className="font-bold text-white">{value}</span>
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
