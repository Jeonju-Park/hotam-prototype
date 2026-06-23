import { ImageIcon, User } from 'lucide-react'

// 사진/일러스트 목업 — 회색 면(bg-ph) + 중앙 이미지 라인 아이콘. 와이어프레임임을 표시.
interface PhotoProps {
  className?: string
  rounded?: 'none' | 'sm' | 'md' | 'lg'
  iconSize?: number
  label?: string
}

const roundMap = { none: '', sm: 'rounded-sm', md: 'rounded-md', lg: 'rounded-lg' }

export function Photo({ className = '', rounded = 'md', iconSize = 28, label }: PhotoProps) {
  return (
    <div
      className={`flex flex-col items-center justify-center gap-1.5 bg-ph text-faint ${roundMap[rounded]} ${className}`}
    >
      <ImageIcon size={iconSize} strokeWidth={1.75} />
      {label && <span className="text-tiny font-semibold tracking-wide">{label}</span>}
    </div>
  )
}

// 원형 아바타 플레이스홀더
export function Avatar({ size = 36, className = '' }: { size?: number; className?: string }) {
  return (
    <div
      className={`flex items-center justify-center rounded-full bg-ph text-faint flex-none ${className}`}
      style={{ width: size, height: size }}
    >
      <User size={Math.round(size * 0.56)} strokeWidth={1.75} />
    </div>
  )
}
