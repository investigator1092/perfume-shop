'use client'
import { useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { Mail, ArrowLeft, CheckCircle } from 'lucide-react'

export default function ResetPasswordPage() {
  const [email, setEmail] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [isSubmitted, setIsSubmitted] = useState(false)
  const [error, setError] = useState('')
  const router = useRouter()

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)
    setError('')

    try {
      // 実際のパスワードリセット処理はここに実装
      console.log('パスワードリセット要求:', email)
      
      // 処理完了をシミュレート
      await new Promise(resolve => setTimeout(resolve, 1000))
      
      setIsSubmitted(true)
    } catch (err) {
      setError('パスワードリセット中にエラーが発生しました')
    } finally {
      setIsLoading(false)
    }
  }

  if (isSubmitted) {
    return (
      <div className="min-h-screen bg-gray-50 flex flex-col justify-center py-12 sm:px-6 lg:px-8">
        <div className="sm:mx-auto sm:w-full sm:max-w-md">
          <div className="text-center mb-8">
            <Link 
              href="/auth"
              className="inline-flex items-center text-primary hover:text-primary-600 transition-colors mb-4"
            >
              <ArrowLeft className="w-4 h-4 mr-2" />
              ログインページに戻る
            </Link>
          </div>

          <div className="bg-white py-8 px-4 shadow sm:rounded-lg sm:px-10 text-center">
            <CheckCircle className="mx-auto h-12 w-12 text-green-600 mb-4" />
            <h2 className="text-2xl font-bold text-gray-900 mb-4">
              パスワードリセットメールを送信しました
            </h2>
            <p className="text-gray-600 mb-6">
              <strong>{email}</strong> 宛にパスワードリセット用のリンクを送信しました。
              メールをご確認の上、リンクをクリックしてパスワードを再設定してください。
            </p>
            
            <div className="space-y-3">
              <Link
                href="/auth"
                className="inline-block w-full bg-primary text-white py-2 px-4 rounded-md font-medium hover:bg-primary-600 transition-colors"
              >
                ログインページに戻る
              </Link>
              
              <Link
                href="/"
                className="inline-block w-full bg-gray-500 text-white py-2 px-4 rounded-md font-medium hover:bg-gray-600 transition-colors"
              >
                ホームページに戻る
              </Link>
            </div>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col justify-center py-12 sm:px-6 lg:px-8">
      <div className="sm:mx-auto sm:w-full sm:max-w-md">
        {/* ヘッダー */}
        <div className="text-center mb-8">
          <Link 
            href="/auth"
            className="inline-flex items-center text-primary hover:text-primary-600 transition-colors mb-4"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            ログインページに戻る
          </Link>
          
          <h2 className="text-3xl font-bold text-gray-900">パスワードをリセット</h2>
          <p className="mt-2 text-sm text-gray-600">
            登録済みのメールアドレスを入力してください
          </p>
        </div>

        <div className="bg-white py-8 px-4 shadow sm:rounded-lg sm:px-10">
          {/* エラーメッセージ */}
          {error && (
            <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-md">
              <p className="text-sm text-red-600">{error}</p>
            </div>
          )}

          {/* 説明 */}
          <div className="mb-6 p-4 bg-blue-50 border border-blue-200 rounded-md">
            <p className="text-sm text-blue-700">
              パスワードリセット用のリンクをメールでお送りします。
              メール内のリンクをクリックして、新しいパスワードを設定してください。
            </p>
          </div>

          {/* フォーム */}
          <form className="space-y-6" onSubmit={handleSubmit}>
            {/* メールアドレス */}
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-gray-700">
                メールアドレス
              </label>
              <div className="mt-1 relative">
                <input
                  id="email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="appearance-none block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-primary focus:border-primary"
                  placeholder="example@email.com"
                />
                <Mail className="absolute right-3 top-2.5 h-5 w-5 text-gray-400" />
              </div>
            </div>

            {/* 送信ボタン */}
            <div>
              <button
                type="submit"
                disabled={isLoading}
                className="w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-primary hover:bg-primary-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
              >
                {isLoading ? (
                  <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
                ) : (
                  'リセットリンクを送信'
                )}
              </button>
            </div>
          </form>

          {/* リンク */}
          <div className="mt-6 text-center">
            <p className="text-sm text-gray-600">
              パスワードを思い出しましたか？
              {' '}
              <Link href="/auth" className="font-medium text-primary hover:text-primary-600">
                ログインページに戻る
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
