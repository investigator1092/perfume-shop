'use client'
import { useState, useEffect } from 'react'
import Link from 'next/link'
import { ArrowLeft, UserPlus, Users, Trash2 } from 'lucide-react'

// 動的レンダリングを強制
export const dynamic = 'force-dynamic'

export default function SetupUsersPage() {
  const [message, setMessage] = useState('')
  const [users, setUsers] = useState<any[]>([])

  // サンプルユーザーを作成
  const createSampleUsers = () => {
    const sampleUsers = [
      {
        id: 'user_001',
        email: 'test@example.com',
        password: 'password123',
        firstName: 'テスト',
        lastName: 'ユーザー',
        createdAt: new Date().toISOString()
      },
      {
        id: 'user_002',
        email: 'admin@example.com',
        password: 'admin123',
        firstName: '管理者',
        lastName: '太郎',
        createdAt: new Date().toISOString()
      },
      {
        id: 'user_003',
        email: 'user@example.com',
        password: 'user123',
        firstName: '一般',
        lastName: '花子',
        createdAt: new Date().toISOString()
      }
    ]

    if (typeof window !== 'undefined') {
      localStorage.setItem('perfume_shop_users', JSON.stringify(sampleUsers))
    }
    setMessage('サンプルユーザーが作成されました！')
    loadUsers()
  }

  // ユーザー一覧を読み込み
  const loadUsers = () => {
    if (typeof window !== 'undefined') {
      const storedUsers = localStorage.getItem('perfume_shop_users')
      if (storedUsers) {
        setUsers(JSON.parse(storedUsers))
      }
    }
  }

  // 全ユーザーを削除
  const clearAllUsers = () => {
    if (confirm('すべてのユーザーを削除しますか？')) {
      if (typeof window !== 'undefined') {
        localStorage.removeItem('perfume_shop_users')
        localStorage.removeItem('perfume_shop_current_user')
      }
      setUsers([])
      setMessage('すべてのユーザーが削除されました')
    }
  }

  // ページ読み込み時にユーザー一覧を表示
  useEffect(() => {
    loadUsers()
  }, [])

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* ヘッダー */}
        <div className="mb-8">
          <Link 
            href="/"
            className="inline-flex items-center text-primary hover:text-primary-600 transition-colors mb-4"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            ホームに戻る
          </Link>
          
          <h1 className="text-3xl font-bold text-gray-900">開発用：ユーザー管理</h1>
          <p className="text-gray-600 mt-2">テスト用ユーザーの作成・管理</p>
        </div>

        {/* メッセージ */}
        {message && (
          <div className="mb-6 p-4 bg-green-50 border border-green-200 rounded-lg">
            <p className="text-green-600">{message}</p>
          </div>
        )}

        {/* アクションボタン */}
        <div className="bg-white rounded-lg shadow-sm p-6 mb-8">
          <h2 className="text-xl font-semibold text-gray-900 mb-4">ユーザー管理</h2>
          
          <div className="flex space-x-4">
            <button
              onClick={createSampleUsers}
              className="inline-flex items-center px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors"
            >
              <UserPlus className="w-4 h-4 mr-2" />
              サンプルユーザーを作成
            </button>
            
            <button
              onClick={loadUsers}
              className="inline-flex items-center px-4 py-2 bg-gray-600 text-white rounded-md hover:bg-gray-700 transition-colors"
            >
              <Users className="w-4 h-4 mr-2" />
              ユーザー一覧を更新
            </button>
            
            <button
              onClick={clearAllUsers}
              className="inline-flex items-center px-4 py-2 bg-red-600 text-white rounded-md hover:bg-red-700 transition-colors"
            >
              <Trash2 className="w-4 h-4 mr-2" />
              全ユーザーを削除
            </button>
          </div>
        </div>

        {/* ユーザー一覧 */}
        <div className="bg-white rounded-lg shadow-sm p-6">
          <h2 className="text-xl font-semibold text-gray-900 mb-4">登録済みユーザー</h2>
          
          {users.length === 0 ? (
            <p className="text-gray-500">ユーザーが登録されていません</p>
          ) : (
            <div className="space-y-4">
              {users.map((user) => (
                <div key={user.id} className="border border-gray-200 rounded-lg p-4">
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div>
                      <p className="text-sm font-medium text-gray-700">名前</p>
                      <p className="text-gray-900">{user.lastName} {user.firstName}</p>
                    </div>
                    <div>
                      <p className="text-sm font-medium text-gray-700">メールアドレス</p>
                      <p className="text-gray-900">{user.email}</p>
                    </div>
                    <div>
                      <p className="text-sm font-medium text-gray-700">パスワード</p>
                      <p className="text-gray-900 font-mono text-sm">{user.password}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* テスト用ログイン情報 */}
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-6 mt-8">
          <h3 className="text-lg font-semibold text-blue-900 mb-4">テスト用ログイン情報</h3>
          
          <div className="space-y-3">
            <div className="bg-white p-3 rounded border">
              <p className="font-medium">テストユーザー</p>
              <p className="text-sm text-gray-600">メール: test@example.com / パスワード: password123</p>
            </div>
            
            <div className="bg-white p-3 rounded border">
              <p className="font-medium">管理者</p>
              <p className="text-sm text-gray-600">メール: admin@example.com / パスワード: admin123</p>
            </div>
            
            <div className="bg-white p-3 rounded border">
              <p className="font-medium">一般ユーザー</p>
              <p className="text-sm text-gray-600">メール: user@example.com / パスワード: user123</p>
            </div>
          </div>
          
          <div className="mt-4">
            <Link
              href="/auth"
              className="inline-flex items-center px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors"
            >
              ログインページでテスト
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}



