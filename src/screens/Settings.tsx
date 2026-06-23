import { useNavigate } from 'react-router-dom'
import { ChevronRight, Bell, User, Shield, Info, LogOut } from 'lucide-react'
import Screen from '../components/Screen'
import AppBar from '../components/AppBar'
import Card from '../components/Card'

const GROUPS = [
  {
    title: '계정',
    items: [
      { icon: User, label: '프로필 편집' },
      { icon: Bell, label: '알림 설정' },
    ],
  },
  {
    title: '정보',
    items: [
      { icon: Shield, label: '개인정보 처리방침' },
      { icon: Info, label: '버전 정보', meta: '1.0.0' },
    ],
  },
]

// 설정 — 목업 리스트.
export default function Settings() {
  const navigate = useNavigate()
  return (
    <Screen appBar={<AppBar title="설정" onBack={() => navigate(-1)} />}>
      <div className="flex flex-col gap-5 px-5 py-2 anim-fade">
        {GROUPS.map((g) => (
          <div key={g.title}>
            <div className="mb-1.5 px-1 text-tiny font-semibold tracking-wide text-muted">
              {g.title}
            </div>
            <Card padded={false} className="overflow-hidden">
              {g.items.map((it, i) => {
                const Icon = it.icon
                return (
                  <button
                    key={it.label}
                    type="button"
                    className={`press flex w-full items-center gap-3 px-4 py-3.5 text-left ${
                      i > 0 ? 'border-t border-hair' : ''
                    }`}
                  >
                    <Icon size={20} strokeWidth={1.75} className="text-muted" />
                    <span className="flex-1 text-sm font-medium">{it.label}</span>
                    {'meta' in it && it.meta ? (
                      <span className="tabnum text-caption text-faint">{it.meta}</span>
                    ) : (
                      <ChevronRight size={20} strokeWidth={1.75} className="text-faint" />
                    )}
                  </button>
                )
              })}
            </Card>
          </div>
        ))}

        <button
          type="button"
          onClick={() => navigate('/login')}
          className="press mt-1 inline-flex items-center justify-center gap-2 text-caption font-semibold text-error"
        >
          <LogOut size={18} strokeWidth={1.75} />
          로그아웃
        </button>
      </div>
    </Screen>
  )
}
