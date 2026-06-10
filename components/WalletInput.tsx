'use client';

import { useState, useTransition, type FormEvent, type KeyboardEvent } from 'react';
import { useRouter } from 'next/navigation';

const SAMPLE = '0x8ba1f109551bd432803012645ac136ddd64dba72';

export function WalletInput() {
  const router = useRouter();
  const [address, setAddress] = useState('');
  const [error, setError] = useState('');
  const [isDrawing, setIsDrawing] = useState(false);
  const [isPending, startTransition] = useTransition();

  function goToOmikuji(value: string) {
    const trimmed = value.trim() || SAMPLE;
    if (!/^0x[a-fA-F0-9]{40}$/.test(trimmed)) {
      setError('Enter a 40-character wallet address starting with 0x. Leave empty to use the demo address.');
      return;
    }
    setIsDrawing(true);
    startTransition(() => {
      router.push(`/omikuji?addr=${encodeURIComponent(trimmed)}`);
    });
  }

  function onSubmit(event: FormEvent) {
    event.preventDefault();
    goToOmikuji(address);
  }

  function onKeyDown(event: KeyboardEvent<HTMLInputElement>) {
    if (event.key === 'Enter') {
      event.preventDefault();
      goToOmikuji(address);
    }
  }

  function tryDemo() {
    setAddress('');
    setError('');
    goToOmikuji(SAMPLE);
  }

  const busy = isDrawing || isPending;

  return (
    <form onSubmit={onSubmit} className="w-full rounded-3xl border-2 border-purple-400/30 bg-white/10 p-6 shadow-glow backdrop-blur sm:p-8">
      <div className="text-center">
        <p className="text-xs font-bold uppercase tracking-[0.28em] text-amber-200">Step 1 — Only this</p>
        <h2 className="mt-2 text-2xl font-black text-white sm:text-3xl">Paste your wallet address</h2>
        <p className="mt-2 text-sm text-slate-300">No connect · No private key · Public address only</p>
      </div>

      <div className="mt-6 flex flex-col gap-3 sm:flex-row">
        <input
          value={address}
          onChange={(event) => {
            setAddress(event.target.value);
            setError('');
          }}
          onKeyDown={onKeyDown}
          placeholder="Paste 0x... here (empty = demo)"
          aria-label="Wallet address"
          className="min-h-14 flex-1 rounded-2xl border border-white/15 bg-black/40 px-5 text-base text-white outline-none placeholder:text-slate-500 focus:border-amber-300 focus:ring-2 focus:ring-amber-300/20"
        />
        <button
          type="submit"
          disabled={busy}
          className="min-h-14 shrink-0 rounded-2xl bg-[#d90000] px-8 text-lg font-black text-white transition hover:bg-[#b80000] disabled:cursor-wait disabled:opacity-70"
        >
          {busy ? 'Drawing omikuji…' : 'Draw omikuji'}
        </button>
      </div>

      {error ? <p className="mt-3 text-sm text-rose-300">{error}</p> : null}

      <div className="mt-4 flex flex-col items-center justify-between gap-3 sm:flex-row">
        <button
          type="button"
          onClick={tryDemo}
          disabled={busy}
          className="text-sm font-bold text-amber-200 underline-offset-4 hover:text-amber-100 hover:underline disabled:opacity-60"
        >
          Try the demo address first →
        </button>
        <p className="text-xs text-slate-400">Press Enter to draw</p>
      </div>
    </form>
  );
}