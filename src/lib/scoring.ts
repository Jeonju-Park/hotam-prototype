// 수준(택1) → 밴드 → 비교 결과로 밴드 내 표시점수 (간단 mock Elo).
// 점수 직접수정 UI 없음 — 점수는 항상 이 로직으로만 산출된다.

import type { Band } from '../data/mock'

export interface BandInfo {
  band: Band
  label: string
  lo: number
  hi: number
}

export const BANDS: Record<Band, BandInfo> = {
  good: { band: 'good', label: '좋았어요', lo: 7.0, hi: 10.0 },
  soso: { band: 'soso', label: '그저그래요', lo: 4.0, hi: 6.9 },
  bad: { band: 'bad', label: '별로였어요', lo: 0.0, hi: 3.9 },
}

export const levelToBand = (level: 'good' | 'soso' | 'bad'): BandInfo => BANDS[level]

// 비교: 같은 밴드 후보들 중 A vs B 2~3쌍.
// wins = 사용자가 "이 식당이 더 좋다"고 고른 횟수, total = 비교 쌍 수.
// 밴드 중앙값을 기준으로 비교 가중치를 더해 밴드 범위 안의 표시점수를 만든다.
export function computeScore(band: Band, wins: number, total: number): number {
  const info = BANDS[band]
  const ratio = total > 0 ? wins / total : 0.5
  // 밴드 하단 40% 지점 ~ 상단까지를 비교 결과로 채운다.
  const raw = info.lo + (info.hi - info.lo) * (0.4 + 0.55 * ratio)
  const clamped = Math.min(info.hi, Math.max(info.lo, raw))
  return Math.round(clamped * 10) / 10
}

// 표시 점수 포맷 — 신뢰도 낮으면 "N점대".
export function formatScore(score: number, confident = true): string {
  return confident ? score.toFixed(1) : `${Math.floor(score)}점대`
}
