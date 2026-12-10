import type { ChangeEvent } from 'react'
import './FormField.css'

type InputProps = {
  label: string                                        // 입력칸 위 제목
  name: string                                         // 입력칸 이름(구분용)
  value: string                                        // 현재 입력값
  onChange: (e: ChangeEvent<HTMLInputElement>) => void // 입력할 때마다 실행
  type?: 'text' | 'date' | 'number'                    // 입력 종류
  placeholder?: string                                 // 흐린 안내 글자
  error?: string                                       // 있으면 빨간 안내문
  required?: boolean                                   // 필수 표시(*)
}

function Input({
  label,
  name,
  value,
  onChange,
  type = 'text',
  placeholder,
  error,
  required = false,
}: InputProps) {
  return (
    <div className="field">
      <label htmlFor={name} className="field-label">
        {label}
        {required && <span className="field-required"> *</span>}
      </label>
      <input
        id={name}
        name={name}
        type={type}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        className={error ? 'field-input field-input-error' : 'field-input'}
      />
      {error && <p className="field-error">{error}</p>}
    </div>
  )
}

export default Input