import type { FortuneRank } from './types';

export const RANK_JP: Record<FortuneRank, string> = {
  'Great Blessing': '大吉',
  Blessing: '吉',
  'Middle Blessing': '中吉',
  'Small Blessing': '小吉',
  'Future Blessing': '末吉',
  Caution: '凶',
  'Great Caution': '大凶'
};

export const RANK_EN: Record<FortuneRank, string> = {
  'Great Blessing': 'Great Blessing',
  Blessing: 'Blessing',
  'Middle Blessing': 'Middle Blessing',
  'Small Blessing': 'Small Blessing',
  'Future Blessing': 'Future Blessing',
  Caution: 'Caution',
  'Great Caution': 'Great Caution'
};

export function fortuneRankJp(rank: FortuneRank): string {
  return RANK_JP[rank];
}

export function fortuneRankEn(rank: FortuneRank): string {
  return RANK_EN[rank];
}