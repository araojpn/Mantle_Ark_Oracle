import Link from 'next/link';

export function Header() {
  return (
    <header className="mx-auto flex w-full max-w-6xl items-center justify-between px-5 py-6">
      <Link href="/" className="text-lg font-black tracking-tight text-white">
        Mantle Ark Oracle
      </Link>
      <nav className="flex gap-4 text-sm text-slate-300">
        <Link href="/compatibility" className="hover:text-white">Compatibility</Link>
        <Link href="/agent-guide" className="hover:text-white">Agent Guide</Link>
      </nav>
    </header>
  );
}
