import { createClient } from '@supabase/supabase-js'

// 環境変数から設定を取得
const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || 'https://placeholder.supabase.co'
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || 'placeholder-key'

// 環境変数の存在チェック（開発環境でのみ警告）
if (process.env.NODE_ENV === 'development' && (!process.env.NEXT_PUBLIC_SUPABASE_URL || !process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY)) {
  console.warn(
    'Missing Supabase environment variables. Please check your .env.local file.'
  )
}

// Supabaseクライアントを作成
export const supabase = createClient(supabaseUrl, supabaseAnonKey)
