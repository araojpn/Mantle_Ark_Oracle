import Link from 'next/link';
import { Header } from '@/components/Header';
import { CompatibilityForm } from '@/components/CompatibilityForm';

export default function CompatibilityPage() {
  return (
    <main className="min-h-screen bg-slate-950 pb-20">
      <Header />
      <section className="mx-auto w-full max-w-4xl px-5 pt-8">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
          <Link
            href="/"
            className="text-sm font-bold text-amber-200 underline-offset-4 hover:text-amber-100 hover:underline"
          >
            ← Back to single-wallet omikuji
          </Link>
          <p className="rounded-full border border-[#d90000]/40 bg-[#d90000]/10 px-3 py-1 text-xs font-bold text-[#ff8a8a]">
            Pair mode / 相性モード
          </p>
        </div>

        <div className="mb-8 rounded-2xl border border-[#d90000]/30 bg-[#fffdf7]/5 px-6 py-8 text-center">
          <p className="text-xs uppercase tracking-[0.35em] text-amber-200">Pair Omikuji / 相性おみくじ</p>
          <h1 className="mt-3 font-serif text-4xl font-black text-white sm:text-5xl">Two-Wallet Pair Omikuji</h1>
          <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-slate-300">
            Paste Wallet A and Wallet B, then draw a pair fortune. Compares palm lines, risk omens, and protection luck.
            Entertainment only — not investment advice.
          </p>
        </div>

        <CompatibilityForm />
      </section>
    </main>
  );
}