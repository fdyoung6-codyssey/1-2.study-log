import { useEffect, useState } from 'react'
import { supabase } from '../lib/supabase'
import type { StudyLog } from '../types/studyLog'

// 학습 기록 목록을 불러오는 커스텀 훅
export function useLogs() {
  const [logs, setLogs] = useState<StudyLog[]>([])        // 목록 데이터
  const [loading, setLoading] = useState(true)            // 불러오는 중인지
  const [error, setError] = useState<string | null>(null) // 에러 메시지
  const [reloadKey, setReloadKey] = useState(0)           // 바뀌면 다시 불러옴

  useEffect(() => {
    let ignore = false // 화면이 사라진 뒤 도착한 응답은 무시하기 위한 표시

    async function load() {
      // 최근 학습일 순서로 정렬해서 가져오기
      const { data, error } = await supabase
        .from('study_logs')
        .select('*')
        .order('study_date', { ascending: false })
        .order('id', { ascending: false })

      if (ignore) return

      if (error) {
        setError(error.message)
        setLogs([])
      } else {
        setError(null)
        setLogs(data ?? [])
      }
      setLoading(false)
    }

    load()

    // 정리(cleanup) 함수: 다음 실행 전이나 화면이 사라질 때 실행됩니다.
    return () => {
      ignore = true
    }
  }, [reloadKey]) // reloadKey가 바뀔 때마다 이 effect가 다시 실행됩니다.

  // '다시 시도' 버튼 등에서 부르는 함수
  function refetch() {
    setLoading(true)
    setReloadKey((key) => key + 1)
  }

  return { logs, loading, error, refetch }
}