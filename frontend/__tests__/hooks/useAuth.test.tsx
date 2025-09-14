import { renderHook, act, waitFor } from '@testing-library/react'
import { useAuth, AuthProvider } from '@/hooks/useAuth'

// Mock localStorage
const mockLocalStorage = {
  getItem: jest.fn(),
  setItem: jest.fn(),
  removeItem: jest.fn(),
  clear: jest.fn(),
}

Object.defineProperty(window, 'localStorage', {
  value: mockLocalStorage,
})

// Mock Supabase (define inside factory to avoid hoist issues)
jest.mock('../app/lib/supabaseClient', () => {
  const supabase = {
    auth: {
      getSession: jest.fn(),
      signOut: jest.fn(),
      signInWithOAuth: jest.fn(),
      onAuthStateChange: jest.fn(() => ({
        data: {
          subscription: {
            unsubscribe: jest.fn(),
          },
        },
      })),
    },
  }
  return { supabase }
})
import { supabase } from '@/lib/supabaseClient'

// Mock console.log
const mockConsoleLog = jest.spyOn(console, 'log').mockImplementation(() => {})
const mockConsoleError = jest.spyOn(console, 'error').mockImplementation(() => {})

const wrapper = ({ children }: { children: React.ReactNode }) => (
  <AuthProvider>{children}</AuthProvider>
)

