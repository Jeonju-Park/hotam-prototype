// 호탐 목업 데이터 — 백엔드 없음. 식당/유저/피드/랭킹.

export type Band = 'good' | 'soso' | 'bad'

export interface Restaurant {
  id: string
  name: string
  area: string // 동네 (예: 중구)
  walk: string // 도보 N분
  category: string // 노포·안주
  curation: number // 큐레이션 점수 (탐이 점수)
  curationCount: number // 큐레이션 기반 기록 수
  friendScore: number // 친구 평점
  friendCount: number
  allScore: number // 전체 평점
  allCount: number
  thin?: boolean // 데이터 얇음 → 전체평점만 노출
}

export interface User {
  id: string
  name: string
  area: string
  bio: string
  visited: number
  followers: number
  following: number
}

export interface Post {
  id: string
  userId: string
  restaurantId: string
  time: string
  note: string
  score: number
  likes: number
}

export interface RankEntry {
  userId: string
  count: number
}

// ── 식당 (15곳) ─────────────────────────────────────────
export const restaurants: Restaurant[] = [
  { id: 'r1', name: '을지로 골뱅이', area: '중구', walk: '도보 4분', category: '노포·안주', curation: 8.7, curationCount: 108, friendScore: 8.9, friendCount: 5, allScore: 8.2, allCount: 124 },
  { id: 'r2', name: '연남 손칼국수', area: '마포구', walk: '도보 9분', category: '국수·분식', curation: 8.9, curationCount: 96, friendScore: 9.0, friendCount: 7, allScore: 8.6, allCount: 210 },
  { id: 'r3', name: '성수 우동 키친', area: '성동구', walk: '도보 7분', category: '우동·일식', curation: 7.9, curationCount: 54, friendScore: 7.6, friendCount: 3, allScore: 7.8, allCount: 88 },
  { id: 'r4', name: '서촌 백반집', area: '종로구', walk: '도보 5분', category: '한식·백반', curation: 8.1, curationCount: 72, friendScore: 8.3, friendCount: 4, allScore: 8.0, allCount: 140 },
  { id: 'r5', name: '망원 손만두', area: '마포구', walk: '도보 6분', category: '만두·분식', curation: 8.3, curationCount: 61, friendScore: 8.5, friendCount: 6, allScore: 8.1, allCount: 95 },
  { id: 'r6', name: '합정 라멘', area: '마포구', walk: '도보 8분', category: '라멘·일식', curation: 7.4, curationCount: 40, friendScore: 7.2, friendCount: 2, allScore: 7.5, allCount: 76 },
  { id: 'r7', name: '한남 파스타', area: '용산구', walk: '도보 11분', category: '양식·파스타', curation: 8.0, curationCount: 58, friendScore: 8.1, friendCount: 4, allScore: 7.9, allCount: 132 },
  { id: 'r8', name: '연희동 카페', area: '서대문구', walk: '도보 3분', category: '카페·디저트', curation: 8.5, curationCount: 67, friendScore: 8.7, friendCount: 5, allScore: 8.3, allCount: 188 },
  { id: 'r9', name: '광장시장 빈대떡', area: '종로구', walk: '도보 2분', category: '노포·전', curation: 8.2, curationCount: 130, friendScore: 8.0, friendCount: 3, allScore: 8.4, allCount: 320 },
  { id: 'r10', name: '성수 베이글', area: '성동구', walk: '도보 5분', category: '베이커리', curation: 7.7, curationCount: 44, friendScore: 7.9, friendCount: 4, allScore: 7.6, allCount: 102 },
  { id: 'r11', name: '망원동 작은 백반', area: '마포구', walk: '도보 6분', category: '백반·가정식', curation: 7.0, curationCount: 3, friendScore: 0, friendCount: 0, allScore: 7.0, allCount: 3, thin: true },
  { id: 'r12', name: '을지로 노가리', area: '중구', walk: '도보 4분', category: '노포·호프', curation: 8.1, curationCount: 89, friendScore: 8.2, friendCount: 4, allScore: 8.0, allCount: 156 },
  { id: 'r13', name: '신당 떡볶이', area: '중구', walk: '도보 10분', category: '분식·떡볶이', curation: 8.4, curationCount: 77, friendScore: 8.6, friendCount: 5, allScore: 8.2, allCount: 170 },
  { id: 'r14', name: '북촌 만둣국', area: '종로구', walk: '도보 7분', category: '한식·국물', curation: 7.8, curationCount: 50, friendScore: 7.7, friendCount: 3, allScore: 7.9, allCount: 110 },
  { id: 'r15', name: '서울숲 브런치', area: '성동구', walk: '도보 9분', category: '브런치·카페', curation: 7.6, curationCount: 38, friendScore: 7.8, friendCount: 4, allScore: 7.5, allCount: 84 },
]

