import { Header } from '@/components/Header';
import { CompatibilityForm } from '@/components/CompatibilityForm';

export default function CompatibilityPage() {
  return (
    <main className="min-h-screen pb-20">
      <Header />
      <section className="mx-auto w-full max-w-6xl px-5 pt-12 text-center">
        <p className="text-xs uppercase tracking-[0.35em] text-cyan-200">Onchain Compatibility</p>
        <h1 className="mt-4 text-4xl font-black text-white sm:text-6xl">Two wallets. One fate.</h1>
        <p className="mx-auto mt-5 max-w-2xl text-slate-300">
          Compare risk style, activity, token breadth, and DeFi behavior. Public addresses only.
        </p>
        <div className="mt-9 text-left">
          <CompatibilityForm />
        </div>
      </section>
    </main>
  );
}
