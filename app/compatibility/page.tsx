import { Header } from '@/components/Header';
import { CompatibilityForm } from '@/components/CompatibilityForm';

export default function CompatibilityPage() {
  return (
    <main className="min-h-screen pb-20">
      <Header />
      <section className="mx-auto w-full max-w-6xl px-5 pt-10">
        <div className="mb-8 text-center">
          <p className="text-xs uppercase tracking-[0.35em] text-amber-200">Pair Omikuji</p>
          <h1 className="mt-3 text-4xl font-black text-white sm:text-6xl">Two-Wallet Pair Omikuji</h1>
          <p className="mx-auto mt-4 max-w-2xl text-slate-300">
            Enter two public wallet addresses. Mantle Ark Omikuji compares palm lines, risk omens, DeFi wisdom, and
            protection luck. Entertainment only — not investment advice.
          </p>
        </div>
        <CompatibilityForm />
      </section>
    </main>
  );
}