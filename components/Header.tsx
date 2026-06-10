import Link from 'next/link';

export function Header() {
  return (
    <header className="border-b border-white/10 bg-slate-950/70 backdrop-blur">
      <div className="mx-auto flex w-full max-w-6xl items-center justify-between px-5 py-4">
        <Link href="/" className="text-lg font-black tracking-tight text-white">
          Mantle Ark Omikuji
        </Link>
        <p className="hidden text-xs font-semibold text-slate-400 sm:block">
          アドレスを貼るだけ · Paste address only
        </p>
      </div>
    </header>
  );
}