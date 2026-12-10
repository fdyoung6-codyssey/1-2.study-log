import { useParams } from 'react-router-dom'

// 학습 기록 수정 (/logs/:id/edit)
function LogEditPage() {
  const { id } = useParams()

  return (
    <div>
      <h1>학습 기록 수정</h1>
      <p>수정할 기록 번호: {id}</p>
    </div>
  )
}

export default LogEditPage