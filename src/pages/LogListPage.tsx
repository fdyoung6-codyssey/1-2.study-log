import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { useLogs } from '../hooks/useLogs'
import LogFilter from '../components/LogFilter'
import LogList from '../components/LogList'
import Loading from '../components/Loading'
import ErrorState from '../components/ErrorState'
import EmptyState from '../components/EmptyState'
import { CATEGORIES } from '../types/studyLog'

// 학습 기록 목록 (/logs)
function LogListPage() {
  // 커스텀 훅에서 목록 데이터와 상태를 받아 옵니다.
  const { logs, loading, error, refetch } = useLogs()

  // 선택된 분야 ('' 이면 전체)
  const [category, setCategory] = useState('')

  // 선택된 분야의 기록만 골라냅니다. (보너스: useMemo)
  // logs나 category가 바뀔 때만 다시 거르고, 그 밖의 리렌더링에서는 기억해 둔 결과를 씁니다.
  const filteredLogs = useMemo(
    () => (category === '' ? logs : logs.filter((log) => log.category === category)),
    [logs, category],
  )

  // 상태에 따라 보여 줄 내용을 하나만 고릅니다.
  function renderContent() {
    if (loading) {
      return <Loading message="학습 기록을 불러오는 중..." />
    }
    if (error) {
      return <ErrorState onRetry={refetch} />
    }
    if (logs.length === 0) {
      return (
        <EmptyState
          message="아직 학습 기록이 없습니다."
          action={<Link to="/logs/new">첫 기록 작성하기</Link>}
        />
      )
    }
    if (filteredLogs.length === 0) {
      return <EmptyState message={`${category} 분야의 기록이 없습니다.`} />
    }
    return <LogList logs={filteredLogs} />
  }

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <h1>학습 기록 목록</h1>
        <Link to="/logs/new">+ 새 기록 작성</Link>
      </div>

      <LogFilter options={CATEGORIES} value={category} onChange={setCategory} />

      {renderContent()}
    </div>
  )
}

export default LogListPage