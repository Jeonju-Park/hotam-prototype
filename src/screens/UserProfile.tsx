import { useNavigate, useParams, Navigate } from 'react-router-dom'
import { Check, UserPlus } from 'lucide-react'
import { getUser, ME_ID, restaurants } from '../data/mock'
import { useStore } from '../store/AppStore'
import Screen from '../components/Screen'
import AppBar from '../components/AppBar'
import Card from '../components/Card'
import Button from '../components/Button'
import ScoreBadge from '../components/ScoreBadge'
import { Avatar, Photo } from '../components/Placeholder'

function Stat({ n, label }: { n: number; label: string }) {
  return (
    <div className="flex-1 text-center">
      <div className="tabnum text-base font-bold">{n}</div>
      <div className="mt-0.5 text-tiny text-muted">{label}</div>
    </div>
  )
}

// 다른 유저 프로필 — 팔로우 토글.
export default function UserProfile() {
  const navigate = useNavigate()
  const { id = '' } = useParams()
  const { isFollowing, toggleFollow } = useStore()

  if (id === ME_ID) return <Navigate to="/profile" replace />

  const u = getUser(id)
  if (!u) {
    return (
      <Screen appBar={<AppBar title="프로필" onBack={() => navigate(-1)} />} center>
        <div className="text-sm text-muted">유저를 찾을 수 없어요.</div>
      </Screen>
    )
  }

  const following = isFollowing(u.id)
  // 데모용: 이 유저가 좋아한 가게 미리보기 2곳
  const preview = restaurants.slice(0, 2)

  return (
    <Screen appBar={<AppBar title="프로필" onBack={() => navigate(-1)} />}>
      <div className="px-5 pt-2 anim-fade">
        <div className="mb-4 flex items-center gap-3.5">
          <Avatar size={56} />
          <div>
            <div className="text-h1 font-bold">{u.name}</div>
            <div className="mt-0.5 text-caption text-muted">{u.bio}</div>
          </div>
        </div>

        <Card className="mb-4 flex px-2 py-3.5">
          <Stat n={u.visited} label="가본 곳" />
          <Stat n={u.followers + (following ? 1 : 0)} label="팔로워" />
          <Stat n={u.following} label="팔로잉" />
        </Card>

        <Button
          variant={following ? 'secondary' : 'cta'}
          size="md"
          fullWidth
          glow={!following}
          leadingIcon={
            following ? (
              <Check size={18} strokeWidth={2} />
            ) : (
              <UserPlus size={18} strokeWidth={2} />
            )
          }
          onClick={() => toggleFollow(u.id)}
        >
          {following ? '팔로잉' : '팔로우'}
        </Button>

        <div className="mb-1 mt-6 text-tiny font-semibold tracking-wide text-muted">
          {u.name}님의 인생 맛집
        </div>
        {preview.map((r) => (
          <button
            key={r.id}
            type="button"
            onClick={() => navigate(`/restaurant/${r.id}`)}
            className="flex w-full items-center gap-2.5 py-2.5 text-left"
          >
            <Photo className="h-10 w-10 flex-none" rounded="md" iconSize={16} />
            <div className="min-w-0 flex-1">
              <div className="truncate text-base font-semibold">{r.name}</div>
              <div className="text-micro text-muted">
                {r.area} · {r.category}
              </div>
            </div>
            <ScoreBadge score={r.curation} size="sm" />
          </button>
        ))}
      </div>
    </Screen>
  )
}
