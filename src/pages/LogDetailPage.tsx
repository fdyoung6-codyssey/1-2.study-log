import { useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { useLogDetail } from '../hooks/useLogDetail'
import { deleteLog } from '../api/studyLogs'
import Button from '../components/Button'
import Loading from '../components/Loading'
import ErrorState from '../components/ErrorState'
import EmptyState from '../components/EmptyState'
import UnderstandingBadge from '../components/UnderstandingBadge'
import { useToast } from '../contexts/toastContext'
import './LogDetailPage.css'

// 학습 기록 상세 (/logs/:id)
function LogDetailPage() {
  const { id } = useParams()          // 주소의 :id 꺼내기
  const navigate = useNavigate()      // 코드로 페이지를 이동하는 함수
  const { showToast } = useToast()    // 전역 알림 Context에서 알림 띄우는 함수를 꺼냄
  const { log, loading, error, refetch } = useLogDetail(id)

  const [deleting, setDeleting] = useState(false)                 // 삭제 중인지
  const [deleteError, setDeleteError] = useState<string | null>(null)

  // 삭제 버튼을 눌렀을 때
  async function handleDelete() {
    if (!log) return
    // 확인 창에서 '취소'를 누르면 여기서 멈춤
    if (!window.confirm(`"${log.title}" 기록을 삭제할까요?`)) return

    setDeleting(true)
    setDeleteError(null)
    try {
      await deleteLog(log.id)
      // 삭제 성공 → 전역 알림을 띄우고 목록으로 이동
      showToast('학습 기록을 삭제했습니다.')
      navigate('/logs')
    } catch {
      setDeleteError('삭제에 실패했습니다. 다시 시도하세요.')
      setDeleting(false)
    }
  }

  // 상태에 따라 먼저 처리
  if (loading) return <Loading message="학습 기록을 불러오는 중..." />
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
      <div className="detail-box">
        <div className="detail-meta">
          <span>{log.category}</span>
          <span>{log.study_date}</span>
          {log.study_minutes !== null && <span>{log.study_minutes}분</span>}
        </div>

        <h1 className="detail-title">{log.title}</h1>
        <UnderstandingBadge level={log.understanding} />
        <p className="detail-content">{log.content}</p>
      </div>

      {/* 삭제에 실패했을 때만 보임 */}
      {deleteError && <ErrorState message={deleteError} />}

      <div className="detail-actions">
        <Button variant="secondary" onClick={() => navigate('/logs')}>
          목록으로
        </Button>
        <Button onClick={() => navigate(`/logs/${log.id}/edit`)}>수정</Button>
        <Button variant="danger" onClick={handleDelete} disabled={deleting}>
          {deleting ? '삭제 중...' : '삭제'}
        </Button>
      </div>
    </div>
  )
}

export default LogDetailPage