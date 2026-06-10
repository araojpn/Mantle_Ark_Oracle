import { NextResponse } from 'next/server';
import { diagnosisHash } from '@/lib/hash';
import { isLikelyAddress, normalizeAddress } from '@/lib/safety';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const wallet = normalizeAddress(body.wallet || '');
    if (!isLikelyAddress(wallet)) {
      return NextResponse.json({ error: 'Invalid wallet address' }, { status: 400 });
    }

    const payload = {
      wallet,
      archetype: String(body.archetype || 'Unknown'),
      score: Number(body.score || 0),
      timestamp: Date.now()
    };

    return NextResponse.json({
      mode: 'mock-recorder',
      message: 'MVP recorder response. Replace with Mantle contract call after deployment.',
      diagnosis_hash: diagnosisHash(payload),
      explorer_url: null,
      payload
    });
  } catch {
    return NextResponse.json({ error: 'Bad request' }, { status: 400 });
  }
}
