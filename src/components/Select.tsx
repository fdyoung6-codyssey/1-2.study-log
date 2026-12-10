import type { ChangeEvent } from 'react'
import './FormField.css'

type SelectProps = {
  label: string
  name: string
  value: string
  onChange: (e: ChangeEvent<HTMLSelectElement>) => void
  options: string[] // 고를 수 있는 항목들
  error?: string
  required?: boolean
}

// 목록에서 하나를 고르는 칸 (과정·분야 등)
function Select({
  label,
  name,
  value,
  onChange,
  options,
  error,
  required = false,
}: SelectProps) {
  return (
    <div className="field">
      <label htmlFor={name} className="field-label">
        {label}
        {required && <span className="field-required"> *</span>}
      </label>
      <select
        id={name}
        name={name}
        value={value}
        onChange={onChange}
        className={error ? 'field-input field-input-error' : 'field-input'}
      >
        <option value="">선택하세요</option>
        {options.map((option) => (
          <option key={option} value={option}>
            {option}
          </option>
        ))}
      </select>
      {error && <p className="field-error">{error}</p>}
    </div>
  )
}

export default Select