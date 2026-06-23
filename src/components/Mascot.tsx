// 탐이 (Tam-i) — 호탐 마스코트. 플랫·인라인 SVG.
// 일본식 라이트박스 간판 뒤에서 빼꼼 보는 호랑이. splash/onboarding/empty/error 에서만 사용.

interface Props {
  size?: number
  lit?: boolean // 간판 '켜짐' (라이트박스 글로우) — 화면당 주황 1곳 규칙과 연동
  className?: string
}

export default function Mascot({ size = 140, lit = false, className = '' }: Props) {
  const ink = '#1C1916'
  const bg = '#F6F3EE'
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 140 140"
      fill="none"
      role="img"
      aria-label="탐이 마스코트"
      className={className}
      style={{ display: 'block' }}
    >
      {/* 호랑이 머리 + 귀 */}
      <g>
        <path d="M40 44c-3-10-2-18 3-19 4-1 9 5 11 14" fill={ink} />
        <path d="M100 44c3-10 2-18-3-19-4-1-9 5-11 14" fill={ink} />
        <path d="M44 38c-1-5 0-9 2-9 2 0 4 4 5 8" fill="#FBEDE4" />
        <path d="M96 38c1-5 0-9-2-9-2 0-4 4-5 8" fill="#FBEDE4" />
        <path d="M70 26c-19 0-32 12-32 30v6h64v-6c0-18-13-30-32-30Z" fill={ink} />
        <path d="M58 34l-3 12M70 31v15M82 34l3 12" stroke={bg} strokeWidth="3" strokeLinecap="round" />
        <circle cx="60" cy="58" r="3.4" fill={bg} />
        <circle cx="80" cy="58" r="3.4" fill={bg} />
      </g>
      {/* 라이트박스 간판 (虎探) */}
      <rect
        x="34"
        y="60"
        width="72"
        height="58"
        rx="10"
        fill="#FFFFFF"
        style={{
          filter: lit
            ? 'drop-shadow(0 4px 16px rgba(229,76,0,.45))'
            : 'drop-shadow(0 2px 8px rgba(28,20,12,.10))',
        }}
      />
      <text
        x="70"
        y="86"
        textAnchor="middle"
        fontFamily="'Pretendard', system-ui, sans-serif"
        fontWeight="700"
        fontSize="22"
        fill={lit ? '#E54C00' : ink}
      >
        虎
      </text>
      <text
        x="70"
        y="110"
        textAnchor="middle"
        fontFamily="'Pretendard', system-ui, sans-serif"
        fontWeight="700"
        fontSize="22"
        fill={lit ? '#E54C00' : ink}
      >
        探
      </text>
      <rect x="66" y="54" width="8" height="8" rx="2" fill={ink} opacity="0.5" />
    </svg>
  )
}
