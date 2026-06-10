import { buildCompatibilityResult } from './compatibilityCore';
import { getMockObserved } from './mockWallet';
import type { CompatibilityResult } from './types';

export function compareWalletsMock(walletA: string, walletB: string): CompatibilityResult {
  return buildCompatibilityResult(walletA, walletB, getMockObserved(walletA), getMockObserved(walletB));
}