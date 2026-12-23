import { useMemo } from 'react'
import { Link } from 'react-router-dom'
import { useLogs } from '../hooks/useLogs'
import LogList from '../components/LogList'
import Loading from '../components/Loading'
import ErrorState from '../components/ErrorState'
import EmptyState from '../components/EmptyState'
import './HomePage.css'

// 홈 화면 (/): 학습 요약 + 최근 기록
function HomePage() {
  // 목록 페이지와 같은 훅을 다시 사용합니다.
  const { logs, loading, error, refetch } = useLogs()

  // ── 불러온 기록으로 요약 숫자 계산 (보너스: useMemo) ──
  // logs가 바뀔 때만 다시 계산하고, 그 밖의 리렌더링에서는 기억해 둔 결과를 씁니다.
  const { totalCount, totalTimeText, averageUnderstanding } = useMemo(() => {
    const totalCount = logs.length

    // 학습 시간 합계 (비어 있는 기록은 0분으로 계산)
    const totalMinutes = logs.reduce((sum, log) => sum + (log.study_minutes ?? 0), 0)
    const hours = Math.floor(totalMinutes / 60)
    const minutes = totalMinutes % 60
    const totalTimeText = hours > 0 ? `${hours}시간 ${minutes}분` : `${minutes}분`

    // 평균 이해도 (기록이 없으면 0)
    const averageUnderstanding =
      totalCount === 0 ? 0 : logs.reduce((sum, log) => sum + log.understanding, 0) / totalCount

    return { totalCount, totalTimeText, averageUnderstanding }
  }, [logs])

  // 최근 기록 3개도 logs가 바뀔 때만 새로 자릅니다.
  const recentLogs = useMemo(() => logs.slice(0, 3), [logs])

  // 상태에 따라 아래쪽 내용을 고릅니다.
  function renderContent() {
    if (loading) return <Loading message="학습 요약을 불러오는 중..." />
    if (error) return <ErrorState onRetry={refetch} />
    if (totalCount === 0) {
      return (
        <EmptyState
          message="아직 학습 기록이 없습니다. 오늘 배운 내용을 기록해 보세요."
          action={<Link to="/logs/new">첫 기록 작성하기</Link>}
        />
      )
    }

    return (
      <>
        <div className="home-stats">
          <div className="home-stat">
            <p className="home-stat-label">총 기록</p>
            <p className="home-stat-value">{totalCount}개</p>
          </div>
          <div className="home-stat">
            <p className="home-stat-label">총 학습 시간</p>
            <p className="home-stat-value">{totalTimeText}</p>
          </div>
          <div className="home-stat">
            <p className="home-stat-label">평균 이해도</p>
            <p className="home-stat-value">{averageUnderstanding.toFixed(1)}</p>
          </div>
        </div>

        <div className="home-section-header">
          <h2>최근 학습 기록</h2>
          <Link to="/logs">전체 보기 →</Link>
        </div>
        <LogList logs={recentLogs} />
      </>
    )
  }

  return (
    <div>
      <h1>코디세이 학습 기록장</h1>
      <p>코디세이에서 배운 내용을 기록하고 복습하는 공간입니다.</p>
      {renderContent()}
    </div>
  )
}

export default HomePage