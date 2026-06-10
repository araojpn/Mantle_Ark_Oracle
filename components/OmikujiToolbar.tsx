'use client';

import Link from 'next/link';
import { useLanguage } from '@/components/LanguageProvider';

export function OmikujiToolbar({ address }: { address: string }) {
  const { dict } = useLanguage();

  return (
    <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
      <Link
        href="/"
        className="text-sm font-bold text-amber-200 underline-offset-4 hover:text-amber-100 hover:underline"
      >
        {dict.omikuji.backLink}
      </Link>
      <p className="text-xs text-slate-500">
        {dict.omikuji.analyzed} <span className="font-mono text-slate-400">{address}</span>
      </p>
    </div>
  );
}