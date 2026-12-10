import { Link } from 'react-router-dom'
import UnderstandingBadge from './UnderstandingBadge'
import type { StudyLog } from '../types/studyLog'
import './LogCard.css'

type LogCardProps = {
  log: StudyLog // 카드에 보여 줄 학습 기록 하나
}

// 학습 기록 카드 한 장 (누르면 상세 페이지로 이동)
function LogCard({ log }: LogCardProps) {
  return (
    <Link to={`/logs/${log.id}`} className="log-card">
      <div className="log-card-meta">
        <span>{log.category}</span>
        <span>{log.study_date}</span>
      </div>

      <h3 className="log-card-title">{log.title}</h3>
      <p className="log-card-content">{log.content}</p>

      <div className="log-card-footer">
        <UnderstandingBadge level={log.understanding} />
        {/* 학습 시간이 있을 때만 표시 */}
        {log.study_minutes !== null && <span>{log.study_minutes}분</span>}
      </div>
    </Link>
  )
}

export default LogCard