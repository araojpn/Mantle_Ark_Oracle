'use client';

import { useState } from 'react';
import type { CompatibilityResult as CompatibilityResultType } from '@/lib/types';
import { CompatibilityResult } from './CompatibilityResult';

const SAMPLE_A = '0x8ba1f109551bd432803012645ac136ddd64dba72';
const SAMPLE_B = '0x742d35cc6634c0532925a3b844bc454e4438f44e';

export function CompatibilityForm() {
  const [walletA, setWalletA] = useState('');
  const [walletB, setWalletB] = useState('');
  const [result, setResult] = useState<CompatibilityResultType | null>(null);
  const [error, setError] = useState('');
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
    try {
      const res = await fetch('/api/capability/compatibility', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ wallet_a: a, wallet_b: b })
      });
      if (!res.ok) throw new Error('request failed');
      setResult(await res.json());
    } catch {
      setError('Pair omikuji failed. Try again.');
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="mx-auto w-full max-w-4xl">
      <div className="rounded-3xl border border-white/10 bg-white/10 p-5 shadow-glow backdrop-blur">
        <div className="grid gap-3 sm:grid-cols-2">
          <Input label="Wallet A" value={walletA} setValue={setWalletA} placeholder={SAMPLE_A} />
          <Input label="Wallet B" value={walletB} setValue={setWalletB} placeholder={SAMPLE_B} />
        </div>
        {error ? <p className="mt-3 text-sm text-rose-300">{error}</p> : null}
        <button
          onClick={submit}
          disabled={loading}
          className="mt-4 rounded-2xl bg-cyan-400 px-6 py-3 font-black text-slate-950 transition hover:bg-cyan-300 disabled:opacity-60"
        >
          {loading ? 'Drawing…' : 'Draw Pair Omikuji'}
        </button>
      </div>

      {result ? <CompatibilityResult result={result} /> : null}
    </div>
  );
}

function Input({
  label,
  value,
  setValue,
  placeholder
}: {
  label: string;
  value: string;
  setValue: (v: string) => void;
  placeholder: string;
}) {
  return (
    <label className="block">
      <span className="text-sm font-bold text-slate-200">{label}</span>
      <input
        value={value}
        onChange={(e) => setValue(e.target.value)}
        placeholder={placeholder}
        className="mt-2 min-h-12 w-full rounded-2xl border border-white/10 bg-black/30 px-4 text-white outline-none placeholder:text-slate-500 focus:border-cyan-300"
      />
    </label>
  );
}