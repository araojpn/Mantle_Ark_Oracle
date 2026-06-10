'use client';

import { useState, useTransition } from 'react';
import { useRouter } from 'next/navigation';

const SAMPLE = '0x8ba1f109551bd432803012645ac136ddd64dba72';

export function WalletInput() {
  const router = useRouter();
  const [address, setAddress] = useState('');
  const [error, setError] = useState('');
  const [isDrawing, setIsDrawing] = useState(false);
  const [isPending, startTransition] = useTransition();

  function submit() {
    const value = address.trim() || SAMPLE;
    if (!/^0x[a-fA-F0-9]{40}$/.test(value)) {
      setError('Enter a valid 0x wallet address, or leave blank for demo.');
      return;
    }
    setIsDrawing(true);
    startTransition(() => {
      router.push(`/omikuji?addr=${encodeURIComponent(value)}`);
    });
  }

  return (
    <div className="w-full rounded-3xl border border-white/10 bg-white/10 p-5 shadow-glow backdrop-blur">
      <label className="text-sm font-semibold text-slate-200">Public wallet address</label>
      <div className="mt-3 flex flex-col gap-3 sm:flex-row">
        <input
          value={address}
          onChange={(event) => {
            setAddress(event.target.value);
            setError('');
          }}
          placeholder={SAMPLE}
          className="min-h-12 flex-1 rounded-2xl border border-white/10 bg-black/30 px-4 text-white outline-none ring-0 placeholder:text-slate-500 focus:border-purple-300"
        />
        <button
          onClick={submit}
          disabled={isDrawing || isPending}
          className="min-h-12 rounded-2xl bg-purple-500 px-6 font-bold text-white transition hover:bg-purple-400 disabled:cursor-wait disabled:bg-purple-300"
        >
          {isDrawing || isPending ? 'Drawing...' : 'Draw Omikuji'}
        </button>
      </div>
      {error ? <p className="mt-3 text-sm text-rose-300">{error}</p> : null}
      <p className="mt-3 text-xs text-slate-400">
        No wallet connection. Public address only. Omikuji-style reading based on public onchain signals. No owner identification or financial advice.
      </p>
    </div>
  );
}
