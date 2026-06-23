import Mascot from './Mascot'
import Button from './Button'

interface Props {
  title: string
  description?: string
  actionLabel?: string
  onAction?: () => void
  lit?: boolean
}

// 빈/에러 상태 — 탐이 마스코트 + 한 줄 + 텍스트 버튼. 주황은 (옵션) 켜진 간판에만.
export default function EmptyState({ title, description, actionLabel, onAction, lit = false }: Props) {
  return (
    <div className="flex flex-col items-center px-6 py-10 text-center anim-fade">
      <Mascot size={132} lit={lit} className="mb-3" />
      <div className="text-h2 font-semibold text-ink">{title}</div>
      {description && (
        <div className="mt-1 max-w-[260px] text-sm leading-relaxed text-muted">{description}</div>
      )}
      {actionLabel && (
        <div className="mt-3">
          <Button variant="tertiary" size="md" onClick={onAction}>
            {actionLabel}
          </Button>
        </div>
      )}
    </div>
  )
}
