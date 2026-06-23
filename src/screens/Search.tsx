import { useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Search as SearchIcon, MapPin } from 'lucide-react'
import { restaurants } from '../data/mock'
import Screen from '../components/Screen'
import AppBar from '../components/AppBar'
import BottomNav from '../components/BottomNav'
import Chip from '../components/Chip'
import Segmented from '../components/Segmented'
import RestaurantCard from '../components/RestaurantCard'
import Button from '../components/Button'
import Mascot from '../components/Mascot'
import Card from '../components/Card'
import { Photo } from '../components/Placeholder'
import ScoreBadge from '../components/ScoreBadge'

const FILTERS = ['근처', '한식', '카페', '술집', '국수', '일식'] as const

// 필터 → 카테고리 매칭 키워드
const FILTER_MATCH: Record<string, (cat: string) => boolean> = {
  근처: () => true,
  한식: (c) => /한식|백반|국물|전/.test(c),
  카페: (c) => /카페|디저트|베이커리|브런치/.test(c),
  술집: (c) => /안주|호프/.test(c),
  국수: (c) => /국수|분식|만두|떡볶이/.test(c),
  일식: (c) => /일식|우동|라멘/.test(c),
}

// S9 탐색 (탭2)
export default function Search() {
  const navigate = useNavigate()
  const [q, setQ] = useState('')
  const [filter, setFilter] = useState<string>('근처')
  const [view, setView] = useState('리스트')

  const results = useMemo(() => {
    const term = q.trim()
    return restaurants.filter((r) => {
      const byText =
        !term || r.name.includes(term) || r.area.includes(term) || r.category.includes(term)
      const byFilter = (FILTER_MATCH[filter] ?? (() => true))(r.category)
      return byText && byFilter
    })
  }, [q, filter])

  return (
    <Screen
      appBar={<AppBar title="탐색" />}
      nav={<BottomNav />}
    >
      <div className="px-5 pb-3">
        <div className="flex h-12 items-center gap-2 rounded-md bg-surface-soft px-3.5 shadow-[inset_0_0_0_1px_#ECE8E1]">
          <SearchIcon size={20} strokeWidth={1.75} className="text-faint" />
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="동네·식당 검색"
            className="min-w-0 flex-1 bg-transparent text-base text-ink outline-none placeholder:text-faint"
          />
        </div>
      </div>

      <div className="flex gap-2 overflow-x-auto px-5 pb-3.5 app-scroll">
        {FILTERS.map((f) => (
          <Chip key={f} selected={filter === f} onClick={() => setFilter(f)}>
            {f}
          </Chip>
        ))}
      </div>

      <div className="px-5 pb-3.5">
        <Segmented options={['리스트', '지도']} value={view} onChange={setView} />
      </div>

      {view === '리스트' ? (
        results.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center px-6 text-center anim-fade">
            <Mascot size={120} />
            <div className="mt-3 text-h2 font-semibold">검색 결과가 없어요</div>
            <div className="mt-1 max-w-[240px] text-sm leading-relaxed text-muted">
              아직 호탐에 없는 식당일 수 있어요. 직접 추가하면 탐이가 찾아가요.
            </div>
            <div className="mt-4">
              <Button variant="secondary" size="md" onClick={() => navigate('/add-restaurant')}>
                식당 추가하기
              </Button>
            </div>
          </div>
        ) : (
          <div className="flex flex-col gap-2.5 px-5 pb-5 anim-fade">
            {results.map((r) => (
              <RestaurantCard key={r.id} restaurant={r} />
            ))}
            <div className="pt-1 text-center">
              <Button variant="tertiary" size="sm" onClick={() => navigate('/add-restaurant')}>
                찾는 식당이 없어요? 추가하기
              </Button>
            </div>
          </div>
        )
      ) : (
        <div className="relative mx-5 mb-5 flex-1 overflow-hidden rounded-md bg-ph anim-fade">
          <div className="absolute inset-0 flex items-center justify-center text-tiny font-semibold text-faint">
            지도
          </div>
          {[
            [70, 120],
            [220, 200],
            [130, 360],
            [260, 440],
          ].map(([x, y], i) => (
            <span
              key={i}
              className={i === 0 ? 'absolute text-ink' : 'absolute text-muted'}
              style={{ left: x, top: y }}
            >
              <MapPin size={i === 0 ? 30 : 24} strokeWidth={1.75} />
            </span>
          ))}
          {results[0] && (
            <Card
              padded={false}
              className="press absolute inset-x-4 bottom-4 flex cursor-pointer items-center gap-3 p-3"
              onClick={() => navigate(`/restaurant/${results[0].id}`)}
            >
              <Photo className="h-12 w-12 flex-none" rounded="md" iconSize={18} />
              <div className="min-w-0 flex-1">
                <div className="truncate text-sm font-semibold">{results[0].name}</div>
                <div className="text-micro text-muted">
                  {results[0].area} · {results[0].category}
                </div>
              </div>
              <ScoreBadge score={results[0].curation} size="md" />
            </Card>
          )}
        </div>
      )}
    </Screen>
  )
}
