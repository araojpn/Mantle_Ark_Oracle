import { buildCompatibilityResult } from './compatibilityCore';
import { fetchWalletObserved } from './surf';
import type { CompatibilityResult } from './types';

export { buildCompatibilityResult } from './compatibilityCore';

export async function compareWallets(walletA: string, walletB: string): Promise<CompatibilityResult> {
  const [observedA, observedB] = await Promise.all([
    fetchWalletObserved(walletA),
    fetchWalletObserved(walletB)
  ]);
  return buildCompatibilityResult(walletA, walletB, observedA, observedB);
}