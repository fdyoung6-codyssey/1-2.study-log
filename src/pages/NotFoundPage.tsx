import { Link } from 'react-router-dom'

// 없는 주소로 들어왔을 때 (*)
function NotFoundPage() {
  return (
    <div>
      <h1>페이지를 찾을 수 없습니다</h1>
      <p>주소를 다시 확인해 주세요.</p>
      {/* Link는 페이지를 새로 불러오지 않고 주소만 바꿉니다 */}
      <Link to="/">홈으로 가기</Link>
    </div>
  )
}

export default NotFoundPage