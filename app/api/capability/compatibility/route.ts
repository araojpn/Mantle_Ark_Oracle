import { NextResponse } from 'next/server';
import { compareWallets } from '@/lib/compatibility';
import { isLikelyAddress, normalizeAddress } from '@/lib/safety';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const walletA = normalizeAddress(body.wallet_a || body.walletA || '');
    const walletB = normalizeAddress(body.wallet_b || body.walletB || '');
    if (!isLikelyAddress(walletA) || !isLikelyAddress(walletB)) {
      return NextResponse.json({ error: 'Invalid wallet address' }, { status: 400 });
    }
    const result = await compareWallets(walletA, walletB);
    return NextResponse.json(result);
  } catch {
    return NextResponse.json({ error: 'Bad request' }, { status: 400 });
  }
}
