import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { restaurants } from '../data/mock'
import { Photo } from '../components/Placeholder'
import Card from '../components/Card'
import Button from '../components/Button'

// S1 온보딩 — 취향 스와이프(버튼 택1). 5개 이상 평가하면 "시작하기" 활성 → 홈.
const DECK = restaurants.slice(0, 12)
const NEED = 5

export default function Onboarding() {
  const navigate = useNavigate()
  const [idx, setIdx] = useState(0)
  const [rated, setRated] = useState(0)

  const current = DECK[idx]
  const done = !current
  const canStart = rated >= NEED

  const choose = (skip = false) => {
    if (!skip) setRated((r) => r + 1)
    setIdx((i) => i + 1)
  }

  return (
    <div className="flex h-[100dvh] flex-col bg-bg px-5 pb-5 pt-2 anim-fade">
      <div className="mb-[18px] flex items-center justify-between">
        <span className="tabnum text-caption font-semibold text-muted">
          {Math.min(rated, DECK.length)} / {DECK.length}
        </span>
        <button type="button" onClick={() => navigate('/home')} className="text-caption text-faint">
          건너뛰기
        </button>
      </div>

      <div className="flex flex-1 flex-col justify-center">
        {done ? (
          <div className="text-center">
            <div className="text-h1 font-bold">취향을 충분히 알려줬어요</div>
            <div className="mt-2 text-caption text-muted">아래에서 호탐을 시작해보세요</div>
          </div>
        ) : (
          <>
            <Card padded={false} className="overflow-hidden">
              <Photo className="h-[300px] w-full" rounded="none" iconSize={34} label="사진" />
              <div className="p-[18px]">
                <div className="text-base font-bold">{current.name}</div>
                <div className="mt-0.5 text-caption text-muted">
                  {current.area} · {current.category}
                </div>
              </div>
            </Card>
            <div className="mt-3.5 text-center text-micro text-faint">
              좌우로 넘기거나 아래에서 선택하세요
            </div>
          </>
        )}
      </div>

      {done ? (
        <Button variant="cta" size="lg" glow fullWidth onClick={() => navigate('/home')}>
          시작하기
        </Button>
      ) : (
        <div className="mt-4 flex flex-col gap-2">
          <div className="flex gap-2">
            <Button variant="secondary" size="md" className="flex-1" onClick={() => choose()}>
              좋았어요
            </Button>
            <Button variant="secondary" size="md" className="flex-1" onClick={() => choose()}>
              그저그래요
            </Button>
            <Button variant="secondary" size="md" className="flex-1" onClick={() => choose()}>
              별로였어요
            </Button>
          </div>
          <Button variant="tertiary" size="md" fullWidth onClick={() => choose(true)}>
            안 가봤어요
          </Button>
          {canStart && (
            <Button variant="cta" size="lg" glow fullWidth onClick={() => navigate('/home')}>
              시작하기
            </Button>
          )}
        </div>
      )}
    </div>
  )
}