describe('useAuth', () => {
  beforeEach(() => {
    jest.clearAllMocks()
    mockLocalStorage.getItem.mockReturnValue(null)
    ;(supabase.auth.getSession as jest.Mock).mockResolvedValue({ data: { session: null } })
  })

  afterAll(() => {
    mockConsoleLog.mockRestore()
    mockConsoleError.mockRestore()
  })

  it('should initialize with no user', async () => {
    const { result } = renderHook(() => useAuth(), { wrapper })
    
    await waitFor(() => {
      expect(result.current.user).toBeNull()
      expect(result.current.session).toBeNull()
      expect(result.current.loading).toBe(false)
    })
  })

  it('should throw error when used outside AuthProvider', () => {
    expect(() => {
      renderHook(() => useAuth())
    }).toThrow('useAuth must be used within an AuthProvider')
  })

  describe('signIn', () => {
    it('should sign in with valid credentials', async () => {
      const mockUser = {
        id: '1',
        email: 'test@example.com',
        password: 'password123',
        firstName: 'Test',
        lastName: 'User',
      }
      
      mockLocalStorage.getItem.mockImplementation((key) => {
        if (key === 'perfume_shop_users') {
          return JSON.stringify([mockUser])
        }
        return null
      })

      const { result } = renderHook(() => useAuth(), { wrapper })
      
      await waitFor(() => {
        expect(result.current.loading).toBe(false)
      })

      await act(async () => {
        const response = await result.current.signIn('test@example.com', 'password123')
        expect(response.error).toBeNull()
      })

      expect(result.current.user).toEqual(mockUser)
      expect(result.current.session).toEqual({ user: mockUser })
      expect(mockLocalStorage.setItem).toHaveBeenCalledWith(
        'perfume_shop_current_user',
        JSON.stringify(mockUser)
      )
    })

    it('should return error for invalid credentials', async () => {
      const { result } = renderHook(() => useAuth(), { wrapper })
      
      await waitFor(() => {
        expect(result.current.loading).toBe(false)
      })

      await act(async () => {
        const response = await result.current.signIn('test@example.com', 'wrongpassword')
        expect(response.error).not.toBeNull()
        expect(response.error?.message).toBe('メールアドレスまたはパスワードが正しくありません')
      })

      expect(result.current.user).toBeNull()
    })

    it('should return error for non-existent user', async () => {
      const { result } = renderHook(() => useAuth(), { wrapper })
      
      await waitFor(() => {
        expect(result.current.loading).toBe(false)
      })

      await act(async () => {
        const response = await result.current.signIn('nonexistent@example.com', 'password123')
        expect(response.error).not.toBeNull()
        expect(response.error?.message).toBe('メールアドレスまたはパスワードが正しくありません')
      })
    })
  })

  describe('signUp', () => {
    it('should sign up with valid data', async () => {
      const { result } = renderHook(() => useAuth(), { wrapper })
      
      await waitFor(() => {
        expect(result.current.loading).toBe(false)
      })

      await act(async () => {
        const response = await result.current.signUp(
          'newuser@example.com',
          'password123',
          { firstName: 'New', lastName: 'User' }
        )
        expect(response.error).toBeNull()
      })

      expect(mockLocalStorage.setItem).toHaveBeenCalledWith(
        'perfume_shop_users',
        expect.stringContaining('newuser@example.com')
      )
    })

    it('should return error for existing email', async () => {
      const existingUser = {
        id: '1',
        email: 'existing@example.com',
        password: 'password123',
      }
      
      mockLocalStorage.getItem.mockImplementation((key) => {
        if (key === 'perfume_shop_users') {
          return JSON.stringify([existingUser])
        }
        return null
      })

      const { result } = renderHook(() => useAuth(), { wrapper })
      
      await waitFor(() => {
        expect(result.current.loading).toBe(false)
      })

      await act(async () => {
        const response = await result.current.signUp(
          'existing@example.com',
          'password123',
          { firstName: 'New', lastName: 'User' }
        )
        expect(response.error).not.toBeNull()
        expect(response.error?.message).toBe('このメールアドレスは既に使用されています')
      })
    })

    it('should return error for short password', async () => {
      const { result } = renderHook(() => useAuth(), { wrapper })
      
      await waitFor(() => {
        expect(result.current.loading).toBe(false)
      })

      await act(async () => {
        const response = await result.current.signUp(
          'newuser@example.com',
          'short',
          { firstName: 'New', lastName: 'User' }
        )
        expect(response.error).not.toBeNull()
        expect(response.error?.message).toBe('パスワードは8文字以上で入力してください')
      })
    })
  })

  describe('signOut', () => {
    it('should sign out successfully', async () => {
      const { result } = renderHook(() => useAuth(), { wrapper })
      
      await waitFor(() => {
        expect(result.current.loading).toBe(false)
      })

      await act(async () => {
        await result.current.signOut()
      })

      expect(supabase.auth.signOut).toHaveBeenCalled()
      expect(mockLocalStorage.removeItem).toHaveBeenCalledWith('perfume_shop_current_user')
    })
  })

  describe('signInWithGoogle', () => {
    it('should initiate Google sign in', async () => {
      ;(supabase.auth.signInWithOAuth as jest.Mock).mockResolvedValue({ error: null })
      
      const { result } = renderHook(() => useAuth(), { wrapper })
      
      await waitFor(() => {
        expect(result.current.loading).toBe(false)
      })

      await act(async () => {
        const response = await result.current.signInWithGoogle()
        expect(response.error).toBeNull()
      })

      expect(supabase.auth.signInWithOAuth).toHaveBeenCalledWith({
        provider: 'google',
        options: {
          redirectTo: `${window.location.origin}/auth/callback`,
        },
      })
    })

    it('should handle Google sign in error', async () => {
      ;(supabase.auth.signInWithOAuth as jest.Mock).mockResolvedValue({ 
        error: { message: 'OAuth error' } 
      })
      
      const { result } = renderHook(() => useAuth(), { wrapper })
      
      await waitFor(() => {
        expect(result.current.loading).toBe(false)
      })

      await act(async () => {
        const response = await result.current.signInWithGoogle()
        expect(response.error).not.toBeNull()
        expect(response.error?.message).toBe('OAuth error')
      })
    })
  })

  describe('updateUser', () => {
    it('should update user information', async () => {
      const mockUser = {
        id: '1',
        email: 'test@example.com',
        firstName: 'Test',
        lastName: 'User',
      }
      
      mockLocalStorage.getItem.mockImplementation((key) => {
        if (key === 'perfume_shop_users') {
          return JSON.stringify([mockUser])
        }
        if (key === 'perfume_shop_current_user') {
          return JSON.stringify(mockUser)
        }
        return null
      })

      const { result } = renderHook(() => useAuth(), { wrapper })
      
      await waitFor(() => {
        expect(result.current.loading).toBe(false)
      })

      // First sign in to set user
      await act(async () => {
        await result.current.signIn('test@example.com', 'password123')
      })

      // Then update user
      act(() => {
        result.current.updateUser({ firstName: 'Updated', lastName: 'Name' })
      })

      expect(result.current.user?.firstName).toBe('Updated')
      expect(result.current.user?.lastName).toBe('Name')
      expect(mockLocalStorage.setItem).toHaveBeenCalledWith(
        'perfume_shop_current_user',
        expect.stringContaining('Updated')
      )
    })
  })

  describe('Supabase session restoration', () => {
    it('should restore Supabase session', async () => {
      const mockSupabaseUser = {
        id: 'supabase-user-1',
        email: 'supabase@example.com',
        user_metadata: {
          given_name: 'Supabase',
          family_name: 'User',
        },
      }

      ;(supabase.auth.getSession as jest.Mock).mockResolvedValue({
        data: { session: { user: mockSupabaseUser } }
      })

      const { result } = renderHook(() => useAuth(), { wrapper })
      
      await waitFor(() => {
        expect(result.current.loading).toBe(false)
      })

      expect(result.current.user).toEqual({
        id: 'supabase-user-1',
        email: 'supabase@example.com',
        firstName: 'Supabase',
        lastName: 'User',
      })
    })

    it('should fallback to local storage when no Supabase session', async () => {
      const mockLocalUser = {
        id: 'local-user-1',
        email: 'local@example.com',
        firstName: 'Local',
        lastName: 'User',
      }

      ;(supabase.auth.getSession as jest.Mock).mockResolvedValue({
        data: { session: null }
      })

      mockLocalStorage.getItem.mockImplementation((key) => {
        if (key === 'perfume_shop_current_user') {
          return JSON.stringify(mockLocalUser)
        }
        return null
      })

      const { result } = renderHook(() => useAuth(), { wrapper })
      
      await waitFor(() => {
        expect(result.current.loading).toBe(false)
      })

      expect(result.current.user).toEqual(mockLocalUser)
    })
  })
})
