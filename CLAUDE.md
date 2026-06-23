# 호탐 프로토타입

모바일 전용 미식 소셜 hi-fi 프로토타입. Vite+React+TS+Tailwind, 목업 데이터, 백엔드 없음.

- 디자인 토큰: `tailwind.config.js` (bg #F6F3EE, primary #E54C00 등). 폰트 Pretendard(CDN).
- 규칙: 주황 화면당 1곳, 라운드 4/8/12(pill 금지), 그림자 은은(테두리 대신), 폰트 14/16/20(최대 24), 이모지 금지(lucide-react), 마스코트(탐이)는 splash/onboarding/empty/error만.
- 핵심 플로우: 기록(수준→밴드→A vs B 비교→완료→내 리스트 반영), 점수 직접수정 UI 없음.
- 실행: `npm i` / `npm run dev` / `npm run build`. 배포: GitHub Pages + HashRouter (`.github/workflows/deploy.yml`), 또는 Vercel.
- 금지: 백엔드/실인증/결제, 과한 애니, AI틱한 그라데이션·형광.

## 구조
- `src/store/AppStore.tsx` — Context+reducer (records, likes, follows, draft). localStorage 영속화.
- `src/data/mock.ts` — restaurants/users/posts/rankings.
- `src/lib/scoring.ts` — 수준→밴드→표시점수 (mock Elo). 점수는 항상 이 로직으로만 산출.
- `src/components/` — 공통 컴포넌트(Button, AppBar, BottomNav, Mascot, ScoreBadge 등).
- `src/screens/` — 화면 17종. 라우팅은 `src/App.tsx` (HashRouter, `src/main.tsx`).

## 디자인 규칙 (코드에서 강제)
- **주황(#E54C00)은 화면당 1곳·10% 이하.** 보통 주 CTA 또는 중앙 기록 FAB. 점수 강조는 ScoreBadge `accent` 1개만.
- 라운드 sm4/md8/lg12, pill 금지. 카드=흰 면 + `shadow-s1`, 테두리 없음.
- 폰트 스케일: tiny11/micro12/caption13/sm14/base16/h2 18/h1 20/display 24.
- 아이콘은 lucide-react 라인 아이콘(24/20). 이모지 금지.
- 마이크로 인터랙션: CTA/좋아요(하트 pop)/화면 전환(fade)에만 짧게.
