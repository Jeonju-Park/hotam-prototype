import { Routes, Route, Navigate } from 'react-router-dom'
import Splash from './screens/Splash'
import Login from './screens/Login'
import Onboarding from './screens/Onboarding'
import Home from './screens/Home'
import Notifications from './screens/Notifications'
import Search from './screens/Search'
import RestaurantDetail from './screens/RestaurantDetail'
import AddRestaurant from './screens/AddRestaurant'
import Record from './screens/Record'
import Compare from './screens/Compare'
import RecordDone from './screens/RecordDone'
import Ranking from './screens/Ranking'
import Profile from './screens/Profile'
import MyList from './screens/MyList'
import ShareCard from './screens/ShareCard'
import Settings from './screens/Settings'
import UserProfile from './screens/UserProfile'

// 모바일 전용 컨테이너 — max-width 430 중앙정렬 (.app), 바깥은 중립 배경.
export default function App() {
  return (
    <div className="app">
      <Routes>
        <Route path="/" element={<Splash />} />
        <Route path="/login" element={<Login />} />
        <Route path="/onboarding" element={<Onboarding />} />

        {/* 탭 */}
        <Route path="/home" element={<Home />} />
        <Route path="/search" element={<Search />} />
        <Route path="/record" element={<Record />} />
        <Route path="/ranking" element={<Ranking />} />
        <Route path="/profile" element={<Profile />} />

        {/* 기타 */}
        <Route path="/notifications" element={<Notifications />} />
        <Route path="/restaurant/:id" element={<RestaurantDetail />} />
        <Route path="/add-restaurant" element={<AddRestaurant />} />
        <Route path="/record/compare" element={<Compare />} />
        <Route path="/record/done" element={<RecordDone />} />
        <Route path="/profile/list" element={<MyList />} />
        <Route path="/share-card" element={<ShareCard />} />
        <Route path="/settings" element={<Settings />} />
        <Route path="/user/:id" element={<UserProfile />} />

        <Route path="*" element={<Navigate to="/home" replace />} />
      </Routes>
    </div>
  )
}
