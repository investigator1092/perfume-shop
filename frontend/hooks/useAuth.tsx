'use client';
import { useState, useEffect, createContext, useContext } from 'react'

// ユーザーの型定義
interface User {
  id: string
  email: string
  firstName: string
  lastName: string
  password: string // 実際のアプリではハッシュ化すべき
  createdAt: string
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
  const [user, setUser] = useState<User | null>(null)
  const [session, setSession] = useState<Session | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // 初期化時に保存されたユーザー情報を復元
    const savedUser = getCurrentUser()
    if (savedUser) {
      setUser(savedUser)
      setSession({ user: savedUser })
      console.log('保存されたユーザー情報を復元:', savedUser)
    }
    setLoading(false)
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
      setUser(null)
      setSession(null)
      saveCurrentUser(null)
      console.log('ログアウト成功')
    } catch (error) {
      console.error('ログアウトエラー:', error)
    }
  }

  // Googleログイン（現在は未実装）
  const signInWithGoogle = async () => {
    return { 
      error: { 
        message: 'Googleログインは現在利用できません' 
      } 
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
