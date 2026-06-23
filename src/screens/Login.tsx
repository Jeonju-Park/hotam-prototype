import { useNavigate } from 'react-router-dom'
import Mascot from '../components/Mascot'
import Button from '../components/Button'

// A0 로그인 — 소셜 버튼(목업 인증). 누르면 바로 온보딩.
export default function Login() {
  const navigate = useNavigate()
  const go = () => navigate('/onboarding')

  return (
    <div className="flex h-[100dvh] flex-col bg-bg px-6 anim-fade">
      <div className="flex flex-1 flex-col items-center justify-center gap-[18px]">
        <Mascot size={108} lit />
        <div className="text-center">
          <div className="text-h1 font-bold leading-snug">
            맛집 알려주면
            <br />안 잡아먹지
          </div>
          <div className="mt-2 text-caption text-muted">탐이와 함께 인생 맛집을 기록해요</div>
        </div>
      </div>
      <div className="flex flex-col gap-2.5 pb-3">
        <Button variant="secondary" size="lg" fullWidth onClick={go}>
          카카오로 시작
        </Button>
        <Button variant="secondary" size="lg" fullWidth onClick={go}>
          Apple로 시작
        </Button>
        <Button variant="secondary" size="lg" fullWidth onClick={go}>
          Google로 시작
        </Button>
        <div className="mt-1.5 text-center text-tiny leading-relaxed text-faint">
          계속하면 이용약관 및 개인정보 처리방침에
          <br />
          동의하는 것으로 간주합니다
        </div>
      </div>
    </div>
  )
}
