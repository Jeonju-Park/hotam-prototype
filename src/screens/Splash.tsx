import { useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import Mascot from '../components/Mascot'

// 스플래시 — 라이트박스 로고(주황 글로우) + 탐이. 2초 뒤 로그인으로.
export default function Splash() {
  const navigate = useNavigate()
  useEffect(() => {
    const t = setTimeout(() => navigate('/login'), 2000)
    return () => clearTimeout(t)
  }, [navigate])

  return (
    <div className="flex h-[100dvh] flex-col items-center justify-center gap-5 bg-bg anim-fade">
      <Mascot size={150} lit />
      <div className="text-center">
        <div className="text-display font-extrabold tracking-tight">호탐</div>
        <div className="mt-1.5 text-caption text-muted">골목 안쪽, 간판 불 켜진 노포를 기록합니다</div>
      </div>
    </div>
  )
}
