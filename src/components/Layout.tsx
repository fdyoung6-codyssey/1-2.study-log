import { Outlet } from 'react-router-dom'
import Header from './Header'
import './Layout.css'

// 모든 페이지에 공통으로 씌우는 틀
// (알림은 main.tsx에서 앱 전체를 감싼 전역 ToastProvider가 보여 줍니다)
function Layout() {
  return (
    <div className="layout">
      <Header title="코디세이 학습 기록장" />
      <main className="layout-main">
        {/* 주소에 맞는 페이지가 이 자리에 들어옵니다 */}
        <Outlet />
      </main>
    </div>
  )
}

export default Layout