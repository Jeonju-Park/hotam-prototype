import type { ReactNode } from 'react'
import { ChevronLeft } from 'lucide-react'

interface Props {
  title?: string
  logo?: ReactNode
  actions?: ReactNode
  onBack?: () => void
}

// 앱바 — h52, 좌 타이틀/로고, 우 액션(알림 종 등). 그림자 없음.
export default function AppBar({ title, logo, actions, onBack }: Props) {
  return (
    <header className="flex h-[52px] flex-none items-center gap-2 bg-bg px-5">
      {onBack && (
        <button
          type="button"
          onClick={onBack}
          aria-label="뒤로"
          className="press -ml-1 flex p-1 text-ink"
        >
          <ChevronLeft size={24} strokeWidth={1.75} />
        </button>
      )}
      <div className="min-w-0 flex-1">
        {logo || (
          <h1 className="m-0 truncate text-h1 font-bold text-ink">{title}</h1>
        )}
      </div>
      {actions && <div className="flex flex-none items-center gap-1 text-ink">{actions}</div>}
    </header>
  )
}

// 로고 — 라이트박스 칩 + 호탐
export function Logo() {
  return (
    <span className="inline-flex items-center gap-2">
      <span className="flex h-[26px] w-[26px] items-center justify-center rounded-md bg-ink text-[13px] font-extrabold text-bg">
        虎
      </span>
      <span className="text-h1 font-extrabold tracking-tight">호탐</span>
    </span>
  )
}
