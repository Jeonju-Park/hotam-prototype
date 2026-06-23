import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { User } from 'lucide-react'
import { users, ME_ID } from '../data/mock'
import { useStore } from '../store/AppStore'
import Screen from '../components/Screen'
import AppBar from '../components/AppBar'
import Card from '../components/Card'
import Button from '../components/Button'
import Mascot from '../components/Mascot'
import { Photo } from '../components/Placeholder'

const SHARE_THRESHOLD = 6 // Top10 카드 '켜짐' 조건

// S8 공유 카드 (Top10)
export default function ShareCard() {
  const navigate = useNavigate()
  const { state } = useStore()
  const me = users.find((u) => u.id === ME_ID)!
  const [toast, setToast] = useState(false)

  const ranked = [...state.records].sort((a, b) => b.score - a.score)
  const count = state.records.length
  const locked = count < SHARE_THRESHOLD
  const top = ranked.slice(0, 10)

  const onShare = async () => {
    const text = `${me.name}님의 인생 맛집 Top ${Math.min(top.length, 10)} — 호탐`
    try {
      if (navigator.share) {
        await navigator.share({ title: '호탐', text })
      } else {
        setToast(true)
        setTimeout(() => setToast(false), 1800)
      }
    } catch {
      /* 공유 취소 — 무시 */
    }
  }

  return (
    <Screen
      appBar={<AppBar title="공유 카드" onBack={() => navigate(-1)} />}
      scroll={!locked}
      center={locked}
    >
      {locked ? (
        <div className="flex flex-col items-center px-6 text-center anim-fade">
          <Mascot size={124} />
          <div className="mt-3 text-h2 font-semibold">아직 카드가 꺼져 있어요</div>
          <div className="mt-1 max-w-[250px] text-sm leading-relaxed text-muted">
            기록 {SHARE_THRESHOLD - count}개를 더 모으면 인생 맛집 Top 10 카드에 불이 켜져요.
          </div>
          <div className="mt-4 flex gap-1.5">
            {Array.from({ length: 10 }).map((_, i) => (
              <span
                key={i}
                className={`h-2 w-2 rounded-full ${i < count ? 'bg-ink' : 'bg-hair'}`}
              />
            ))}
          </div>
          <div className="tabnum mt-2.5 text-micro text-faint">{count} / 10 기록</div>
        </div>
      ) : (
        <div className="flex flex-1 flex-col px-5 pt-2 anim-fade">
          <Card padded={false} className="flex flex-1 flex-col overflow-hidden">
            <div className="px-5 pb-3.5 pt-[18px] text-center">
              <div className="inline-flex items-center gap-1.5 rounded-md bg-surface-soft px-3 py-1.5 shadow-[inset_0_0_0_1px_#ECE8E1]">
                <span className="flex h-4 w-4 items-center justify-center rounded-sm bg-ink text-[9px] font-extrabold text-bg">
                  虎
                </span>
                <span className="text-caption font-bold">{me.name}님의 인생 맛집 Top 10</span>
              </div>
            </div>
            <div className="flex-1 px-5 pb-3 pt-1">
              {top.map((r, i) => (
                <div key={r.id} className="flex items-center gap-3 py-2">
                  <span className="tabnum w-[18px] text-caption font-extrabold text-muted">
                    {i + 1}
                  </span>
                  <Photo className="h-8 w-8 flex-none" rounded="sm" iconSize={14} />
                  <span className="flex-1 truncate text-sm font-semibold">{r.name}</span>
                </div>
              ))}
            </div>
            <div className="flex items-center justify-center gap-1.5 p-3 text-tiny font-semibold text-faint">
              <span className="flex h-[18px] w-[18px] items-center justify-center rounded-sm bg-ph">
                <User size={12} strokeWidth={1.75} />
              </span>
              호탐 · 탐이
            </div>
          </Card>
          <div className="pt-3.5">
            <Button variant="cta" size="lg" glow fullWidth onClick={onShare}>
              공유하기
            </Button>
          </div>
        </div>
      )}

      {toast && (
        <div className="pointer-events-none fixed inset-x-0 bottom-24 z-50 flex justify-center anim-fade">
          <div className="rounded-md bg-ink px-4 py-2.5 text-caption font-semibold text-surface shadow-s3">
            공유 링크가 복사됐어요
          </div>
        </div>
      )}
    </Screen>
  )
}
