import { createClient } from '@supabase/supabase-js'

// 環境変数から設定を取得
const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY

// 環境変数の必須チェック - 本番環境では必須、開発環境では警告のみ
if (!supabaseUrl || !supabaseAnonKey) {
  if (process.env.NODE_ENV === 'production') {
    throw new Error(
      'Missing required Supabase environment variables: NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY'
    )
  } else {
    console.warn(
      'Warning: Missing Supabase environment variables. Some features may not work properly.'
    )
  }
}

// Supabaseクライアントを作成（環境変数がない場合はダミー値を使用）
export const supabase = createClient(
  supabaseUrl || 'https://placeholder.supabase.co',
  supabaseAnonKey || 'placeholder-key'
)
