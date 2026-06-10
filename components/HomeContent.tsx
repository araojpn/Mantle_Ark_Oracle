'use client';

import { Header } from '@/components/Header';
import { useLanguage } from '@/components/LanguageProvider';
import { WalletInput } from '@/components/WalletInput';

export function HomeContent() {
  const { dict } = useLanguage();
  const { home } = dict;

  return (
    <main className="min-h-screen">
      <Header />

      <section className="mx-auto w-full max-w-5xl px-5 pb-16 pt-10">
        <div className="text-center">
          <p className="inline-block rounded-full border border-amber-300/30 bg-amber-400/10 px-4 py-1.5 text-xs font-bold tracking-wide text-amber-100">
            {home.badge}
          </p>
          <h1 className="mt-6 text-4xl font-black leading-tight text-white sm:text-6xl">
            {home.titleLine1}
            <br />
            <span className="text-[#ff6b6b]">{home.titleHighlight}</span>
            {home.titleLine2}
          </h1>
          <p className="mx-auto mt-5 max-w-2xl text-base leading-8 text-slate-300 sm:text-lg">
            {home.intro1}
            <strong className="font-bold text-white">{home.intro1Bold}</strong>
            {home.intro1End}
          </p>
          <p className="mx-auto mt-3 max-w-2xl text-sm leading-7 text-slate-400">{home.intro2}</p>
        </div>

        <div className="mt-10">
          <WalletInput />
        </div>

        <div className="mt-12 rounded-3xl border border-white/10 bg-white/5 p-6 sm:p-8">
          <h2 className="text-center text-xl font-black text-white sm:text-2xl">{home.addressHelpTitle}</h2>
          <p className="mt-2 text-center text-sm text-slate-400">{home.addressHelpSubtitle}</p>
          <div className="mt-6 grid gap-4 sm:grid-cols-3">
            {home.addressHelp.map((item) => (
              <div key={item.title} className="rounded-xl border border-white/10 bg-black/20 p-4 text-center">
                <h3 className="font-black text-amber-100">{item.title}</h3>
                <p className="mt-2 text-sm leading-7 text-slate-300">{item.steps}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-10 grid gap-4 sm:grid-cols-3">
          {home.steps.map((step, index) => (
            <div
              key={step.title}
              className="rounded-2xl border border-white/10 bg-white/5 p-5 text-left"
            >
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#d90000] text-sm font-black text-white">
                {index + 1}
              </span>
              <h3 className="mt-3 text-lg font-black text-white">{step.title}</h3>
              <p className="mt-2 text-sm leading-7 text-slate-300">{step.body}</p>
            </div>
          ))}
        </div>

        <div className="mt-12 rounded-3xl border border-white/10 bg-white/5 p-6 sm:p-8">
          <h2 className="text-center text-xl font-black text-white sm:text-2xl">{home.youGetTitle}</h2>
          <p className="mt-2 text-center text-sm text-slate-400">{home.youGetSubtitle}</p>
          <div className="mt-6 grid gap-4 sm:grid-cols-3">
            {home.youGet.map((item) => (
              <div key={item.title} className="rounded-xl border border-[#d90000]/20 bg-[#fffdf7]/5 p-4">
                <h3 className="font-black text-amber-100">{item.title}</h3>
                <p className="mt-2 text-sm leading-7 text-slate-300">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-10 rounded-2xl border border-white/10 bg-black/20 p-5 text-sm leading-7 text-slate-400">
          <p className="font-bold text-slate-200">{home.faqTitle}</p>
          <ul className="mt-3 space-y-2">
            {home.faq.map((item) => (
              <li key={item.q}>
                ・<strong className="text-slate-300">{item.q}</strong> → {item.a}
              </li>
            ))}
          </ul>
        </div>

        <p className="mt-8 text-center text-sm text-slate-500">
          {home.demoPrefix}{' '}
          <a
            href="/omikuji?addr=0x8ba1f109551bd432803012645ac136ddd64dba72"
            className="font-bold text-amber-200 underline-offset-4 hover:text-amber-100 hover:underline"
          >
            {home.demoLink}
          </a>
          {home.demoSuffix ? ` ${home.demoSuffix}` : null}
        </p>
      </section>
    </main>
  );
}