import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Pair Omikuji / 相性おみくじ — Mantle Ark Omikuji',
  description:
    'Compare two public wallet addresses for entertainment-only pair omikuji. Resonance line, conflict line, and pair rank — not investment advice.'
};

export default function CompatibilityLayout({ children }: { children: React.ReactNode }) {
  return children;
}