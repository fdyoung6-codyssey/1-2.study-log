import { Link, useNavigate, useParams } from 'react-router-dom'
import { useLogDetail } from '../hooks/useLogDetail'
import { updateLog } from '../api/studyLogs'
import LogForm from '../components/LogForm'
import Loading from '../components/Loading'
import ErrorState from '../components/ErrorState'
import EmptyState from '../components/EmptyState'
import type { StudyLogInput } from '../types/studyLog'
import { useToast } from '../contexts/toastContext'

// 학습 기록 수정 (/logs/:id/edit)
function LogEditPage() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { showToast } = useToast() // 전역 알림 Context에서 알림 띄우는 함수를 꺼냄

  // 1) 수정할 기존 기록을 먼저 불러옵니다.
  const { log, loading, error, refetch } = useLogDetail(id)

  // 2) 폼에서 '수정 완료'를 누르면 실행됩니다.
  async function handleUpdate(input: StudyLogInput) {
    await updateLog(Number(id), input) // 실패하면 LogForm이 받아서 빨간 안내 표시
    showToast('학습 기록을 수정했습니다.')
    navigate(`/logs/${id}`)
  }

  // 불러오는 동안·실패·없는 번호 처리 (상세 페이지와 같은 방식)
  if (loading) return <Loading message="수정할 기록을 불러오는 중..." />
  if (error) return <ErrorState onRetry={refetch} />
  if (!log) {
    return (
      <EmptyState
        message="해당 학습 기록을 찾을 수 없습니다."
        action={<Link to="/logs">목록으로 가기</Link>}
      />
    )
  }

  return (
    <div>
      <h1>학습 기록 수정</h1>
      <LogForm
        initialValues={log}            // 기존 값을 폼에 미리 채움
        submitLabel="수정 완료"
        onSubmit={handleUpdate}
        onCancel={() => navigate(`/logs/${id}`)}
      />
    </div>
  )
}

export default LogEditPage