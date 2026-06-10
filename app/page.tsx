import { Header } from '@/components/Header';
import { WalletInput } from '@/components/WalletInput';

const STEPS = [
  {
    title: 'Paste address',
    body: 'Copy 0x... from MetaMask account details or a block explorer. No wallet connect or signature needed.'
  },
  {
    title: 'AI reads palm lines',
    body: 'SurfAI reads public onchain data (transfers, tokens, DeFi usage, risk labels) and interprets wallet habits like palm lines.'
  },
  {
    title: 'Get your omikuji',
    body: 'Great Blessing to Great Caution, full paper sections, risk omens, and Mantle learning paths on one card. Save PNG or share on X.'
  }
] as const;

const ADDRESS_HELP = [
  { title: 'MetaMask', steps: 'Account menu → Account details → Copy' },
  { title: 'Etherscan / Explorer', steps: 'Click the 0x... address at the top of the wallet page' },
  { title: 'Other wallets', steps: 'Use Receive or Settings → Copy address (same 0x format)' }
] as const;

const YOU_GET = [
  {
    title: 'Fortune rank',
    desc: 'Great Blessing through Great Caution plus full omikuji-style sections (wish, business, travel, etc.).'
  },
  {
    title: 'Risk omens',
    desc: 'Spam tokens, bot-like activity, and similar signals as soft warnings — not accusations or investment advice.'
  },
  {
    title: 'Mantle learning paths',
    desc: 'Doc-study hints for Merchant Moe, Agni, Lendle, and more. No trade instructions.'
  }
] as const;

const FAQ = [
  { q: 'Wallet connection required?', a: 'No. Copy-paste the address string only.' },
  { q: 'Will my assets move?', a: 'No. Read-only public data only.' },
  { q: 'Investment advice?', a: 'No. Entertainment and learning hints.' },
  { q: 'Can I leave the field empty?', a: 'Yes. Submit empty to use the demo address.' },
  { q: 'Same address, same result?', a: 'Yes. Omikuji is deterministic from the address.' },
  { q: 'Chains besides Mantle?', a: 'Ethereum, Base, Arbitrum, and other configured chains.' }
] as const;

export default function HomePage() {
  return (
    <main className="min-h-screen">
      <Header />

      <section className="mx-auto w-full max-w-5xl px-5 pb-16 pt-10">
        <div className="text-center">
          <p className="inline-block rounded-full border border-amber-300/30 bg-amber-400/10 px-4 py-1.5 text-xs font-bold tracking-wide text-amber-100">
            No manual needed · Paste & draw
          </p>
          <h1 className="mt-6 text-4xl font-black leading-tight text-white sm:text-6xl">
            Draw an
            <br />
            <span className="text-[#ff6b6b]">AI omikuji</span> from your wallet address
          </h1>
          <p className="mx-auto mt-5 max-w-2xl text-base leading-8 text-slate-300 sm:text-lg">
            Mantle Ark Omikuji treats public wallet history as onchain palm lines and shows your fortune in
            Japanese omikuji style. All you do is{' '}
            <strong className="font-bold text-white">paste one address and press the button</strong>. No login,
            wallet connection, or network switch required.
          </p>
          <p className="mx-auto mt-3 max-w-2xl text-sm leading-7 text-slate-400">
            Only publicly visible data is read. No private keys or signatures. Results are entertainment and learning
            hints — not buy/sell or allocation advice.
          </p>
        </div>

        <div className="mt-10">
          <WalletInput />
        </div>

        <div className="mt-12 rounded-3xl border border-white/10 bg-white/5 p-6 sm:p-8">
          <h2 className="text-center text-xl font-black text-white sm:text-2xl">How to copy your address</h2>
          <p className="mt-2 text-center text-sm text-slate-400">Quick paths from common wallets and explorers</p>
          <div className="mt-6 grid gap-4 sm:grid-cols-3">
            {ADDRESS_HELP.map((item) => (
              <div key={item.title} className="rounded-xl border border-white/10 bg-black/20 p-4 text-center">
                <h3 className="font-black text-amber-100">{item.title}</h3>
                <p className="mt-2 text-sm leading-7 text-slate-300">{item.steps}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-10 grid gap-4 sm:grid-cols-3">
          {STEPS.map((step, index) => (
            <div key={step.title} className="rounded-2xl border border-white/10 bg-white/5 p-5 text-left">
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#d90000] text-sm font-black text-white">
                {index + 1}
              </span>
              <h3 className="mt-3 text-lg font-black text-white">{step.title}</h3>
              <p className="mt-2 text-sm leading-7 text-slate-300">{step.body}</p>
            </div>
          ))}
        </div>

        <div className="mt-12 rounded-3xl border border-white/10 bg-white/5 p-6 sm:p-8">
          <h2 className="text-center text-xl font-black text-white sm:text-2xl">What your omikuji includes</h2>
          <p className="mt-2 text-center text-sm text-slate-400">One click shows all of the following</p>
          <div className="mt-6 grid gap-4 sm:grid-cols-3">
            {YOU_GET.map((item) => (
              <div key={item.title} className="rounded-xl border border-[#d90000]/20 bg-[#fffdf7]/5 p-4">
                <h3 className="font-black text-amber-100">{item.title}</h3>
                <p className="mt-2 text-sm leading-7 text-slate-300">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-10 rounded-2xl border border-white/10 bg-black/20 p-5 text-sm leading-7 text-slate-400">
          <p className="font-bold text-slate-200">Common questions</p>
          <ul className="mt-3 space-y-2">
            {FAQ.map((item) => (
              <li key={item.q}>
                ·<strong className="text-slate-300">{item.q}</strong> → {item.a}
              </li>
            ))}
          </ul>
        </div>

        <p className="mt-8 text-center text-sm text-slate-500">
          Preview a sample result:{' '}
          <a
            href="/omikuji?addr=0x8ba1f109551bd432803012645ac136ddd64dba72"
            className="font-bold text-amber-200 underline-offset-4 hover:text-amber-100 hover:underline"
          >
            View demo omikuji
          </a>
          {' · '}
          <a
            href="/compatibility"
            className="font-bold text-amber-200 underline-offset-4 hover:text-amber-100 hover:underline"
          >
            Try pair omikuji
          </a>
        </p>
      </section>
    </main>
  );
}