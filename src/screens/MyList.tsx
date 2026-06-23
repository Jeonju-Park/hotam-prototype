import { useNavigate } from 'react-router-dom'
import { ChevronUp, ChevronDown } from 'lucide-react'
import { useStore } from '../store/AppStore'
import { BANDS } from '../lib/scoring'
import type { Band } from '../data/mock'
import Screen from '../components/Screen'
import AppBar from '../components/AppBar'
import BottomNav from '../components/BottomNav'
import ScoreBadge from '../components/ScoreBadge'
import EmptyState from '../components/EmptyState'
import { Photo } from '../components/Placeholder'

// S5 내 리스트 — 등급별 섹션 + 행(순번/이름/점수). 위/아래 화살표로 순서 교정.
export default function MyList() {
  const navigate = useNavigate()
  const { state, reorder } = useStore()
  const bands: Band[] = ['good', 'soso', 'bad']
  const empty = state.records.length === 0

  return (
    <Screen appBar={<AppBar title="내 리스트" onBack={() => navigate(-1)} />} nav={<BottomNav />} center={empty}>
      {empty ? (
        <EmptyState
          title="아직 기록이 없어요"
          description="가게를 방문 기록하면 등급별로 정리돼요."
          actionLabel="기록하러 가기"
          onAction={() => navigate('/record')}
        />
      ) : (
        <div className="px-5 pt-1 anim-fade">
          {bands.map((b) => {
            const list = state.records.filter((r) => r.band === b)
            if (list.length === 0) return null
            return (
              <div key={b} className="mb-3.5">
                <div className="mb-0.5 mt-1 text-tiny font-semibold tracking-wide text-muted">
                  {BANDS[b].label} · {list.length}곳
                </div>
                {list.map((r, i) => (
                  <div key={r.id} className="flex items-center gap-2.5 py-2.5">
                    <span className="tabnum w-4 flex-none text-caption font-bold text-muted">
                      {i + 1}
                    </span>
                    <Photo className="h-10 w-10 flex-none" rounded="md" iconSize={16} />
                    <div className="flex-1 truncate text-base font-semibold">{r.name}</div>
                    <ScoreBadge score={r.score} size="sm" />
                    <div className="ml-1 flex flex-none flex-col text-faint">
                      <button
                        type="button"
                        aria-label="위로"
                        disabled={i === 0}
                        onClick={() => reorder(r.id, -1)}
                        className="press disabled:opacity-30"
                      >
                        <ChevronUp size={18} strokeWidth={1.75} />
                      </button>
                      <button
                        type="button"
                        aria-label="아래로"
                        disabled={i === list.length - 1}
                        onClick={() => reorder(r.id, 1)}
                        className="press disabled:opacity-30"
                      >
                        <ChevronDown size={18} strokeWidth={1.75} />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )
          })}
        </div>
      )}
    </Screen>
  )
}
