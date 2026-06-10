import Link from 'next/link';
import { Header } from '@/components/Header';
import { CompatibilityForm } from '@/components/CompatibilityForm';

export default function CompatibilityPage() {
  return (
    <main className="min-h-screen pb-20">
      <Header />
      <section className="mx-auto w-full max-w-4xl px-5 pt-8">
        <div className="mb-6">
          <Link
            href="/"
            className="text-sm font-bold text-amber-200 underline-offset-4 hover:text-amber-100 hover:underline"
          >
            ← Back to single-wallet omikuji
          </Link>
        </div>

        <div className="mb-8 text-center">
          <p className="text-xs uppercase tracking-[0.35em] text-amber-200">Pair Omikuji / 相性おみくじ</p>
          <h1 className="mt-3 font-serif text-4xl font-black text-white sm:text-5xl">Two-Wallet Pair Omikuji</h1>
          <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-slate-300">
            Paste two public wallet addresses. Mantle Ark Omikuji compares palm lines, risk omens, and protection luck
            to draw a pair fortune. Entertainment only — not investment advice.
          </p>
        </div>

        <CompatibilityForm />
      </section>
    </main>
  );
}