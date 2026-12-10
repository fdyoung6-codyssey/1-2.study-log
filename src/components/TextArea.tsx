import type { ChangeEvent } from 'react'
import './FormField.css'

type TextAreaProps = {
  label: string
  name: string
  value: string
  onChange: (e: ChangeEvent<HTMLTextAreaElement>) => void
  placeholder?: string
  error?: string
  required?: boolean
  rows?: number // 보이는 줄 수
}

// 여러 줄 입력칸 (배운 내용 등)
function TextArea({
  label,
  name,
  value,
  onChange,
  placeholder,
  error,
  required = false,
  rows = 6,
}: TextAreaProps) {
  return (
    <div className="field">
      <label htmlFor={name} className="field-label">
        {label}
        {required && <span className="field-required"> *</span>}
      </label>
      <textarea
        id={name}
        name={name}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        rows={rows}
        className={error ? 'field-input field-input-error' : 'field-input'}
      />
      {error && <p className="field-error">{error}</p>}
    </div>
  )
}

export default TextArea