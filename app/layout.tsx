import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Mantle Ark Omikuji',
  description: 'AI Onchain Fortune & Wallet Palm Reading for public wallets.'
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
