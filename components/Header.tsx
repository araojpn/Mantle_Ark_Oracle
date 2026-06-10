import Link from 'next/link';

export function Header() {
  return (
    <header className="border-b border-white/10 bg-slate-950/70 backdrop-blur">
      <div className="mx-auto flex w-full max-w-6xl items-center justify-between px-5 py-4">
        <Link href="/" className="text-lg font-black tracking-tight text-white">
          Mantle Ark Omikuji
        </Link>
        <nav className="flex items-center gap-3 text-sm font-bold text-slate-300">
          <Link href="/compatibility" className="hover:text-white">Pair Omikuji</Link>
          <Link href="/agent-guide" className="hover:text-white">Agent Guide</Link>
        </nav>
      </div>
    </header>
  );
}
