'use client';
import { useState, useEffect, createContext, useContext } from 'react'
import { supabase } from '../app/lib/supabaseClient'

// ユーザーの型定義
interface User {
  id: string
  email: string
  firstName?: string
  lastName?: string
  password?: string // 実アプリではハッシュ化
  createdAt?: string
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

// ユーザー管理のユーティリティ関数
const USERS_STORAGE_KEY = 'perfume_shop_users'
const CURRENT_USER_KEY = 'perfume_shop_current_user'

// ユーザー一覧を取得
const getUsers = (): User[] => {
  if (typeof window === 'undefined') return []
  const users = localStorage.getItem(USERS_STORAGE_KEY)
  return users ? JSON.parse(users) : []
}

// ユーザー一覧を保存
const saveUsers = (users: User[]) => {
  if (typeof window === 'undefined') return
  localStorage.setItem(USERS_STORAGE_KEY, JSON.stringify(users))
}

// 現在のユーザーを取得
const getCurrentUser = (): User | null => {
  if (typeof window === 'undefined') return null
  const user = localStorage.getItem(CURRENT_USER_KEY)
  return user ? JSON.parse(user) : null
}

// 現在のユーザーを保存
const saveCurrentUser = (user: User | null) => {
  if (typeof window === 'undefined') return
  if (user) {
    localStorage.setItem(CURRENT_USER_KEY, JSON.stringify(user))
  } else {
    localStorage.removeItem(CURRENT_USER_KEY)
  }
}

// 認証プロバイダーコンポーネント
export function AuthProvider({ children }: { children: React.ReactNode }) {
  // 認証状態の管理
  const [user, setUser] = useState<User | null>(() => {
    // 初期化時にローカルストレージから即座にユーザーを復元
    if (typeof window !== 'undefined') {
      return getCurrentUser()
    }
    return null
  })
  const [session, setSession] = useState<Session | null>(() => {
    // 初期化時にローカルストレージから即座にセッションを復元
    if (typeof window !== 'undefined') {
      const savedUser = getCurrentUser()
      return savedUser ? { user: savedUser } : null
    }
    return null
  })
  const [loading, setLoading] = useState(() => {
    // 初期化時にローカルストレージにユーザーがいる場合は即座にloadingをfalseに
    if (typeof window !== 'undefined') {
      const savedUser = getCurrentUser()
      return !savedUser // ユーザーがいない場合のみloading
    }
    return true
  })

  useEffect(() => {
    // Supabaseのセッションを確認して更新
    const init = async () => {
      // フォールバック: 3秒で強制的にローディング解除（ハング防止）
      const fallback = setTimeout(() => {
        setLoading(false)
      }, 3000)
      try {
        // Supabaseのセッションを確認
        const { data } = await supabase.auth.getSession()
        const supaSession = data.session
        if (supaSession?.user) {
          const supaUser = supaSession.user
          const mapped: User = {
            id: supaUser.id,
            email: supaUser.email ?? '',
            firstName: supaUser.user_metadata?.given_name,
            lastName: supaUser.user_metadata?.family_name,
          }
          setUser(mapped)
          setSession({ user: mapped })
          saveCurrentUser(mapped)
          console.log('Supabaseセッションを復元:', mapped)
        }
      } catch (error) {
        console.error('認証初期化エラー:', error)
      } finally {
        clearTimeout(fallback)
        setLoading(false)
      }
    }

    init()

    // セッション変更を購読
    const { data: sub } = supabase.auth.onAuthStateChange(async (_event, newSession) => {
      if (newSession?.user) {
        const u = newSession.user
        const mapped: User = {
          id: u.id,
          email: u.email ?? '',
          firstName: u.user_metadata?.given_name,
          lastName: u.user_metadata?.family_name,
        }
        setUser(mapped)
        setSession({ user: mapped })
        saveCurrentUser(mapped)
        console.log('Supabaseセッション更新:', mapped)
      } else {
        setUser(null)
        setSession(null)
        saveCurrentUser(null)
        console.log('Supabaseセッションなし')
        setLoading(false)
      }
    })

    return () => {
      sub.subscription.unsubscribe()
    }
  }, [])

  // メール・パスワードでのログイン
  const signIn = async (email: string, password: string) => {
    try {
      const users = getUsers()
      const user = users.find(u => u.email === email && u.password === password)
      
      if (!user) {
        return { 
          error: { 
            message: 'メールアドレスまたはパスワードが正しくありません' 
          } 
        }
      }

      // ログイン成功
      setUser(user)
      setSession({ user })
      saveCurrentUser(user)
      
      console.log('ログイン成功:', user)
      return { error: null }
    } catch (error) {
      console.error('ログインエラー:', error)
      return { 
        error: { 
          message: 'ログイン中にエラーが発生しました' 
        } 
      }
    }
  }

  // ユーザー登録
  const signUp = async (email: string, password: string, userData: { firstName: string; lastName: string }) => {
    try {
      const users = getUsers()
      
      // 既存ユーザーのチェック
      if (users.find(u => u.email === email)) {
        return { 
          error: { 
            message: 'このメールアドレスは既に使用されています' 
          } 
        }
      }

      // パスワードの長さチェック
      if (password.length < 8) {
        return { 
          error: { 
            message: 'パスワードは8文字以上で入力してください' 
          } 
        }
      }

      // 新しいユーザーを作成
      const newUser: User = {
        id: `user_${Date.now()}`,
        email,
        password,
        firstName: userData.firstName,
        lastName: userData.lastName,
        createdAt: new Date().toISOString()
      }

      // ユーザー一覧に追加
      const updatedUsers = [...users, newUser]
      saveUsers(updatedUsers)
      
      console.log('ユーザー登録成功:', newUser)
      return { error: null }
    } catch (error) {
      console.error('ユーザー登録エラー:', error)
      return { 
        error: { 
          message: 'ユーザー登録中にエラーが発生しました' 
        } 
      }
    }
  }

  // ログアウト
  const signOut = async () => {
    try {
      await supabase.auth.signOut()
      setUser(null)
      setSession(null)
      saveCurrentUser(null)
      console.log('ログアウト成功')
    } catch (error) {
      console.error('ログアウトエラー:', error)
    }
  }

  // Googleログイン（Supabase OAuth）
  const signInWithGoogle = async () => {
    try {
      const { error } = await supabase.auth.signInWithOAuth({
        provider: 'google',
        options: {
          redirectTo: `${window.location.origin}/auth/callback`,
        },
      })
      if (error) {
        return { error: { message: error.message } }
      }
      return { error: null }
    } catch (e: any) {
      return { error: { message: e?.message ?? 'Googleログインでエラーが発生しました' } }
    }
  }

  // ユーザー情報の更新
  const updateUser = (userData: Partial<User>) => {
    if (user) {
      const updatedUser = { ...user, ...userData }
      setUser(updatedUser)
      setSession({ user: updatedUser })
      saveCurrentUser(updatedUser)
      
      // ユーザー一覧も更新
      const users = getUsers()
      const updatedUsers = users.map(u => 
        u.id === updatedUser.id ? updatedUser : u
      )
      saveUsers(updatedUsers)
      
      console.log('ユーザー情報更新:', updatedUser)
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
