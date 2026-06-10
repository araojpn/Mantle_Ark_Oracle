import { NextResponse } from 'next/server';
import { readJsonBody } from '@/lib/apiSecurity';
import { diagnoseWallet } from '@/lib/diagnosis';
import { fetchWalletObserved } from '@/lib/surf';
import { isLikelyAddress, normalizeAddress } from '@/lib/safety';

export async function POST(request: Request) {
  const body = await readJsonBody(request);
  if (!body) {
    return NextResponse.json({ error: 'Invalid JSON body' }, { status: 400 });
  }

  const wallet = normalizeAddress(String(body.wallet || ''));
  if (!isLikelyAddress(wallet)) {
    return NextResponse.json({ error: 'Invalid wallet address' }, { status: 400 });
  }

  try {
    const observed = await fetchWalletObserved(wallet);
    const diagnosis = diagnoseWallet(wallet, observed);
    return NextResponse.json(diagnosis);
  } catch {
    return NextResponse.json({ error: 'Unable to process wallet' }, { status: 500 });
  }
}