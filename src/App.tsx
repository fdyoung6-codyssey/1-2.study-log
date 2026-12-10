import { Routes, Route } from 'react-router-dom'
import HomePage from './pages/HomePage'
import LogListPage from './pages/LogListPage'
import LogNewPage from './pages/LogNewPage'
import LogDetailPage from './pages/LogDetailPage'
import LogEditPage from './pages/LogEditPage'
import AboutPage from './pages/AboutPage'
import NotFoundPage from './pages/NotFoundPage'

// 주소(path)와 보여 줄 페이지(element)를 짝지어 둡니다.
function App() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/logs" element={<LogListPage />} />
      <Route path="/logs/new" element={<LogNewPage />} />
      <Route path="/logs/:id" element={<LogDetailPage />} />
      <Route path="/logs/:id/edit" element={<LogEditPage />} />
      <Route path="/about" element={<AboutPage />} />
      {/* 위 주소에 하나도 맞지 않으면 Not Found */}
      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  )
}

export default App