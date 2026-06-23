import type { HTMLAttributes, ReactNode } from 'react'

interface Props extends HTMLAttributes<HTMLDivElement> {
  padded?: boolean
  children: ReactNode
}

// 카드 — 흰 면, radius 12, shadow-s1, 테두리 없음.
export default function Card({ padded = true, children, className = '', ...rest }: Props) {
  return (
    <div
      className={`rounded-lg bg-surface text-ink shadow-s1 ${padded ? 'p-4' : ''} ${className}`}
      {...rest}
    >
      {children}
    </div>
  )
}
