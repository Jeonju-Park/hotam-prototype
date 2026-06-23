import type { ReactNode } from 'react'

interface Props {
  selected?: boolean
  onClick?: () => void
  children: ReactNode
}

// 필터/동네/카테고리 칩 — radius 4, h32. 선택 시 잉크 채움 + 흰 글자(주황 아님).
export default function Chip({ selected = false, onClick, children }: Props) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={[
        'press inline-flex h-8 flex-none items-center gap-1.5 rounded-sm px-3 text-caption font-semibold whitespace-nowrap',
        selected
          ? 'bg-ink text-surface'
          : 'bg-surface-soft text-muted shadow-[inset_0_0_0_1px_#ECE8E1]',
      ].join(' ')}
    >
      {children}
    </button>
  )
}
