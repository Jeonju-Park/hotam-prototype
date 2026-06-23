interface Props {
  options: string[]
  value: string
  onChange: (v: string) => void
  className?: string
}

// 세그먼트 토글 — 선택된 항목만 흰 면 + 은은한 그림자 + 잉크. (지도/리스트, 친구/전체 등)
export default function Segmented({ options, value, onChange, className = '' }: Props) {
  return (
    <div
      className={`flex w-full gap-1 rounded-md bg-surface-soft p-1 shadow-[inset_0_0_0_1px_#ECE8E1] ${className}`}
    >
      {options.map((o) => {
        const on = o === value
        return (
          <button
            key={o}
            type="button"
            onClick={() => onChange(o)}
            className={[
              'flex-1 rounded-sm py-1.5 text-caption font-semibold whitespace-nowrap transition-colors',
              on ? 'bg-surface text-ink shadow-s1' : 'bg-transparent text-muted',
            ].join(' ')}
          >
            {o}
          </button>
        )
      })}
    </div>
  )
}
