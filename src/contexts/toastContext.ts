import { createContext, useContext } from 'react'

// 알림 종류: 성공(초록) / 실패(빨강) - Toast 컴포넌트의 type과 같음
export type ToastType = 'success' | 'error'

// 알림 Context가 다른 컴포넌트에 나눠 주는 값의 모양
export type ToastContextValue = {
  showToast: (message: string, type?: ToastType) => void // 알림 문구를 띄우는 함수
}

// 알림 Context (처음 값은 null: Provider 밖에서는 쓸 수 없음)
export const ToastContext = createContext<ToastContextValue | null>(null)

// 어느 컴포넌트에서든 const { showToast } = useToast() 한 줄로 알림을 띄우는 커스텀 훅
export function useToast() {
  const context = useContext(ToastContext)
  if (!context) {
    throw new Error('useToast는 ToastProvider 안에서만 사용할 수 있습니다.')
  }
  return context
}