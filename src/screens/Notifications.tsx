import { useNavigate } from 'react-router-dom'
import type { ReactNode } from 'react'
import Screen from '../components/Screen'
import AppBar from '../components/AppBar'
import BottomNav from '../components/BottomNav'
import EmptyState from '../components/EmptyState'
import { Avatar } from '../components/Placeholder'

interface Noti {
  id: string
  body: ReactNode
  time: string
}

const NOTIS: Noti[] = [
  {
    id: 'n1',
    body: (
      <span>
        <b>이서연</b>님이 <b>을지로 골뱅이</b>를 기록했어요
      </span>
    ),
    time: '12분 전',
  },
  { id: 'n2', body: <span><b>박준</b>님이 회원님의 기록을 좋아합니다</span>, time: '1시간 전' },
  { id: 'n3', body: <span><b>최유진</b>님이 호탐에 가입했어요</span>, time: '3시간 전' },
  { id: 'n4', body: <span><b>김도현</b>님이 회원님을 팔로우합니다</span>, time: '어제' },
]

function Row({ n }: { n: Noti }) {
  return (
    <div className="flex items-start gap-3 py-3.5">
      <Avatar size={38} />
      <div className="min-w-0 flex-1">
        <div className="text-sm leading-normal">{n.body}</div>
        <div className="mt-0.5 text-micro text-faint">{n.time}</div>
      </div>
    </div>
  )
}

// S12 알림
export default function Notifications() {
  const navigate = useNavigate()
  const list = NOTIS

  return (
    <Screen
      appBar={<AppBar title="알림" onBack={() => navigate(-1)} />}
      nav={<BottomNav />}
      center={list.length === 0}
    >
      {list.length === 0 ? (
        <EmptyState title="새 소식이 없어요" description="친구들의 활동이 생기면 여기로 알려드릴게요." />
      ) : (
        <div className="px-5 anim-fade">
          {list.map((n) => (
            <Row key={n.id} n={n} />
          ))}
        </div>
      )}
    </Screen>
  )
}
