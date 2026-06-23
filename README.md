# 호탐 (HOTAM) — 모바일 미식 소셜 프로토타입

해님달님 호랑이 **탐이**가 골목을 호시탐탐 누비며 맛집을 **탐색·비교·기록**하는 미식 소셜 앱의 모바일 전용 hi-fi 인터랙티브 프로토타입.
별점 대신 **A vs B 비교**로 랭킹을 만든다.

- **스택:** Vite + React 18 + TypeScript + Tailwind CSS · react-router-dom(HashRouter) · 상태 Context+useReducer · 아이콘 lucide-react
- **백엔드 없음.** 데이터는 `src/data/mock.ts`, 기록/좋아요/팔로우는 localStorage에 저장.
- **모바일 전용.** 앱 컨테이너 `max-width: 430px` 중앙정렬, 바깥은 중립 배경.

## 실행

```bash
npm install
npm run dev      # 개발 서버 (http://localhost:5173)
npm run build    # 타입체크 + 프로덕션 빌드 → dist/
npm run preview  # 빌드 결과 미리보기
```

## 핵심 기능

- **기록 루프:** 식당 상세 → 방문 기록(좋음/그저/별로 택1) → 같은 밴드 A vs B 비교(2~3쌍) → 점수 산출 → 내 리스트/프로필 통계 반영.
- **좋아요·팔로우 토글:** 홈 피드 좋아요(하트 pop), 유저 프로필 팔로우.
- **검색:** 텍스트 검색 + 필터 칩 + 리스트/지도 세그먼트 토글, 결과 없음 빈 상태.
- **식당 상세:** 신뢰 위계(큐레이션 점수 → 친구 → 전체), 친구/전체 토글, 데이터 얇은 경우 전체평점 안내.
- **빈/에러 상태:** 마스코트 탐이(인라인 SVG).
- **점수 직접수정 UI 없음** — 점수는 `src/lib/scoring.ts` 로직으로만 산출.

## 배포 — GitHub Pages (권장, HashRouter)

이 프로젝트는 **HashRouter**를 사용하고 `vite.config.ts`의 `base`가 `'./'`(상대경로)라 레포 이름과 무관하게 GitHub Pages에서 바로 동작한다.

1. 새 GitHub 레포를 만들고 코드를 푸시한다.
   ```bash
   git init && git add -A && git commit -m "init: 호탐 프로토타입"
   git branch -M main
   git remote add origin https://github.com/<user>/<repo>.git
   git push -u origin main
   ```
2. 레포 **Settings → Pages → Build and deployment → Source 를 "GitHub Actions"** 로 설정.
3. `main`에 푸시하면 `.github/workflows/deploy.yml`가 빌드 후 자동 배포한다.
   배포 URL: `https://<user>.github.io/<repo>/`

> 특정 레포 경로로 고정하고 싶으면 `vite.config.ts`의 `base`를 `'/<repo-name>/'`로 바꿔도 된다. HashRouter라 SPA 라우팅 새로고침 문제는 없다.

## 배포 — Vercel (대안)

GitHub 레포를 [vercel.com](https://vercel.com)에서 Import → 프레임워크 **Vite** 자동 감지 → **Deploy**.
(Vercel은 SPA를 자동 처리하므로 `BrowserRouter`로 바꿔도 되지만, 현재 설정 그대로도 동작한다.)

## 라우트

| 경로 | 화면 |
|---|---|
| `/` | 스플래시 (2초 후 로그인) |
| `/login` `/onboarding` | 로그인 · 취향 온보딩 |
| `/home` `/search` `/record` `/ranking` `/profile` | 하단 5탭 |
| `/notifications` `/restaurant/:id` `/add-restaurant` | 알림 · 식당 상세 · 식당 추가 |
| `/record/compare` `/record/done` | 비교 · 기록 완료 |
| `/profile/list` `/share-card` `/settings` `/user/:id` | 내 리스트 · 공유 카드 · 설정 · 유저 프로필 |
