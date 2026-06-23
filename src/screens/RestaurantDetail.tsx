import { useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { Bell, Clock } from 'lucide-react'
import { getRestaurant } from '../data/mock'
import Screen from '../components/Screen'
import AppBar from '../components/AppBar'
import Card from '../components/Card'
import Button from '../components/Button'
import Segmented from '../components/Segmented'
import ScoreBadge from '../components/ScoreBadge'
import { Photo, Avatar } from '../components/Placeholder'

// 신뢰 위계 행
function TrustBlock({ label, sub, children }: { label: string; sub?: string; children: React.ReactNode }) {
  return (
    <div className="flex items-center justify-between py-3">
      <div>
        <div className="text-sm font-semibold">{label}</div>
        {sub && <div className="mt-0.5 text-micro text-faint">{sub}</div>}
      </div>
      {children}
    </div>
  )
}

// S4 식당 상세 — 신뢰 위계: 큐레이션 점수 → 친구 → 전체.
export default function RestaurantDetail() {
  const navigate = useNavigate()
  const { id = '' } = useParams()
  const r = getRestaurant(id)
  const [scope, setScope] = useState('친구')

  if (!r) {
    return (
      <Screen appBar={<AppBar title="가게 상세" onBack={() => navigate(-1)} />} center>
        <div className="text-sm text-muted">식당을 찾을 수 없어요.</div>
      </Screen>
    )
  }

  const thin = r.thin

  return (
    <Screen
      appBar={
        <AppBar
          title="가게 상세"
          onBack={() => navigate(-1)}
          actions={<Bell size={24} strokeWidth={1.75} />}
        />
      }
    >
      <div className="anim-fade pb-2">
        <Photo className="h-[210px] w-full" rounded="none" iconSize={34} label="사진" />
        <div className="px-5 pt-4">
          <div className="text-h1 font-bold">{r.name}</div>
          <div className="mt-1 text-caption text-muted">
            {r.area} · {r.walk} · {r.category}
          </div>

          {thin ? (
            // 데이터 얇음 → 전체 평점만 노출 + 안내
            <>
              <Card className="mt-4 flex items-center justify-between">
                <div>
                  <div className="text-tiny font-semibold tracking-wide text-muted">전체 평점</div>
                  <div className="mt-1 text-micro text-faint">기록 {r.allCount}개</div>
                </div>
                <ScoreBadge score={r.allScore} confident={false} size="lg" />
              </Card>
              <div className="mt-3.5 flex items-start gap-2 text-muted">
                <Clock size={18} strokeWidth={1.75} className="mt-px flex-none" />
                <div className="text-caption leading-relaxed">
                  아직 기록이 적어 <b className="text-ink">큐레이션 점수</b> 대신 전체 평점을
                  보여드려요. 친구가 다녀오면 신뢰 점수로 전환됩니다.
                </div>
              </div>
            </>
          ) : (
            <>
              {/* 헤드라인: 큐레이션 점수 (화면당 주황 1곳) */}
              <Card className="mt-4 flex items-center justify-between">
                <div>
                  <div className="text-tiny font-semibold tracking-wide text-muted">
                    탐이 점수 · 큐레이션
                  </div>
                  <div className="mt-1 text-micro text-faint">{r.curationCount}개 기록 기반</div>
                </div>
                <ScoreBadge score={r.curation} size="lg" accent />
              </Card>

              {/* 친구 · 전체 토글 */}
              <div className="mt-4">
                <Segmented options={['친구', '전체']} value={scope} onChange={setScope} />
              </div>
              <div className="mt-1">
                {scope === '친구' ? (
                  <TrustBlock label="친구 평점" sub={`${r.friendCount}명이 다녀왔어요`}>
                    <div className="flex items-center gap-2">
                      <div className="flex">
                        {[0, 1, 2].map((i) => (
                          <div
                            key={i}
                            className="rounded-full shadow-[0_0_0_2px_#F6F3EE]"
                            style={{ marginLeft: i ? -8 : 0 }}
                          >
                            <Avatar size={24} />
                          </div>
                        ))}
                      </div>
                      <ScoreBadge score={r.friendScore} size="md" />
                    </div>
                  </TrustBlock>
                ) : (
                  <TrustBlock label="전체 평점" sub={`${r.allCount}명`}>
                    <ScoreBadge score={r.allScore} size="md" />
                  </TrustBlock>
                )}
              </div>
            </>
          )}
        </div>
      </div>

      <div className="mt-auto flex flex-col gap-2 bg-bg px-5 pb-5 pt-3">
        <Button
          variant="cta"
          size="lg"
          glow
          fullWidth
          onClick={() => navigate(`/record?rid=${r.id}`)}
        >
          {thin ? '첫 방문 기록하기' : '방문 기록하기'}
        </Button>
        <Button
          variant="tertiary"
          size="sm"
          fullWidth
          onClick={() => navigate(`/record?rid=${r.id}`)}
        >
          점수가 이상해요
        </Button>
      </div>
    </Screen>
  )
}
