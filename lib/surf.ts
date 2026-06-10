import { getMockObserved } from './mockWallet';
import type { WalletObserved } from './types';

// SurfAI adapter boundary.
// MVP behavior: deterministic mock fallback, so demos never fail.
// Later replacement: call SurfAI here and map response into WalletObserved.
export async function fetchWalletObserved(wallet: string): Promise<WalletObserved> {
  const surfApiKey = process.env.SURF_API_KEY;

  if (!surfApiKey) {
    return getMockObserved(wallet);
  }

  try {
    // Keep this intentionally conservative until the real SurfAI endpoint is fixed.
    // Replace with actual SurfAI request and response mapping.
    return getMockObserved(wallet);
  } catch {
    return getMockObserved(wallet);
  }
}
