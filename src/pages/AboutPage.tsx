// 기술 스택 목록 (배열로 두고 map으로 표를 그립니다)
const techStack = [
  { name: 'React 19', role: '컴포넌트 기반 UI' },
  { name: 'TypeScript', role: '데이터·props 타입 지정' },
  { name: 'Vite', role: '개발 서버와 빌드' },
  { name: 'React Router', role: '페이지 라우팅 (7개 경로)' },
  { name: 'Supabase', role: '데이터베이스 (학습 기록 CRUD)' },
  { name: '순수 CSS', role: '스타일링' },
  { name: 'Vercel', role: '배포' },
]

// 소개 (/about)
function AboutPage() {
  return (
    <div>
      <h1>소개</h1>
      <p>
        코디세이 학습 기록장은 코디세이에서 배운 내용을 기록하고 복습하기 위해 만든
        React 단일 페이지 애플리케이션(SPA)입니다.
      </p>

      <h2>주요 기능</h2>
      <ul>
        <li>학습 기록 등록·조회·수정·삭제 (CRUD)</li>
        <li>과정·분야별 필터</li>
        <li>입력 내용 실시간 미리보기와 필수값 검증</li>
        <li>로딩·에러·빈 상태를 공통 컴포넌트로 표시</li>
        <li>저장·수정·삭제 후 알림 표시</li>
        <li>홈 화면 학습 요약 (총 기록, 총 학습 시간, 평균 이해도)</li>
      </ul>

      <h2>기술 스택</h2>
      <table>
        <thead>
          <tr>
            <th style={{ textAlign: 'left', paddingRight: 24 }}>기술</th>
            <th style={{ textAlign: 'left' }}>용도</th>
          </tr>
        </thead>
        <tbody>
          {techStack.map((tech) => (
            <tr key={tech.name}>
              <td style={{ paddingRight: 24 }}>{tech.name}</td>
              <td>{tech.role}</td>
            </tr>
          ))}
        </tbody>
      </table>

      <h2>폴더 구조</h2>
      <ul>
        <li><code>pages</code>: 주소마다 보여 줄 화면</li>
        <li><code>components</code>: 여러 화면에서 다시 쓰는 UI 조각</li>
        <li><code>hooks</code>: 데이터를 불러오는 커스텀 훅 (useLogs, useLogDetail)</li>
        <li><code>api</code>: 등록·수정·삭제 요청 함수</li>
        <li><code>lib</code>: Supabase 연결</li>
        <li><code>types</code>: 데이터 타입 (StudyLog)</li>
      </ul>

      <p>
        소스 코드:{' '}
        <a href="https://github.com/fdyoung6-codyssey/1-2.study-log" target="_blank" rel="noreferrer">
          GitHub 저장소
        </a>
      </p>
    </div>
  )
}

export default AboutPage