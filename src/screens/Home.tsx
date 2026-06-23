import { useNavigate } from 'react-router-dom'
import { Bell } from 'lucide-react'
import { posts, recommendedIds, getRestaurant } from '../data/mock'
import Screen from '../components/Screen'
import AppBar, { Logo } from '../components/AppBar'
import BottomNav from '../components/BottomNav'
import PostCard from '../components/PostCard'
import EmptyState from '../components/EmptyState'
import { Photo } from '../components/Placeholder'

// 추천 스트립 카드 (작게)
function StripCard({ id }: { id: string }) {
  const navigate = useNavigate()
  const r = getRestaurant(id)
  if (!r) return null
  return (
    <button
      type="button"
      onClick={() => navigate(`/restaurant/${r.id}`)}
      className="press w-[124px] flex-none text-left"
    >
      <Photo className="h-[86px] w-full" rounded="md" />
      <div className="mt-2 truncate text-caption font-semibold">{r.name}</div>
      <div className="mt-px text-tiny text-muted">{r.area}</div>
    </button>
  )
}

// S7 홈 피드 (탭1)
export default function Home() {
  const navigate = useNavigate()
  const feed = posts

  return (
    <Screen
      appBar={
        <AppBar
          logo={<Logo />}
          actions={
            <button
              type="button"
              aria-label="알림"
              onClick={() => navigate('/notifications')}
              className="press flex p-1"
            >
              <Bell size={24} strokeWidth={1.75} />
            </button>
          }
        />
      }
      nav={<BottomNav />}
    >
      {feed.length === 0 ? (
        <div className="flex flex-1 items-center justify-center">
          <EmptyState
            title="아직 피드가 비어 있어요"
            description="친구를 팔로우하거나 첫 방문을 기록하면 이곳에 채워져요."
            actionLabel="친구 찾기"
            onAction={() => navigate('/search')}
          />
        </div>
      ) : (
        <div className="anim-fade">
          <div className="px-5 pb-2.5 pt-1 text-tiny font-semibold tracking-wide text-faint">
            취향 매치
          </div>
          <div className="flex gap-3 overflow-x-auto px-5 pb-4 app-scroll">
            {recommendedIds.map((id) => (
              <StripCard key={id} id={id} />
            ))}
          </div>
          <div className="flex flex-col gap-3 px-5 pb-5">
            {feed.map((p) => (
              <PostCard key={p.id} post={p} />
            ))}
          </div>
        </div>
      )}
    </Screen>
  )
}
