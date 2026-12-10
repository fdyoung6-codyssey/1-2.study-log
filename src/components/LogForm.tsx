import { useState } from 'react'
import type { ChangeEvent, FormEvent } from 'react'
import Input from './Input'
import TextArea from './TextArea'
import Select from './Select'
import Button from './Button'
import ErrorState from './ErrorState'
import UnderstandingBadge from './UnderstandingBadge'
import { CATEGORIES } from '../types/studyLog'
import type { StudyLogInput } from '../types/studyLog'
import './LogForm.css'

// 폼 입력값 (입력칸의 값은 모두 글자이므로 string으로 관리)
type FormValues = {
  title: string
  content: string
  category: string
  study_date: string
  study_minutes: string
  understanding: string
}

// 입력칸별 에러 메시지 (문제가 없으면 없음)
type FormErrors = {
  title?: string
  content?: string
  category?: string
  study_date?: string
  study_minutes?: string
}

type LogFormProps = {
  initialValues?: StudyLogInput                     // 수정할 때 처음에 채울 값
  submitLabel: string                               // 저장 버튼 글자
  onSubmit: (input: StudyLogInput) => Promise<void> // 저장할 때 할 일 (부모가 정함)
  onCancel: () => void                              // 취소할 때 할 일
}

// 오늘 날짜를 'YYYY-MM-DD'로 만들기 (한국 시간 기준)
function today() {
  const d = new Date()
  const month = String(d.getMonth() + 1).padStart(2, '0')
  const day = String(d.getDate()).padStart(2, '0')
  return `${d.getFullYear()}-${month}-${day}`
}

// 처음 폼에 넣을 값 만들기 (수정이면 기존 값, 작성이면 빈 값)
function toFormValues(initial?: StudyLogInput): FormValues {
  return {
    title: initial?.title ?? '',
    content: initial?.content ?? '',
    category: initial?.category ?? '',
    study_date: initial?.study_date ?? today(),
    study_minutes: initial?.study_minutes != null ? String(initial.study_minutes) : '',
    understanding: String(initial?.understanding ?? 3),
  }
}

// 입력값 검사: 문제가 있는 칸만 메시지를 담아 돌려줍니다.
function validate(values: FormValues): FormErrors {
  const errors: FormErrors = {}

  if (values.title.trim() === '') errors.title = '제목을 입력해 주세요.'
  else if (values.title.length > 100) errors.title = '제목은 100자 이내로 입력해 주세요.'

  if (values.content.trim() === '') errors.content = '배운 내용을 입력해 주세요.'
  if (values.category === '') errors.category = '과정·분야를 선택해 주세요.'
  if (values.study_date === '') errors.study_date = '학습일을 입력해 주세요.'

  if (values.study_minutes !== '') {
    const minutes = Number(values.study_minutes)
    if (!Number.isInteger(minutes) || minutes < 0) {
      errors.study_minutes = '학습 시간은 0 이상의 정수로 입력해 주세요.'
    }
  }

  return errors
}

// 학습 기록 작성·수정 공용 폼
function LogForm({ initialValues, submitLabel, onSubmit, onCancel }: LogFormProps) {
  const [values, setValues] = useState<FormValues>(() => toFormValues(initialValues))
  const [submitted, setSubmitted] = useState(false)   // 저장을 한 번이라도 눌렀는지
  const [submitting, setSubmitting] = useState(false) // 저장 요청 중인지
  const [submitError, setSubmitError] = useState<string | null>(null)

  // 저장을 한 번 누른 뒤부터 에러를 보여 줍니다. (처음부터 빨간 글씨가 보이지 않게)
  const errors = submitted ? validate(values) : {}

  // 모든 입력칸이 함께 쓰는 변경 함수 (name으로 어느 칸인지 구분)
  function handleChange(
    e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>,
  ) {
    const { name, value } = e.target
    setValues((prev) => ({ ...prev, [name]: value }))
  }

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault() // 브라우저가 페이지를 새로고침하지 않게 막기
    setSubmitted(true)

    // 에러가 하나라도 있으면 제출하지 않음
    if (Object.keys(validate(values)).length > 0) return

    setSubmitting(true)
    setSubmitError(null)
    try {
      // 글자로 관리하던 값을 저장용 모양(StudyLogInput)으로 바꿔서 전달
      await onSubmit({
        title: values.title.trim(),
        content: values.content.trim(),
        category: values.category,
        study_date: values.study_date,
        study_minutes: values.study_minutes === '' ? null : Number(values.study_minutes),
        understanding: Number(values.understanding),
      })
      // 성공하면 부모가 다른 페이지로 이동시킵니다.
    } catch {
      setSubmitError('저장에 실패했습니다. 다시 시도하세요.')
      setSubmitting(false)
    }
  }

  return (
    <div className="log-form-layout">
      <form className="log-form" onSubmit={handleSubmit} noValidate>
        {submitError && <ErrorState message={submitError} />}

        <Input
          label="제목"
          name="title"
          value={values.title}
          onChange={handleChange}
          placeholder="예: useEffect 의존성 배열 정리"
          error={errors.title}
          required
        />

        <TextArea
          label="배운 내용"
          name="content"
          value={values.content}
          onChange={handleChange}
          placeholder="오늘 배운 내용을 자유롭게 적어 보세요."
          error={errors.content}
          required
        />

        <div className="log-form-row">
          <Select
            label="과정·분야"
            name="category"
            value={values.category}
            onChange={handleChange}
            options={CATEGORIES}
            error={errors.category}
            required
          />
          <Input
            label="학습일"
            name="study_date"
            type="date"
            value={values.study_date}
            onChange={handleChange}
            error={errors.study_date}
            required
          />
        </div>

        <div className="log-form-row">
          <Input
            label="학습 시간(분)"
            name="study_minutes"
            type="number"
            value={values.study_minutes}
            onChange={handleChange}
            placeholder="예: 60"
            error={errors.study_minutes}
          />
          <Select
            label="이해도 (1~5)"
            name="understanding"
            value={values.understanding}
            onChange={handleChange}
            options={['1', '2', '3', '4', '5']}
          />
        </div>

        <div className="log-form-actions">
          <Button type="submit" disabled={submitting}>
            {submitting ? '저장 중...' : submitLabel}
          </Button>
          <Button variant="secondary" onClick={onCancel} disabled={submitting}>
            취소
          </Button>
        </div>
      </form>

      {/* 오른쪽: 입력할 때마다 바뀌는 미리보기 */}
      <aside>
        <p className="log-form-preview-title">미리보기</p>
        <div className="log-form-preview">
          <small>
            {values.category || '분야 미선택'} · {values.study_date}
          </small>
          <h3>{values.title || '(제목 없음)'}</h3>
          {values.understanding !== '' && (
            <UnderstandingBadge level={Number(values.understanding)} />
          )}
          <p>{values.content || '(배운 내용 없음)'}</p>
        </div>
      </aside>
    </div>
  )
}

export default LogForm