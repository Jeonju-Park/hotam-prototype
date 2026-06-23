import { formatScore } from '../lib/scoring'

type Size = 'sm' | 'md' | 'lg'

interface Props {
  score: number
  confident?: boolean
  accent?: boolean // 화면당 1개만 주황 점수 허용 (10% 룰)
  size?: Size
  className?: string
}

const sizes: Record<Size, string> = { sm: 'text-base', md: 'text-h1', lg: 'text-display' }

// 점수 배지 — 잉크 기본, tabular 숫자. 신뢰도 낮으면 "N점대".
export default function ScoreBadge({
  score,
  confident = true,
  accent = false,
  size = 'md',
  className = '',
}: Props) {
  return (
    <span
      className={`tabnum font-bold leading-tight ${sizes[size]} ${
        accent ? 'text-primary' : 'text-ink'
      } ${className}`}
    >
      {formatScore(score, confident)}
    </span>
  )
}
