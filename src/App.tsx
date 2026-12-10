import { Routes, Route } from 'react-router-dom'
import HomePage from './pages/HomePage'
import LogListPage from './pages/LogListPage'
import LogNewPage from './pages/LogNewPage'
import LogDetailPage from './pages/LogDetailPage'
import LogEditPage from './pages/LogEditPage'
import AboutPage from './pages/AboutPage'
import NotFoundPage from './pages/NotFoundPage'
import Layout from './components/Layout'

// 주소(path)와 보여 줄 페이지(element)를 짝지어 둡니다.
function App() {
  return (
    <Routes>
      {/* 안쪽의 모든 페이지에 Layout(헤더)이 씌워집니다 */}
      <Route element={<Layout />}>
        <Route path="/" element={<HomePage />} />
        <Route path="/logs" element={<LogListPage />} />
        <Route path="/logs/new" element={<LogNewPage />} />
        <Route path="/logs/:id" element={<LogDetailPage />} />
        <Route path="/logs/:id/edit" element={<LogEditPage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  )
}

export default App