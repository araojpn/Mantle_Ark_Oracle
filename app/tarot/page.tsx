import { redirect } from 'next/navigation';
import { isLikelyAddress } from '@/lib/safety';

/** Legacy path — redirect to /omikuji while preserving wallet query. */
export default function TarotRedirectPage({ searchParams }: { searchParams: { addr?: string } }) {
  const addr = searchParams.addr && isLikelyAddress(searchParams.addr) ? searchParams.addr : undefined;
  redirect(addr ? `/omikuji?addr=${encodeURIComponent(addr)}` : '/omikuji');
}