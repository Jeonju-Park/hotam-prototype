import { useNavigate } from 'react-router-dom'
import { ChevronRight } from 'lucide-react'
import type { Restaurant } from '../data/mock'
import { Photo } from './Placeholder'
import ScoreBadge from './ScoreBadge'
import Card from './Card'

// 식당 카드 (탐색 리스트 행) — 썸네일 + 이름 + 동네·카테고리 + 점수. 탭 → 상세.
export default function RestaurantCard({ restaurant }: { restaurant: Restaurant }) {
  const navigate = useNavigate()
  return (
    <Card
      padded={false}
      className="press flex cursor-pointer items-center gap-3 p-3"
      onClick={() => navigate(`/restaurant/${restaurant.id}`)}
    >
      <Photo className="h-16 w-16 flex-none" rounded="md" iconSize={22} />
      <div className="min-w-0 flex-1">
        <div className="truncate text-base font-semibold">{restaurant.name}</div>
        <div className="mt-0.5 text-caption text-muted">
          {restaurant.area} · {restaurant.walk} · {restaurant.category}
        </div>
      </div>
      <div className="flex flex-none flex-col items-end gap-1">
        <ScoreBadge score={restaurant.curation} size="md" confident={!restaurant.thin} />
        <ChevronRight size={20} strokeWidth={1.75} className="text-faint" />
      </div>
    </Card>
  )
}
