import { useNavigate } from 'react-router-dom'
import { Heart, MessageSquare, Share2 } from 'lucide-react'
import type { Post } from '../data/mock'
import { getRestaurant, getUser } from '../data/mock'
import { useStore } from '../store/AppStore'
import { Photo, Avatar } from './Placeholder'
import ScoreBadge from './ScoreBadge'
import Card from './Card'

// 피드 카드 — 작성자 · 식당명 · 점수 · 사진 · 노트 · 액션(좋아요 토글).
export default function PostCard({ post }: { post: Post }) {
  const navigate = useNavigate()
  const { isLiked, toggleLike } = useStore()
  const user = getUser(post.userId)
  const restaurant = getRestaurant(post.restaurantId)
  const liked = isLiked(post.id)
  const likeCount = post.likes + (liked ? 1 : 0)

  return (
    <Card>
      <div className="mb-3 flex items-center gap-2.5">
        <Avatar size={32} />
        <div className="min-w-0 flex-1">
          <div className="text-sm font-semibold">{user?.name}</div>
          <div className="text-micro text-faint">{post.time}</div>
        </div>
      </div>

      <button
        type="button"
        onClick={() => restaurant && navigate(`/restaurant/${restaurant.id}`)}
        className="mb-2.5 flex w-full items-baseline justify-between text-left"
      >
        <span className="text-base font-bold">{restaurant?.name}</span>
        <ScoreBadge score={post.score} size="md" />
      </button>

      <button
        type="button"
        onClick={() => restaurant && navigate(`/restaurant/${restaurant.id}`)}
        className="block w-full"
      >
        <Photo className="h-[172px] w-full" rounded="md" />
      </button>

      <div className="mt-3 text-sm leading-relaxed text-ink">{post.note}</div>

      <div className="mt-3.5 flex gap-5 text-muted">
        <button
          type="button"
          onClick={() => toggleLike(post.id)}
          aria-label="좋아요"
          aria-pressed={liked}
          className="press inline-flex items-center gap-1.5"
        >
          <Heart
            size={20}
            strokeWidth={1.75}
            className={liked ? 'anim-pop fill-primary text-primary' : ''}
          />
          <span className="tabnum text-micro">{likeCount}</span>
        </button>
        <span className="inline-flex items-center gap-1.5">
          <MessageSquare size={20} strokeWidth={1.75} />
          <span className="tabnum text-micro">6</span>
        </span>
        <span className="inline-flex items-center">
          <Share2 size={20} strokeWidth={1.75} />
        </span>
      </div>
    </Card>
  )
}
