import { useEffect, useState } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import Header from './Header'
import Toast from './Toast'
import './Layout.css'

// 모든 페이지에 공통으로 씌우는 틀 + 알림(Toast)
function Layout() {
  const location = useLocation() // 지금 주소 정보 (이동할 때 넘긴 state 포함)

  // 페이지를 옮기면서 함께 넘어온 알림 문구 (없으면 undefined)
  const message = (location.state as { message?: string } | null)?.message

  // 이미 닫은 알림이 어느 이동에서 온 것인지 기억 (location.key는 이동할 때마다 달라짐)
  const [closedKey, setClosedKey] = useState<string | null>(null)

  // 문구가 있고, 아직 닫지 않은 이동이면 알림을 보여 줌
  const showToast = message !== undefined && closedKey !== location.key

  // 알림이 뜨면 3초 뒤 자동으로 닫기
  useEffect(() => {
    if (!showToast) return
    const timer = setTimeout(() => setClosedKey(location.key), 3000)
    // 정리 함수: 3초가 되기 전에 페이지를 옮기면 타이머 취소
    return () => clearTimeout(timer)
  }, [showToast, location.key])

  return (
    <div className="layout">
      <Header title="코디세이 학습 기록장" />
      <main className="layout-main">
        {/* 주소에 맞는 페이지가 이 자리에 들어옵니다 */}
        <Outlet />
      </main>

      {showToast && message && (
        <Toast message={message} onClose={() => setClosedKey(location.key)} />
      )}
    </div>
  )
}

export default Layout