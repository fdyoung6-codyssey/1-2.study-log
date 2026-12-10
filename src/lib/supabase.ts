import { createClient } from '@supabase/supabase-js'

// .env 파일에 적은 값을 읽어 옵니다.
const supabaseUrl = import.meta.env.VITE_SUPABASE_URL
const supabaseKey = import.meta.env.VITE_SUPABASE_ANON_KEY

// 값이 없으면 바로 알려 줍니다. (배포할 때 환경변수를 빠뜨리는 실수를 막기 위해)
if (!supabaseUrl || !supabaseKey) {
  throw new Error('.env에 VITE_SUPABASE_URL과 VITE_SUPABASE_ANON_KEY를 설정해 주세요.')
}

// 앱 전체에서 이 supabase 하나를 가져다 씁니다.
export const supabase = createClient(supabaseUrl, supabaseKey)