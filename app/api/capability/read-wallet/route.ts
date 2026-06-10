import { NextResponse } from 'next/server';
import { diagnoseWallet } from '@/lib/diagnosis';
import { fetchWalletObserved } from '@/lib/surf';
import { isLikelyAddress, normalizeAddress } from '@/lib/safety';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const wallet = normalizeAddress(body.wallet || '');
    if (!isLikelyAddress(wallet)) {
      return NextResponse.json({ error: 'Invalid wallet address' }, { status: 400 });
    }
    const observed = await fetchWalletObserved(wallet);
    const diagnosis = diagnoseWallet(wallet, observed);
    return NextResponse.json(diagnosis);
  } catch {
    return NextResponse.json({ error: 'Bad request' }, { status: 400 });
  }
}
