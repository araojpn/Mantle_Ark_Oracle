import Link from 'next/link';

export function Header() {
  return (
    <header className="border-b border-white/10 bg-slate-950/70 backdrop-blur">
      <div className="mx-auto flex w-full max-w-6xl items-center justify-between gap-4 px-5 py-4">
        <Link href="/" className="shrink-0 text-lg font-black tracking-tight text-white">
          Mantle Ark Omikuji
        </Link>
        <div className="flex items-center gap-4 text-xs font-semibold">
          <Link href="/compatibility" className="text-amber-200 hover:text-amber-100">
            Pair Omikuji
          </Link>
          <p className="text-slate-400">Paste address only</p>
        </div>
      </div>
    </header>
  );
}