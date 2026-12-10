import { useNavigate } from 'react-router-dom'
import LogForm from '../components/LogForm'
import { createLog } from '../api/studyLogs'
import type { StudyLogInput } from '../types/studyLog'

// 새 학습 기록 작성 (/logs/new)
function LogNewPage() {
  const navigate = useNavigate()

  // 폼에서 '저장'을 누르면 실행됩니다.
  async function handleCreate(input: StudyLogInput) {
    // 실패하면 createLog가 에러를 던지고, LogForm이 받아서 빨간 안내를 띄웁니다.
    const saved = await createLog(input)

    // 성공하면 새로 만든 기록의 상세 페이지로 이동 (알림 문구 함께 전달)
    navigate(`/logs/${saved.id}`, { state: { message: '학습 기록을 저장했습니다.' } })
  }

  return (
    <div>
      <h1>새 학습 기록</h1>
      <LogForm
        submitLabel="저장"
        onSubmit={handleCreate}
        onCancel={() => navigate('/logs')}
      />
    </div>
  )
}

export default LogNewPage