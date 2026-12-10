import { useParams } from 'react-router-dom'

// 학습 기록 상세 (/logs/:id)
function LogDetailPage() {
  // 주소의 :id 부분을 꺼냅니다. 예: /logs/3 → id는 '3'
  const { id } = useParams()

  return (
    <div>
      <h1>학습 기록 상세</h1>
      <p>기록 번호: {id}</p>
    </div>
  )
}

export default LogDetailPage