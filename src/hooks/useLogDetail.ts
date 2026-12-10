import { useEffect, useState } from 'react'
import { supabase } from '../lib/supabase'
import type { StudyLog } from '../types/studyLog'

// 학습 기록 한 건을 불러오는 커스텀 훅
// id: 주소에서 꺼낸 기록 번호 (예: '3')
export function useLogDetail(id: string | undefined) {
  const [log, setLog] = useState<StudyLog | null>(null)   // 기록 한 건 (없으면 null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [reloadKey, setReloadKey] = useState(0)

  useEffect(() => {
    let ignore = false

    async function load() {
      const { data, error } = await supabase
        .from('study_logs')
        .select('*')
        .eq('id', Number(id)) // id가 같은 기록만
        .maybeSingle()        // 한 건만 받기 (없으면 null)

      if (ignore) return

      if (error) {
        setError(error.message)
        setLog(null)
      } else {
        setError(null)
        setLog(data)
      }
      setLoading(false)
    }

    load()

    return () => {
      ignore = true
    }
  }, [id, reloadKey]) // id가 바뀌거나 다시 시도하면 다시 불러옴

  function refetch() {
    setLoading(true)
    setReloadKey((key) => key + 1)
  }

  return { log, loading, error, refetch }
}