import { NavLink } from 'react-router-dom'
import './Header.css'

// Header가 받는 props의 타입
type HeaderProps = {
  title: string // 왼쪽에 보일 서비스 이름
}

// 메뉴 목록 (여기에 추가하면 메뉴가 늘어납니다)
const menus = [
  { to: '/', label: '홈' },
  { to: '/logs', label: '학습 기록' },
  { to: '/logs/new', label: '새 기록' },
  { to: '/about', label: '소개' },
]

function Header({ title }: HeaderProps) {
  return (
    <header className="header">
      <div className="header-inner">
        <NavLink to="/" className="header-title">
          {title}
        </NavLink>

        <nav className="header-nav">
          {menus.map((menu) => (
            // NavLink는 현재 주소와 같으면 'active' 클래스를 자동으로 붙입니다.
            // end: 주소가 정확히 같을 때만 active
            <NavLink key={menu.to} to={menu.to} end className="header-link">
              {menu.label}
            </NavLink>
          ))}
        </nav>
      </div>
    </header>
  )
}

export default Header