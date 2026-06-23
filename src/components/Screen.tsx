import type { ReactNode } from 'react'

interface Props {
  appBar?: ReactNode
  nav?: ReactNode
  children: ReactNode
  scroll?: boolean
  center?: boolean // 컨텐츠 수직/수평 중앙 (빈 상태·완료 화면)
  contentClassName?: string
}

// 화면 스캐폴드 — 고정 높이 프레임 + (앱바) + 스크롤 컨텐츠 + (하단 내비).
export default function Screen({
  appBar,
  nav,
  children,
  scroll = true,
  center = false,
  contentClassName = '',
}: Props) {
  return (
    <div className="flex h-[100dvh] flex-col bg-bg">
      {appBar}
      <div
        className={[
          'flex min-h-0 flex-1 flex-col',
          scroll ? 'overflow-y-auto app-scroll' : 'overflow-hidden',
          center ? 'items-center justify-center' : '',
          contentClassName,
        ]
          .filter(Boolean)
          .join(' ')}
      >
        {children}
      </div>
      {nav}
    </div>
  )
}
