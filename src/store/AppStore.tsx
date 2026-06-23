import {
  createContext,
  useContext,
  useEffect,
  useReducer,
  type ReactNode,
} from 'react'
import type { Band } from '../data/mock'

// ── 타입 ────────────────────────────────────────────────
export interface RecordItem {
  id: string
  restaurantId: string
  name: string
  band: Band
  score: number
}

// 기록 진행 중 임시 상태 (수준 → 비교 → 완료)
export interface RecordDraft {
  restaurantId: string
  name: string
  band: Band
}

interface State {
  records: RecordItem[]
  likes: string[] // post id
  follows: string[] // user id
  draft: RecordDraft | null
}

type Action =
  | { type: 'ADD_RECORD'; payload: RecordItem }
  | { type: 'TOGGLE_LIKE'; id: string }
  | { type: 'TOGGLE_FOLLOW'; id: string }
  | { type: 'REORDER'; id: string; dir: -1 | 1 }
  | { type: 'SET_DRAFT'; draft: RecordDraft }
  | { type: 'CLEAR_DRAFT' }

// ── 초기 시드 ───────────────────────────────────────────
// MyList / 프로필이 비어 보이지 않도록 시드. '가본 곳' 통계는 mock의 27을 기준선으로 사용.
const SEED_RECORDS: RecordItem[] = [
  { id: 's1', restaurantId: 'r2', name: '연남 손칼국수', band: 'good', score: 8.9 },
  { id: 's2', restaurantId: 'r1', name: '을지로 골뱅이', band: 'good', score: 8.4 },
  { id: 's3', restaurantId: 'r3', name: '성수 우동 키친', band: 'good', score: 8.1 },
  { id: 's4', restaurantId: 'r11', name: '망원동 작은 백반', band: 'soso', score: 6.8 },
  { id: 's5', restaurantId: 'r6', name: '합정 라멘', band: 'soso', score: 6.4 },
]
export const SEED_RECORD_COUNT = SEED_RECORDS.length
export const BASE_VISITED = 27 // mock users[0].visited 기준선

const initialState: State = {
  records: SEED_RECORDS,
  likes: [],
  follows: ['u1', 'u3'],
  draft: null,
}

// ── reducer ─────────────────────────────────────────────
function reducer(state: State, action: Action): State {
  switch (action.type) {
    case 'ADD_RECORD':
      // 같은 식당 재기록 시 기존 기록을 새 점수로 교체 (중복 방지)
      return {
        ...state,
        records: [
          action.payload,
          ...state.records.filter((r) => r.restaurantId !== action.payload.restaurantId),
        ],
      }
    case 'TOGGLE_LIKE':
      return {
        ...state,
        likes: state.likes.includes(action.id)
          ? state.likes.filter((x) => x !== action.id)
          : [...state.likes, action.id],
      }
    case 'TOGGLE_FOLLOW':
      return {
        ...state,
        follows: state.follows.includes(action.id)
          ? state.follows.filter((x) => x !== action.id)
          : [...state.follows, action.id],
      }
    case 'REORDER': {
      // 같은 밴드 안에서만 위/아래 이동 (MyList 순서 교정)
      const list = [...state.records]
      const idx = list.findIndex((r) => r.id === action.id)
      if (idx < 0) return state
      const band = list[idx].band
      // 같은 밴드의 이웃 인덱스 탐색
      let swap = idx + action.dir
      while (swap >= 0 && swap < list.length && list[swap].band !== band) {
        swap += action.dir
      }
      if (swap < 0 || swap >= list.length || list[swap].band !== band) return state
      ;[list[idx], list[swap]] = [list[swap], list[idx]]
      return { ...state, records: list }
    }
    case 'SET_DRAFT':
      return { ...state, draft: action.draft }
    case 'CLEAR_DRAFT':
      if (!state.draft) return state // 이미 비었으면 동일 참조 유지 (불필요한 리렌더 방지)
      return { ...state, draft: null }
    default:
      return state
  }
}

// ── 영속화 (localStorage) ───────────────────────────────
const STORAGE_KEY = 'hotam-store-v1'

function init(seed: State): State {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return seed
    const saved = JSON.parse(raw) as Partial<State>
    return {
      records: saved.records ?? seed.records,
      likes: saved.likes ?? seed.likes,
      follows: saved.follows ?? seed.follows,
      draft: null, // 진행 중 기록은 새로고침 시 초기화
    }
  } catch {
    return seed
  }
}

// ── Context ─────────────────────────────────────────────
interface StoreApi {
  state: State
  addRecord: (payload: RecordItem) => void
  toggleLike: (id: string) => void
  toggleFollow: (id: string) => void
  reorder: (id: string, dir: -1 | 1) => void
  setDraft: (draft: RecordDraft) => void
  clearDraft: () => void
  isLiked: (id: string) => boolean
  isFollowing: (id: string) => boolean
  visitedCount: number
}

const StoreContext = createContext<StoreApi | null>(null)

export function AppStoreProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(reducer, initialState, init)

  useEffect(() => {
    const { records, likes, follows } = state
    localStorage.setItem(STORAGE_KEY, JSON.stringify({ records, likes, follows }))
  }, [state])

  const api: StoreApi = {
    state,
    addRecord: (payload) => dispatch({ type: 'ADD_RECORD', payload }),
    toggleLike: (id) => dispatch({ type: 'TOGGLE_LIKE', id }),
    toggleFollow: (id) => dispatch({ type: 'TOGGLE_FOLLOW', id }),
    reorder: (id, dir) => dispatch({ type: 'REORDER', id, dir }),
    setDraft: (draft) => dispatch({ type: 'SET_DRAFT', draft }),
    clearDraft: () => dispatch({ type: 'CLEAR_DRAFT' }),
    isLiked: (id) => state.likes.includes(id),
    isFollowing: (id) => state.follows.includes(id),
    visitedCount: BASE_VISITED + (state.records.length - SEED_RECORD_COUNT),
  }

  return <StoreContext.Provider value={api}>{children}</StoreContext.Provider>
}

export function useStore(): StoreApi {
  const ctx = useContext(StoreContext)
  if (!ctx) throw new Error('useStore must be used within AppStoreProvider')
  return ctx
}
