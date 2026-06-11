import type { Metadata } from 'next';
import { Analytics } from '@vercel/analytics/next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Mantle Ark Omikuji — Paste address · AI omikuji',
  description:
    'Paste a wallet address to draw a Japanese-style AI omikuji from public onchain data. No wallet connection. Read-only.'
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        {children}
        <Analytics />
      </body>
    </html>
  );
}
