import { useEffect } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { Check } from 'lucide-react'
import type { Band } from '../data/mock'
import { BANDS } from '../lib/scoring'
import { useStore } from '../store/AppStore'
import Card from '../components/Card'
import Button from '../components/Button'

interface DoneState {
  name?: string
  band?: Band
  score?: number
}

// 기록 완료 — 체크 + 점수 배지. addRecord는 Compare에서 이미 반영됨.
export default function RecordDone() {
  const navigate = useNavigate()
  const { clearDraft } = useStore()
  const { state } = useLocation()
  const s = (state ?? {}) as DoneState

  // 완료 화면에 안전하게 도착한 뒤 진행 중 draft 정리 (마운트 시 1회).
  useEffect(() => {
    clearDraft()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])
  const name = s.name ?? '방문'
  const band = s.band ? BANDS[s.band].label : ''
  const score = s.score ?? 0

  return (
    <div className="flex h-[100dvh] flex-col items-center justify-center bg-bg px-6 anim-fade">
      <div className="mb-2 flex h-16 w-16 items-center justify-center rounded-full bg-surface text-ink shadow-s1">
        <Check size={34} strokeWidth={2.25} className="anim-pop" />
      </div>
      <div className="text-h1 font-bold">기록 완료</div>
      <div className="mb-[18px] text-caption text-muted">
        {name}
        {band && ` · ${band}`}
      </div>

      <Card className="mb-7 flex flex-col items-center gap-1 px-10 py-5">
        <div className="text-tiny font-semibold tracking-wide text-muted">내 점수</div>
        <span className="tabnum text-display font-extrabold">{score.toFixed(1)}</span>
      </Card>

      <div className="flex w-full flex-col gap-2">
        <Button variant="cta" size="lg" glow fullWidth onClick={() => navigate('/profile/list')}>
          내 리스트 보기
        </Button>
        <Button variant="tertiary" size="md" fullWidth onClick={() => navigate('/record')}>
          계속 기록
        </Button>
      </div>
    </div>
  )
}
