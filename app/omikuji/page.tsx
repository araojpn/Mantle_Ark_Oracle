import Link from 'next/link';
import { Header } from '@/components/Header';
import { PersonalityCard } from '@/components/PersonalityCard';
import { diagnoseWallet } from '@/lib/diagnosis';
import { isLikelyAddress } from '@/lib/safety';
import { fetchWalletObserved } from '@/lib/surf';

const DEMO = '0x8ba1f109551bd432803012645ac136ddd64dba72';

export default async function OmikujiPage({ searchParams }: { searchParams: { addr?: string } }) {
  const address = searchParams.addr && isLikelyAddress(searchParams.addr) ? searchParams.addr : DEMO;
  const observed = await fetchWalletObserved(address);
  const diagnosis = diagnoseWallet(address, observed);

  return (
    <main className="min-h-screen pb-20">
      <Header />
      <section className="mx-auto w-full max-w-6xl px-5 pt-8">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
          <Link
            href="/"
            className="text-sm font-bold text-amber-200 underline-offset-4 hover:text-amber-100 hover:underline"
          >
            ← Draw omikuji with another address
          </Link>
          <p className="text-xs text-slate-500">
            Analyzing: <span className="font-mono text-slate-400">{address}</span>
          </p>
        </div>
        <PersonalityCard diagnosis={diagnosis} />
      </section>
    </main>
  );
}