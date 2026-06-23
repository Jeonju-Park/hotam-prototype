import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { rankingNeighborhood, rankingFriends, getUser, ME_ID } from '../data/mock'
import { useStore } from '../store/AppStore'
import Screen from '../components/Screen'
import AppBar from '../components/AppBar'
import BottomNav from '../components/BottomNav'
import Segmented from '../components/Segmented'
import Chip from '../components/Chip'
import { Avatar } from '../components/Placeholder'

const PERIODS = ['이번 주', '이번 달', '전체']

// S11 랭킹 (탭4)
export default function Ranking() {
  const navigate = useNavigate()
  const { visitedCount } = useStore()
  const [scope, setScope] = useState('동네')
  const [period, setPeriod] = useState('이번 주')

  const base = scope === '동네' ? rankingNeighborhood : rankingFriends
  // 내 '가본 곳' 통계를 랭킹에 반영
  const rows = base
    .map((e) => ({ ...e, count: e.userId === ME_ID ? visitedCount : e.count }))
    .sort((a, b) => b.count - a.count)

  return (
    <Screen appBar={<AppBar title="랭킹" />} nav={<BottomNav />}>
      <div className="px-5 pb-3">
        <Segmented options={['동네', '친구']} value={scope} onChange={setScope} />
      </div>
      <div className="flex gap-2 px-5 pb-2">
        {PERIODS.map((p) => (
          <Chip key={p} selected={period === p} onClick={() => setPeriod(p)}>
            {p}
          </Chip>
        ))}
      </div>
      <div className="px-6 pb-1 pt-2 text-tiny font-semibold tracking-wide text-faint">
        {scope === '동네' ? '성동구' : '친구'} · {period}
      </div>
      <div className="px-3 anim-fade">
        {rows.map((row, i) => {
          const u = getUser(row.userId)
          const me = row.userId === ME_ID
          return (
            <button
              key={row.userId}
              type="button"
              onClick={() => navigate(`/user/${row.userId}`)}
              className={`press flex w-full items-center gap-3 rounded-md px-3 py-3 text-left ${
                me ? 'bg-primary-wash' : ''
              }`}
            >
              <span
                className={`tabnum w-[22px] text-center text-caption ${
                  me ? 'font-extrabold text-ink' : 'font-semibold text-muted'
                }`}
              >
                {i + 1}
              </span>
              <Avatar size={36} />
              <span className={`flex-1 text-sm ${me ? 'font-extrabold' : 'font-semibold'}`}>
                {me ? '나' : u?.name}
                {me && <span className="ml-1.5 text-tiny font-semibold text-muted">나</span>}
              </span>
              <span className="tabnum text-sm text-muted">{row.count}곳</span>
            </button>
          )
        })}
      </div>
    </Screen>
  )
}