// ── 유저 ────────────────────────────────────────────────
export const ME_ID = 'u0'

export const users: User[] = [
  { id: 'u0', name: '탐험가 도현', area: '성동구', bio: '성동구 · 탐색 4개월', visited: 27, followers: 184, following: 96 },
  { id: 'u1', name: '이서연', area: '성동구', bio: '국수라면 다 좋아요', visited: 42, followers: 320, following: 120 },
  { id: 'u2', name: '박준', area: '마포구', bio: '노포 수집가', visited: 38, followers: 210, following: 88 },
  { id: 'u3', name: '최유진', area: '종로구', bio: '카페 투어러', visited: 31, followers: 156, following: 140 },
  { id: 'u4', name: '김도현', area: '중구', bio: '을지로 골목 단골', visited: 24, followers: 98, following: 76 },
  { id: 'u5', name: '정민아', area: '용산구', bio: '브런치와 파스타', visited: 19, followers: 64, following: 52 },
  { id: 'u6', name: '한지우', area: '서대문구', bio: '동네 맛집 기록', visited: 15, followers: 48, following: 40 },
  { id: 'u7', name: '오세훈', area: '마포구', bio: '라멘 순례 중', visited: 12, followers: 36, following: 30 },
]

// ── 피드 (홈) ───────────────────────────────────────────
export const posts: Post[] = [
  { id: 'p1', userId: 'u4', restaurantId: 'r1', time: '2시간 전', note: '간판 불 켜진 노포. 골뱅이무침에 소면 추가가 정답.', score: 8.4, likes: 24 },
  { id: 'p2', userId: 'u1', restaurantId: 'r2', time: '4시간 전', note: '칼국수 면이 쫄깃. 줄은 길지만 회전 빠름.', score: 8.9, likes: 41 },
  { id: 'p3', userId: 'u3', restaurantId: 'r8', time: '6시간 전', note: '핸드드립이 진하다. 자리 넉넉하고 조용해서 작업하기 좋음.', score: 8.5, likes: 33 },
  { id: 'p4', userId: 'u2', restaurantId: 'r9', time: '어제', note: '빈대떡은 역시 광장시장. 막걸리 한 잔까지 완벽.', score: 8.2, likes: 28 },
  { id: 'p5', userId: 'u5', restaurantId: 'r7', time: '어제', note: '관자 파스타가 시그니처. 점심 세트가 가성비 좋다.', score: 8.0, likes: 17 },
  { id: 'p6', userId: 'u6', restaurantId: 'r13', time: '2일 전', note: '즉석 떡볶이에 튀김 조합. 매운맛 단계 조절 가능.', score: 8.6, likes: 22 },
]

// ── 추천 스트립 (취향 매치) ──────────────────────────────
export const recommendedIds = ['r2', 'r3', 'r5', 'r8']

// ── 랭킹 ────────────────────────────────────────────────
export const rankingNeighborhood: RankEntry[] = [
  { userId: 'u1', count: 42 },
  { userId: 'u2', count: 38 },
  { userId: 'u3', count: 31 },
  { userId: 'u0', count: 27 },
  { userId: 'u4', count: 24 },
  { userId: 'u5', count: 19 },
]

export const rankingFriends: RankEntry[] = [
  { userId: 'u2', count: 38 },
  { userId: 'u0', count: 27 },
  { userId: 'u4', count: 24 },
  { userId: 'u7', count: 12 },
]

// ── 취향 DNA (프로필) ───────────────────────────────────
export const tasteDna = [
  { label: '노포', pct: 82 },
  { label: '국수', pct: 64 },
  { label: '카페', pct: 40 },
]

// ── 헬퍼 ────────────────────────────────────────────────
export const getRestaurant = (id: string) => restaurants.find((r) => r.id === id)
export const getUser = (id: string) => users.find((u) => u.id === id)
