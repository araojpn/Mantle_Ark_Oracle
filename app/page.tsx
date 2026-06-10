import Link from 'next/link';
import { Header } from '@/components/Header';
import { WalletInput } from '@/components/WalletInput';

export default function HomePage() {
  return (
    <main className="min-h-screen">
      <Header />
      <section className="mx-auto flex w-full max-w-6xl flex-col items-center px-5 pb-20 pt-12 text-center">
        <div className="rounded-full border border-amber-300/30 bg-amber-400/10 px-4 py-2 text-sm font-bold text-amber-100">
          SurfAI Omikuji — Analyze → Risk Omens → Mantle DeFi Research
        </div>
        <h1 className="mt-7 max-w-4xl text-5xl font-black tracking-tight text-white sm:text-7xl">
          AI wallet agent with Japanese omikuji fortune.
        </h1>
        <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-300">
          Paste a public wallet address. SurfAI analyzes onchain palm lines, judges risk, draws an omikuji fortune,
          and returns three Mantle DeFi lucky research paths — learning prompts only, not trade instructions.
        </p>
        <div className="mt-10 w-full max-w-3xl">
          <WalletInput />
        </div>
        <div className="mt-6 flex flex-col gap-3 sm:flex-row">
          <Link href="/compatibility" className="rounded-2xl border border-white/15 px-5 py-3 font-bold text-white hover:bg-white/10">
            Pair Omikuji
          </Link>
          <Link href="/agent-guide" className="rounded-2xl border border-white/15 px-5 py-3 font-bold text-white hover:bg-white/10">
            Agent Guide
          </Link>
        </div>
      </section>
    </main>
  );
}
