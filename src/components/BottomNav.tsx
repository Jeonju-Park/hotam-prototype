import { useNavigate, useLocation } from 'react-router-dom'
import { Home, Compass, Plus, Trophy, User } from 'lucide-react'

// 하단 내비 (5탭) — 홈 · 탐색 · 기록(중앙 FAB) · 랭킹 · 프로필.
// 활성 탭만 잉크. 기록 FAB만 주황 + glow = 화면의 유일 주황.
const TABS = [
  { key: 'home', path: '/home', icon: Home, label: '홈' },
  { key: 'explore', path: '/search', icon: Compass, label: '탐색' },
  { key: 'record', path: '/record', icon: Plus, label: '기록', fab: true },
  { key: 'ranking', path: '/ranking', icon: Trophy, label: '랭킹' },
  { key: 'profile', path: '/profile', icon: User, label: '프로필' },
] as const

export default function BottomNav() {
  const navigate = useNavigate()
  const { pathname } = useLocation()

  return (
    <nav className="relative flex h-[60px] flex-none items-end justify-around bg-surface shadow-s2">
      {TABS.map((t) => {
        const Icon = t.icon
        const active = pathname === t.path || pathname.startsWith(t.path + '/')

        if ('fab' in t && t.fab) {
          return (
            <button
              key={t.key}
              type="button"
              onClick={() => navigate(t.path)}
              aria-label={t.label}
              className="flex flex-1 flex-col items-center"
            >
              <span className="press -mt-[22px] flex h-14 w-14 items-center justify-center rounded-lg bg-primary text-white shadow-glow">
                <Plus size={24} strokeWidth={2.25} />
              </span>
              <span className="mb-2 mt-1 text-tiny font-semibold text-muted">{t.label}</span>
            </button>
          )
        }

        return (
          <button
            key={t.key}
            type="button"
            onClick={() => navigate(t.path)}
            aria-label={t.label}
            aria-current={active ? 'page' : undefined}
            className={`flex h-full flex-1 flex-col items-center justify-center gap-0.5 ${
              active ? 'text-ink' : 'text-faint'
            }`}
          >
            <Icon size={24} strokeWidth={active ? 2 : 1.75} />
            <span className="text-tiny font-semibold">{t.label}</span>
          </button>
        )
      })}
    </nav>
  )
}
