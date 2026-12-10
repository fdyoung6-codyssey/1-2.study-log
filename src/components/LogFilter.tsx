import './LogList.css'

type LogFilterProps = {
  options: string[]                 // 분야 목록 (Python, Git ...)
  value: string                     // 지금 선택된 분야 ('' 이면 전체)
  onChange: (value: string) => void // 버튼을 눌렀을 때 부모에게 알림
}

// 분야 필터 버튼 줄
function LogFilter({ options, value, onChange }: LogFilterProps) {
  // 맨 앞에 '전체'(빈 글자)를 붙여서 버튼 목록을 만듭니다.
  const buttons = ['', ...options]

  return (
    <div className="log-filter">
      {buttons.map((option) => (
        <button
          key={option || 'all'}
          type="button"
          // 선택된 버튼에만 selected 클래스를 붙입니다.
          className={option === value ? 'log-filter-button selected' : 'log-filter-button'}
          onClick={() => onChange(option)}
        >
          {option || '전체'}
        </button>
      ))}
    </div>
  )
}

export default LogFilter