import Button from './Button'
import './StateBox.css'

type ErrorStateProps = {
  message?: string
  onRetry?: () => void // 넘기면 '다시 시도' 버튼이 생깁니다
}

// 요청이 실패했을 때 보여 주는 화면
function ErrorState({
  message = '요청에 실패했습니다. 다시 시도하세요.',
  onRetry,
}: ErrorStateProps) {
  return (
    <div className="state-box state-error">
      <p>{message}</p>
      {/* onRetry가 있을 때만 버튼을 그립니다 */}
      {onRetry && (
        <Button variant="secondary" onClick={onRetry}>
          다시 시도
        </Button>
      )}
    </div>
  )
}

export default ErrorState