'use client';

import Link from 'next/link';
import { LanguageToggle } from '@/components/LanguageToggle';
import { useLanguage } from '@/components/LanguageProvider';

export function Header() {
  const { dict } = useLanguage();

  return (
    <header className="border-b border-white/10 bg-slate-950/70 backdrop-blur">
      <div className="mx-auto flex w-full max-w-6xl items-center justify-between gap-4 px-5 py-4">
        <Link href="/" className="shrink-0 text-lg font-black tracking-tight text-white">
          Mantle Ark Omikuji
        </Link>
        <div className="flex items-center gap-3 sm:gap-4">
          <p className="hidden text-xs font-semibold text-slate-400 md:block">{dict.headerTagline}</p>
          <LanguageToggle />
        </div>
      </div>
    </header>
  );
}