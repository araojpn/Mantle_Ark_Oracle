import type { Metadata } from 'next';
import { LanguageProvider } from '@/components/LanguageProvider';
import './globals.css';

export const metadata: Metadata = {
  title: 'Mantle Ark Omikuji — Paste address · AI omikuji',
  description:
    'Paste a wallet address to draw a Japanese-style AI omikuji from public onchain data. No wallet connection. Read-only.'
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <LanguageProvider>{children}</LanguageProvider>
      </body>
    </html>
  );
}
