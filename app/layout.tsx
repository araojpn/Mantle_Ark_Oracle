import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Mantle Ark Omikuji — アドレスを貼るだけAIおみくじ',
  description:
    'ウォレットアドレスを貼るだけで、公開オンチェーンデータから日本式おみくじを表示。接続不要・読み取り専用。'
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ja">
      <body>{children}</body>
    </html>
  );
}
