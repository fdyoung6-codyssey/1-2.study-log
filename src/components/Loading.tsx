import './StateBox.css'

type LoadingProps = {
  message?: string
}

// 데이터를 불러오는 동안 보여 주는 화면
function Loading({ message = '불러오는 중...' }: LoadingProps) {
  return (
    <div className="state-box">
      <div className="spinner" />
      <p>{message}</p>
    </div>
  )
}

export default Loading