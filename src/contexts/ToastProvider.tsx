import { useCallback, useEffect, useMemo, useState } from 'react'
import type { ReactNode } from 'react'
import Toast from '../components/Toast'
import { ToastContext } from './toastContext'
import type { ToastType } from './toastContext'

// 지금 떠 있는 알림 하나의 정보
type ToastState = {
  id: number // 같은 문구를 연달아 띄워도 새 알림으로 구분하기 위한 번호
  message: string
  type: ToastType
}

// 앱 전체를 감싸서, 어느 화면에서든 알림을 띄울 수 있게 해 주는 Provider
function ToastProvider({ children }: { children: ReactNode }) {
  // 전역 상태: 지금 보여 줄 알림 (없으면 null)
  const [toast, setToast] = useState<ToastState | null>(null)

  // 알림 띄우기 - useCallback으로 같은 함수를 계속 씀
  const showToast = useCallback((message: string, type: ToastType = 'success') => {
    setToast({ id: Date.now(), message, type })
  }, [])

  // 알림 닫기
  const closeToast = useCallback(() => setToast(null), [])

  // 알림이 뜨면 3초 뒤 자동으로 닫기
  useEffect(() => {
    if (!toast) return
    const timer = setTimeout(() => setToast(null), 3000)
    // 정리 함수: 3초 전에 새 알림이 오면 이전 타이머를 취소
    return () => clearTimeout(timer)
  }, [toast])

  // 나눠 줄 값 - showToast가 그대로면 같은 객체를 써서, 이 값을 쓰는 화면이 괜히 다시 그려지지 않게 함
  const value = useMemo(() => ({ showToast }), [showToast])

  return (
    <ToastContext.Provider value={value}>
      {children}
      {toast && (
        <Toast key={toast.id} message={toast.message} type={toast.type} onClose={closeToast} />
      )}
    </ToastContext.Provider>
  )
}

export default ToastProvider