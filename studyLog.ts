// 학습 기록 한 건의 모양
// Supabase의 study_logs 테이블과 같은 구조로 맞춥니다.
export type StudyLog = {
  id: number                    // 자동 번호
  title: string                 // 제목
  content: string               // 배운 내용
  category: string              // 과정·분야 (Python, Git, React 등)
  study_date: string            // 학습일 'YYYY-MM-DD'
  study_minutes: number | null  // 학습 시간(분), 비워 두면 null
  understanding: number         // 이해도 1~5
  created_at: string            // 등록 시각 (자동)
}

// 작성·수정 폼에서 보낼 값
// id와 created_at은 Supabase가 자동으로 만들기 때문에 뺍니다.
export type StudyLogInput = Omit<StudyLog, 'id' | 'created_at'>

// 과정·분야 선택지 (필터와 폼에서 함께 사용)
export const CATEGORIES = ['Python', 'Git', 'React', 'TypeScript', 'AI', '기타']