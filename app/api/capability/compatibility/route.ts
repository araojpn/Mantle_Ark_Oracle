import { NextResponse } from 'next/server';
import { readJsonBody } from '@/lib/apiSecurity';
import { compareWallets } from '@/lib/compatibility';
import { isLikelyAddress, normalizeAddress } from '@/lib/safety';

export async function POST(request: Request) {
  const body = await readJsonBody(request);
  if (!body) {
    return NextResponse.json({ error: 'Invalid JSON body' }, { status: 400 });
  }

  const walletA = normalizeAddress(String(body.wallet_a || body.walletA || ''));
  const walletB = normalizeAddress(String(body.wallet_b || body.walletB || ''));
  if (!isLikelyAddress(walletA) || !isLikelyAddress(walletB)) {
    return NextResponse.json({ error: 'Invalid wallet address' }, { status: 400 });
  }

  try {
    const result = await compareWallets(walletA, walletB);
    return NextResponse.json(result);
  } catch {
    return NextResponse.json({ error: 'Unable to compare wallets' }, { status: 500 });
  }
}