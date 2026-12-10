import './UnderstandingBadge.css'

type UnderstandingBadgeProps = {
  level: number // 이해도 1~5
}

// 숫자 순서대로의 이름 (0번 자리는 쓰지 않아서 비워 둠)
const LABELS = ['', '어려움', '조금 어려움', '보통', '이해함', '완벽 이해']

// 이해도를 별과 글자로 보여 주는 작은 배지
function UnderstandingBadge({ level }: UnderstandingBadgeProps) {
  // 예: level이 3이면 ★★★☆☆
  const stars = '★'.repeat(level) + '☆'.repeat(5 - level)

  return (
    <span className={`badge badge-level-${level}`}>
      {stars} {LABELS[level]}
    </span>
  )
}

export default UnderstandingBadge