'use client';

import { useLanguage } from '@/components/LanguageProvider';
import type { Locale } from '@/lib/i18n';

const OPTIONS: { locale: Locale; label: string }[] = [
  { locale: 'en', label: 'EN' },
  { locale: 'ja', label: '日本語' }
];

export function LanguageToggle() {
  const { locale, setLocale } = useLanguage();

  return (
    <div
      className="flex rounded-full border border-white/15 bg-black/30 p-0.5 text-xs font-bold"
      role="group"
      aria-label="Language"
    >
      {OPTIONS.map((option) => {
        const active = locale === option.locale;
        return (
          <button
            key={option.locale}
            type="button"
            onClick={() => setLocale(option.locale)}
            aria-pressed={active}
            className={`rounded-full px-3 py-1.5 transition ${
              active ? 'bg-amber-400/20 text-amber-100 ring-1 ring-amber-300/40' : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            {option.label}
          </button>
        );
      })}
    </div>
  );
}