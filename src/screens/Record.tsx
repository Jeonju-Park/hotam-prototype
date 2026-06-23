import { useNavigate, useSearchParams } from 'react-router-dom'
import { getRestaurant, restaurants } from '../data/mock'
import { useStore } from '../store/AppStore'
import { BANDS } from '../lib/scoring'
import type { Band } from '../data/mock'
import Screen from '../components/Screen'
import AppBar from '../components/AppBar'
import BottomNav from '../components/BottomNav'
import Card from '../components/Card'
import Button from '../components/Button'
import { Photo } from '../components/Placeholder'
import RestaurantCard from '../components/RestaurantCard'

// S2 방문 기록 (수준 택1) — rid 없으면 식당 먼저 선택.
export default function Record() {
  const navigate = useNavigate()
  const [params] = useSearchParams()
  const rid = params.get('rid') ?? ''
  const r = getRestaurant(rid)
  const { setDraft } = useStore()

  // rid 없음 → 식당 선택(피커). /record 는 탭이므로 하단 내비 유지(홈 등으로 빠져나갈 수 있게).
  if (!r) {
    return (
      <Screen appBar={<AppBar title="기록하기" />} nav={<BottomNav />}>
        <div className="px-5 anim-fade">
          <div className="mb-1 mt-2 text-h1 font-bold">어디를 기록할까요?</div>
          <div className="mb-4 text-caption text-muted">기록할 가게를 골라주세요</div>
          <div className="flex flex-col gap-2.5 pb-5">
            {restaurants.slice(0, 8).map((item) => (
              <RestaurantCard key={item.id} restaurant={item} />
            ))}
          </div>
        </div>
      </Screen>
    )
  }

  const pick = (band: Band) => {
    setDraft({ restaurantId: r.id, name: r.name, band })
    navigate('/record/compare')
  }

  return (
    <Screen appBar={<AppBar title="방문 기록" onBack={() => navigate(-1)} />} nav={<BottomNav />}>
      <div className="flex flex-1 flex-col px-5 pt-2 anim-fade">
        <Card padded={false} className="flex items-center gap-3 p-3">
          <Photo className="h-12 w-12 flex-none" rounded="md" iconSize={18} />
          <div>
            <div className="text-base font-semibold">{r.name}</div>
            <div className="text-micro text-muted">
              {r.area} · {r.category}
            </div>
          </div>
        </Card>

        <div className="mb-1 mt-7 text-h1 font-bold">오늘 어땠어요?</div>
        <div className="mb-[18px] text-caption text-muted">한 가지만 골라주세요</div>

        <div className="flex flex-col gap-2.5">
          {(['good', 'soso', 'bad'] as Band[]).map((b) => (
            <Button
              key={b}
              variant="secondary"
              size="lg"
              fullWidth
              className="h-16 justify-start pl-6 text-h2"
              onClick={() => pick(b)}
            >
              {BANDS[b].label}
            </Button>
          ))}
        </div>
      </div>
    </Screen>
  )
}
