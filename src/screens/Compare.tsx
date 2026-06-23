import { useMemo, useState } from 'react'
import { useNavigate, Navigate } from 'react-router-dom'
import { restaurants } from '../data/mock'
import { useStore } from '../store/AppStore'
import { BANDS, computeScore } from '../lib/scoring'
import Screen from '../components/Screen'
import AppBar from '../components/AppBar'
import Card from '../components/Card'
import { Photo } from '../components/Placeholder'

interface Opponent {
  name: string
  sub: string
}

// 진행 점
function Dots({ count, active }: { count: number; active: number }) {
  return (
    <div className="flex justify-center gap-1.5">
      {Array.from({ length: count }).map((_, i) => (
        <span
          key={i}
          className={`h-1.5 rounded-full transition-all ${i === active ? 'w-[18px] bg-ink' : 'w-1.5 bg-hair'}`}
        />
      ))}
    </div>
  )
}

function CompareCard({ name, sub, onPick }: { name: string; sub: string; onPick: () => void }) {
  return (
    <Card
      padded={false}
      className="press flex-1 cursor-pointer overflow-hidden"
      onClick={onPick}
    >
      <Photo className="h-[150px] w-full" rounded="none" iconSize={26} />
      <div className="p-3">
        <div className="truncate text-base font-semibold">{name}</div>
        <div className="mt-0.5 text-micro text-muted">{sub}</div>
      </div>
    </Card>
  )
}

// S3 비교 (A vs B) — 같은 밴드끼리 2~3쌍. 선택 → 다음 쌍 → 표시점수 계산 → 완료.
export default function Compare() {
  const navigate = useNavigate()
  const { state, addRecord } = useStore()
  const draft = state.draft

  // 같은 밴드 상대 후보 (내 기록 우선, 부족하면 식당 풀)
  const opponents = useMemo<Opponent[]>(() => {
    if (!draft) return []
    const fromRecords = state.records
      .filter((r) => r.band === draft.band && r.restaurantId !== draft.restaurantId)
      .map((r) => ({ name: r.name, sub: '내 기록' }))
    let list = fromRecords
    if (list.length < 2) {
      const fill = restaurants
        .filter((r) => r.id !== draft.restaurantId)
        .map((r) => ({ name: r.name, sub: `${r.area} · ${r.category}` }))
      list = [...list, ...fill]
    }
    return list.slice(0, 3) // 2~3쌍
  }, [draft, state.records])

  const [step, setStep] = useState(0)
  const [wins, setWins] = useState(0)

  // draft 없으면(직접 진입·새로고침) 기록 시작으로 되돌림 — 렌더 중 navigate 금지, 선언적 리다이렉트.
  if (!draft) {
    return <Navigate to="/record" replace />
  }

  const total = opponents.length
  const opp = opponents[step]
  const bandLabel = BANDS[draft.band].label

  const advance = (newWon: boolean) => {
    const nextWins = wins + (newWon ? 1 : 0)
    if (step + 1 >= total) {
      const score = computeScore(draft.band, nextWins, total)
      addRecord({
        id: `rec-${Date.now()}`,
        restaurantId: draft.restaurantId,
        name: draft.name,
        band: draft.band,
        score,
      })
      // draft는 RecordDone 마운트 시 정리한다. (여기서 비우면 Compare가 리렌더되며 리다이렉트돼 완료 화면이 사라짐)
      navigate('/record/done', {
        replace: true,
        state: { name: draft.name, band: draft.band, score },
      })
    } else {
      setWins(nextWins)
      setStep((s) => s + 1)
    }
  }

  return (
    <Screen appBar={<AppBar title="비교" onBack={() => navigate(-1)} />} scroll={false}>
      <div className="flex flex-1 flex-col px-5 pt-2 anim-fade">
        <div className="text-center text-caption text-muted">'{bandLabel}'끼리 비교 중</div>
        <div className="my-5 text-center text-h1 font-bold">어디가 더 좋았어요?</div>

        <div className="flex items-stretch gap-3">
          <CompareCard
            name={draft.name}
            sub="이번 방문"
            onPick={() => advance(true)}
          />
          <div className="flex-none self-center text-base font-extrabold text-faint">vs</div>
          <CompareCard
            name={opp?.name ?? ''}
            sub={opp?.sub ?? ''}
            onPick={() => advance(false)}
          />
        </div>

        <div className="flex-1" />
        <div className="mb-4">
          <Dots count={total} active={step} />
        </div>
      </div>
    </Screen>
  )
}
