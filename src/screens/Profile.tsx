import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Settings } from 'lucide-react'
import { users, ME_ID, tasteDna } from '../data/mock'
import { useStore, type RecordItem } from '../store/AppStore'
import { BANDS } from '../lib/scoring'
import type { Band } from '../data/mock'
import Screen from '../components/Screen'
import AppBar from '../components/AppBar'
import BottomNav from '../components/BottomNav'
import Card from '../components/Card'
import Button from '../components/Button'
import Segmented from '../components/Segmented'
import ScoreBadge from '../components/ScoreBadge'
import EmptyState from '../components/EmptyState'
import { Avatar, Photo } from '../components/Placeholder'

function Stat({ n, label }: { n: number; label: string }) {
  return (
    <div className="flex-1 text-center">
      <div className="tabnum text-base font-bold">{n}</div>
      <div className="mt-0.5 text-tiny text-muted">{label}</div>
    </div>
  )
}

function DnaBar({ label, pct }: { label: string; pct: number }) {
  return (
    <div className="mb-2 flex items-center gap-2.5">
      <span className="w-[52px] flex-none text-micro text-muted">{label}</span>
      <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-hair">
        <div className="h-full rounded-full bg-ink" style={{ width: `${pct}%` }} />
      </div>
    </div>
  )
}

// S10 프로필 (탭5)
export default function Profile() {
  const navigate = useNavigate()
  const { state, visitedCount } = useStore()
  const me = users.find((u) => u.id === ME_ID)!
  const [tab, setTab] = useState('가본 곳')

  const goodList = state.records.filter((r) => r.band === 'good')

  return (
    <Screen
      appBar={
        <AppBar
          title="프로필"
          actions={
            <button
              type="button"
              aria-label="설정"
              onClick={() => navigate('/settings')}
              className="press flex p-1"
            >
              <Settings size={24} strokeWidth={1.75} />
            </button>
          }
        />
      }
      nav={<BottomNav />}
    >
      <div className="px-5 anim-fade">
        <div className="mb-4 flex items-center gap-3.5">
          <Avatar size={56} />
          <div>
            <div className="text-h1 font-bold">{me.name}</div>
            <div className="mt-0.5 text-caption text-muted">{me.bio}</div>
          </div>
        </div>

        <Card className="mb-4 flex px-2 py-3.5">
          <Stat n={visitedCount} label="가본 곳" />
          <Stat n={me.followers} label="팔로워" />
          <Stat n={me.following} label="팔로잉" />
        </Card>

        <div className="mb-2.5 text-tiny font-semibold tracking-wide text-muted">취향 DNA</div>
        {tasteDna.map((d) => (
          <DnaBar key={d.label} label={d.label} pct={d.pct} />
        ))}

        <div className="my-4">
          <Segmented options={['가본 곳', '위시', '지도']} value={tab} onChange={setTab} />
        </div>

        {tab === '가본 곳' && (
          <GradeSections records={state.records} />
        )}
        {tab === '위시' && (
          <EmptyState title="위시리스트가 비어 있어요" description="가고 싶은 가게를 저장해보세요." />
        )}
        {tab === '지도' && (
          <div className="relative mb-2 h-[220px] overflow-hidden rounded-md bg-ph">
            <div className="absolute inset-0 flex items-center justify-center text-tiny font-semibold text-faint">
              지도
            </div>
          </div>
        )}

        {tab === '가본 곳' && goodList.length > 0 && (
          <button
            type="button"
            onClick={() => navigate('/profile/list')}
            className="press my-2 w-full text-center text-caption font-semibold text-muted"
          >
            전체 리스트 보기
          </button>
        )}
      </div>

      <div className="mt-auto bg-bg px-5 pb-4 pt-2">
        <Button variant="secondary" size="md" fullWidth onClick={() => navigate('/share-card')}>
          공유 카드 만들기
        </Button>
      </div>
    </Screen>
  )
}

// 등급(밴드) 섹션 — 프로필 미리보기용 (밴드별 상위 2곳)
function GradeSections({ records }: { records: RecordItem[] }) {
  const navigate = useNavigate()
  const bands: Band[] = ['good', 'soso', 'bad']
  const has = bands.some((b) => records.some((r) => r.band === b))
  if (!has) {
    return (
      <div className="py-2 text-center text-caption text-muted">
        아직 기록이 없어요. 가게를 기록해보세요.
      </div>
    )
  }
  return (
    <div>
      {bands.map((b) => {
        const list = records.filter((r) => r.band === b)
        if (list.length === 0) return null
        return (
          <div key={b} className="mb-2">
            <div className="mb-0.5 text-tiny font-semibold tracking-wide text-muted">
              {BANDS[b].label} · {list.length}곳
            </div>
            {list.slice(0, 2).map((r) => (
              <button
                key={r.id}
                type="button"
                onClick={() => navigate(`/restaurant/${r.restaurantId}`)}
                className="flex w-full items-center gap-2.5 py-2.5 text-left"
              >
                <Photo className="h-10 w-10 flex-none" rounded="md" iconSize={16} />
                <div className="flex-1 text-base font-semibold">{r.name}</div>
                <ScoreBadge score={r.score} size="sm" />
              </button>
            ))}
          </div>
        )
      })}
    </div>
  )
}
