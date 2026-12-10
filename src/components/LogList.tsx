import LogCard from './LogCard'
import type { StudyLog } from '../types/studyLog'
import './LogList.css'

type LogListProps = {
  logs: StudyLog[] // 보여 줄 학습 기록 목록
}

// 학습 기록 카드 목록
function LogList({ logs }: LogListProps) {
  return (
    <div className="log-list">
      {logs.map((log) => (
        // key: 카드마다 다른 값(id)을 주어 React가 구분할 수 있게 합니다.
        <LogCard key={log.id} log={log} />
      ))}
    </div>
  )
}

export default LogList