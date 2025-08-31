'use client';
import { useState, useEffect, createContext, useContext } from 'react'
// import { supabase } from '@/lib/supabaseClient' // 一時的にコメントアウト
// import { User, Session, AuthError } from '@supabase/supabase-js' // 一時的にコメントアウト

// 一時的なダミー型定義
interface User {
  id: string
  email: string
  firstName?: string
  lastName?: string
}

interface Session {
  user: User
}

interface AuthError {
  message: string
}

// 認証コンテキストの型定義
interface AuthContextType {
  user: User | null
  session: Session | null
  loading: boolean
  signIn: (email: string, password: string) => Promise<{ error: AuthError | null }>
  signUp: (email: string, password: string, userData: { firstName: string; lastName: string }) => Promise<{ error: AuthError | null }>
  signOut: () => Promise<void>
  signInWithGoogle: () => Promise<{ error: AuthError | null }>
  updateUser: (userData: Partial<User>) => void
}

// 認証コンテキストの作成
const AuthContext = createContext<AuthContextType | undefined>(undefined)

// 認証プロバイダーコンポーネント
export function AuthProvider({ children }: { children: React.ReactNode }) {
  // 認証状態の管理
  const [user, setUser] = useState<User | null>(null)
  const [session, setSession] = useState<Session | null>(null)
  const [loading, setLoading] = useState(false) // 一時的にfalseに設定

  useEffect(() => {
    // 一時的にSupabase初期化をスキップ
    console.log('AuthProvider: Supabase初期化をスキップしています（開発用）')
    
    // ダミーユーザーを設定（開発用）
    const dummyUser: User = {
      id: 'dev-user-001',
      email: 'dev@example.com',
      firstName: '開発',
      lastName: 'ユーザー'
    }
    
    setUser(dummyUser)
    setSession({ user: dummyUser })
    setLoading(false)
  }, [])

  // メール・パスワードでのログイン（ダミー実装）
  const signIn = async (email: string, password: string) => {
    console.log('開発用: ダミーログイン', { email, password })
    return { error: null }
  }

  // ユーザー登録（ダミー実装）
  const signUp = async (email: string, password: string, userData: { firstName: string; lastName: string }) => {
    console.log('開発用: ダミー登録', { email, userData })
    return { error: null }
  }

  // ログアウト（ダミー実装）
  const signOut = async () => {
    console.log('開発用: ダミーログアウト')
    setUser(null)
    setSession(null)
  }

  // Googleログイン（ダミー実装）
  const signInWithGoogle = async () => {
    console.log('開発用: ダミーGoogleログイン')
    return { error: null }
  }

  // ユーザー情報の更新
  const updateUser = (userData: Partial<User>) => {
    if (user) {
      setUser({ ...user, ...userData })
    }
  }

  // コンテキストの値
  const value = {
    user,
    session,
    loading,
    signIn,
    signUp,
    signOut,
    signInWithGoogle,
    updateUser,
  }

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

// 認証フック
export function useAuth() {
  const context = useContext(AuthContext)
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider')
  }
  return context
}
