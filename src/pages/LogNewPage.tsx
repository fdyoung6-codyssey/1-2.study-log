import { useNavigate } from 'react-router-dom'
import LogForm from '../components/LogForm'
import { createLog } from '../api/studyLogs'
import type { StudyLogInput } from '../types/studyLog'
import { useToast } from '../contexts/toastContext'

// 새 학습 기록 작성 (/logs/new)
function LogNewPage() {
  const navigate = useNavigate()
  const { showToast } = useToast() // 전역 알림 Context에서 알림 띄우는 함수를 꺼냄

  // 폼에서 '저장'을 누르면 실행됩니다.
  async function handleCreate(input: StudyLogInput) {
    // 실패하면 createLog가 에러를 던지고, LogForm이 받아서 빨간 안내를 띄웁니다.
    const saved = await createLog(input)

    // 성공하면 전역 알림을 띄우고, 새로 만든 기록의 상세 페이지로 이동
    showToast('학습 기록을 저장했습니다.')
    navigate(`/logs/${saved.id}`)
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