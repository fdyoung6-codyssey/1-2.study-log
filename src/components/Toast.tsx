import './Toast.css'

type ToastProps = {
  message: string              // 보여 줄 문구
  type?: 'success' | 'error'   // 성공(초록) / 실패(빨강)
  onClose: () => void          // 닫기 버튼을 눌렀을 때 할 일
}

// 화면 오른쪽 위에 잠깐 뜨는 알림
function Toast({ message, type = 'success', onClose }: ToastProps) {
  return (
    <div className={`toast toast-${type}`} role="status">
      <span>{message}</span>
      <button className="toast-close" onClick={onClose} aria-label="닫기">
        ×
      </button>
    </div>
  )
}

export default Toast