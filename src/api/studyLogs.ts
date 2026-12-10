import { supabase } from '../lib/supabase'
import type { StudyLog, StudyLogInput } from '../types/studyLog'

// 새 학습 기록 등록 → 저장된 기록(새 id 포함)을 돌려줍니다.
export async function createLog(input: StudyLogInput): Promise<StudyLog> {
  const { data, error } = await supabase
    .from('study_logs')
    .insert(input)
    .select()  // 저장된 결과를 다시 받아 오기
    .single()

  if (error) throw new Error(error.message) // 실패하면 에러를 던져 화면에서 처리
  return data
}

// 기존 학습 기록 수정
export async function updateLog(id: number, input: StudyLogInput): Promise<StudyLog> {
  const { data, error } = await supabase
    .from('study_logs')
    .update(input)
    .eq('id', id)
    .select()
    .single()

  if (error) throw new Error(error.message)
  return data
}

// 학습 기록 삭제
export async function deleteLog(id: number): Promise<void> {
  const { error } = await supabase
    .from('study_logs')
    .delete()
    .eq('id', id)

  if (error) throw new Error(error.message)
}