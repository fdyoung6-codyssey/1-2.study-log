import type { ReactNode } from 'react'
import './StateBox.css'

type EmptyStateProps = {
  message?: string
  action?: ReactNode // 예: '첫 기록 작성하기' 링크
}

// 보여 줄 데이터가 하나도 없을 때의 화면
function EmptyState({
  message = '표시할 데이터가 없습니다.',
  action,
}: EmptyStateProps) {
  return (
    <div className="state-box">
      <p>{message}</p>
      {action}
    </div>
  )
}

export default EmptyState