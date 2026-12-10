import type { ReactNode } from 'react'
import './Button.css'

type ButtonProps = {
  children: ReactNode                              // 버튼 안에 들어갈 글자
  variant?: 'primary' | 'secondary' | 'danger'     // 버튼 색 종류
  type?: 'button' | 'submit'                       // 폼 제출용이면 'submit'
  disabled?: boolean                               // 누를 수 없는 상태
  onClick?: () => void                             // 클릭했을 때 할 일
}

function Button({
  children,
  variant = 'primary',
  type = 'button',
  disabled = false,
  onClick,
}: ButtonProps) {
  return (
    <button
      type={type}
      className={`btn btn-${variant}`}
      disabled={disabled}
      onClick={onClick}
    >
      {children}
    </button>
  )
}

export default Button