'use client';

import { useState, type KeyboardEvent } from 'react';
import { compareWalletsMock } from '@/lib/compatibilityMock';
import type { CompatibilityResult as CompatibilityResultType } from '@/lib/types';
import { CompatibilityResult } from './CompatibilityResult';

const SAMPLE_A = '0x8ba1f109551bd432803012645ac136ddd64dba72';
const SAMPLE_B = '0x742d35cc6634c0532925a3b844bc454e4438f44e';

export function CompatibilityForm() {
  const [walletA, setWalletA] = useState('');
  const [walletB, setWalletB] = useState('');
  const [result, setResult] = useState<CompatibilityResultType | null>(null);
  const [error, setError] = useState('');
  const [usedFallback, setUsedFallback] = useState(false);
  const [loading, setLoading] = useState(false);

  async function submit() {
    const a = walletA.trim() || SAMPLE_A;
    const b = walletB.trim() || SAMPLE_B;
    if (!/^0x[a-fA-F0-9]{40}$/.test(a) || !/^0x[a-fA-F0-9]{40}$/.test(b)) {
      setError('Enter two valid 0x wallet addresses, or leave blank for demo.');
      return;
    }
    setLoading(true);
    setError('');
    setUsedFallback(false);
    try {
      const res = await fetch('/api/capability/compatibility', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ wallet_a: a, wallet_b: b })
      });
      if (!res.ok) throw new Error('request failed');
      setResult(await res.json());
    } catch {
      setResult(compareWalletsMock(a, b));
      setUsedFallback(true);
    } finally {
      setLoading(false);
    }
  }

  function onKeyDown(event: KeyboardEvent) {
    if (event.key === 'Enter') submit();
  }

  return (
    <div className="mx-auto w-full max-w-4xl">
      <div className="rounded-2xl border-2 border-[#d90000]/40 bg-[#fffdf7]/5 p-5 shadow-glow backdrop-blur">
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#ff8a8a]">Pair Omikuji Form / 相性入力</p>
        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          <Input
            label="Wallet A"
            value={walletA}
            setValue={setWalletA}
            placeholder={SAMPLE_A}
            onKeyDown={onKeyDown}
          />
          <Input
            label="Wallet B"
            value={walletB}
            setValue={setWalletB}
            placeholder={SAMPLE_B}
            onKeyDown={onKeyDown}
          />
        </div>
        <p className="mt-3 text-xs leading-6 text-slate-400">
          Leave blank to use demo addresses. Press Enter or click the button to draw.
        </p>
        {error ? <p className="mt-3 text-sm text-rose-300">{error}</p> : null}
        <button
          onClick={submit}
          disabled={loading}
          className="mt-4 rounded-xl bg-[#d90000] px-6 py-3 font-black text-white transition hover:bg-[#b80000] disabled:opacity-60"
        >
          {loading ? 'Drawing…' : 'Draw Pair Omikuji / 相性おみくじを引く'}
        </button>
      </div>

      {usedFallback ? (
        <p className="mt-4 rounded-xl border border-amber-300/30 bg-amber-400/10 px-4 py-3 text-sm text-amber-100">
          API unavailable — showing deterministic mock pair result from the two addresses.
        </p>
      ) : null}

      {result ? <CompatibilityResult result={result} /> : null}
    </div>
  );
}

function Input({
  label,
  value,
  setValue,
  placeholder,
  onKeyDown
}: {
  label: string;
  value: string;
  setValue: (v: string) => void;
  placeholder: string;
  onKeyDown?: (event: KeyboardEvent) => void;
}) {
  return (
    <label className="block">
      <span className="text-sm font-bold text-slate-200">{label}</span>
      <input
        value={value}
        onChange={(e) => setValue(e.target.value)}
        onKeyDown={onKeyDown}
        placeholder={placeholder}
        className="mt-2 min-h-12 w-full rounded-xl border border-white/10 bg-black/30 px-4 font-mono text-sm text-white outline-none placeholder:text-slate-500 focus:border-amber-300"
      />
    </label>
  );
}