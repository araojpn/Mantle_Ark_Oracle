import { NextResponse } from 'next/server';
import { readJsonBody, sanitizeLabel, sanitizeScore } from '@/lib/apiSecurity';
import { diagnosisHash } from '@/lib/hash';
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

  const timestamp = Date.now();
  const record = {
    wallet,
    omikujiNumber: sanitizeLabel(body.omikujiNumber ?? body.omikuji_number),
    rank: sanitizeLabel(body.rank),
    archetype: sanitizeLabel(body.archetype) || 'Unknown',
    score: sanitizeScore(body.score),
    timestamp
  };

  const hash = diagnosisHash(record);

  return NextResponse.json({
    ok: true,
    mode: 'mock-recorder',
    message: 'Fate record prepared. Replace mock-recorder with a Mantle contract call after deployment.',
    diagnosis_hash: hash,
    explorer_url: null,
    record: {
      ...record,
      hash,
      explorer_url: null
    }
  });
}