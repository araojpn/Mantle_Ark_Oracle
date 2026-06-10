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

    const scoreInput = Number(body.score);
    const score = Number.isFinite(scoreInput) ? Math.max(0, Math.min(100, scoreInput)) : 0;
    const timestamp = Date.now();
    const payload = {
      wallet,
      archetype: String(body.archetype || 'Unknown'),
      score,
      omikujiNumber: String(body.omikujiNumber || body.omikuji_number || ''),
      rank: String(body.rank || 'Unknown'),
      timestamp
    };
    const hash = diagnosisHash(payload);

    return NextResponse.json({
      ok: true,
      mode: 'mock-recorder',
      message: 'Fate record prepared. Replace mock-recorder with a Mantle contract call after deployment.',
      diagnosis_hash: hash,
      explorer_url: null,
      record: {
        wallet,
        omikujiNumber: payload.omikujiNumber,
        rank: payload.rank,
        archetype: payload.archetype,
        score,
        hash,
        timestamp,
        explorer_url: null
      },
      payload
    });
  } catch {
    return NextResponse.json({ error: 'Bad request' }, { status: 400 });
  }
}
