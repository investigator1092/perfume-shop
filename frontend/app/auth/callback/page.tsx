'use client'
import { useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { supabase } from '../../lib/supabaseClient'

// 動的レンダリングを強制
export const dynamic = 'force-dynamic'

export default function AuthCallbackPage() {
  const router = useRouter()

  useEffect(() => {
    const handleAuthCallback = async () => {
      try {
        // プロバイダから戻って来たときに?code=...が付与される（PKCE）。
        const search = window.location.search
        const hasCode = typeof window !== 'undefined' && search.includes('code=')
        const hasErrorDesc = typeof window !== 'undefined' && search.includes('error_description=')

        if (hasErrorDesc) {
          // プロバイダエラー
          router.replace('/auth?error=oauth_failed')
          return
        }

        if (hasCode) {
          // セッション交換（Supabase v2）
          const { error: exchangeError } = await supabase.auth.exchangeCodeForSession(
            window.location.href
          )
          if (exchangeError) {
            console.error('Auth exchange error:', exchangeError)
            router.replace('/auth?error=exchange_failed')
            return
          }
        }

        // 現在のセッション確認
        const { data, error } = await supabase.auth.getSession()
        if (error) {
          console.error('Auth callback error:', error)
          router.replace('/auth?error=callback_failed')
          return
        }

        if (data.session) {
          router.replace('/')
        } else {
          router.replace('/auth')
        }
      } catch (err) {
        console.error('Auth callback error:', err)
        router.replace('/auth?error=callback_failed')
      }
    }

    handleAuthCallback()
  }, [router])

  return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="text-center">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary mx-auto mb-4"></div>
        <p className="text-gray-600">ログイン処理中...</p>
      </div>
    </div>
  )
}
