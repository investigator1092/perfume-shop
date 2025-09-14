import { render, screen, fireEvent, waitFor } from '@testing-library/react'
import LoginPage from '@/app/login/page'
import { AuthProvider } from '@/hooks/useAuth'

// Mock useRouter
const mockPush = jest.fn()
jest.mock('next/navigation', () => ({
  useRouter: () => ({
    push: mockPush,
  }),
}))

// Mock useAuth.signIn 部分的モック
let mockSignIn = jest.fn()
jest.mock('@/hooks/useAuth', () => {
  const actual = jest.requireActual('@/hooks/useAuth')
  return {
    ...actual,
    useAuth: () => ({
      signIn: mockSignIn,
    }),
  }
})

const MockProviders = ({ children }: { children: React.ReactNode }) => (
  <AuthProvider>{children}</AuthProvider>
)

describe('LoginPage', () => {
  beforeEach(() => {
    jest.clearAllMocks()
    mockPush.mockClear()
    mockSignIn = jest.fn().mockResolvedValue(undefined)
  })

  it('should render login page title', () => {
    render(
      <MockProviders>
        <LoginPage />
      </MockProviders>
    )
    
    expect(screen.getByText('アカウントにログイン')).toBeInTheDocument()
  })

  it('should render signup link', () => {
    render(
      <MockProviders>
        <LoginPage />
      </MockProviders>
    )
    
    expect(screen.getByText('新規登録はこちら')).toBeInTheDocument()
  })

  it('should render email input field', () => {
    render(
      <MockProviders>
        <LoginPage />
      </MockProviders>
    )
    
    const emailInput = screen.getByLabelText('メールアドレス')
    expect(emailInput).toBeInTheDocument()
    expect(emailInput).toHaveAttribute('type', 'email')
    expect(emailInput).toHaveAttribute('required')
    expect(emailInput).toHaveAttribute('placeholder', 'example@email.com')
  })

  it('should render password input field', () => {
    render(
      <MockProviders>
        <LoginPage />
      </MockProviders>
    )
    
    const passwordInput = screen.getByLabelText('パスワード')
    expect(passwordInput).toBeInTheDocument()
    expect(passwordInput).toHaveAttribute('type', 'password')
    expect(passwordInput).toHaveAttribute('required')
    expect(passwordInput).toHaveAttribute('placeholder', 'パスワードを入力')
  })

  it('should render remember me checkbox', () => {
    render(
      <MockProviders>
        <LoginPage />
      </MockProviders>
    )
    
    const rememberCheckbox = screen.getByLabelText('ログイン状態を保持')
    expect(rememberCheckbox).toBeInTheDocument()
    expect(rememberCheckbox).toHaveAttribute('type', 'checkbox')
  })

  it('should render forgot password link', () => {
    render(
      <MockProviders>
        <LoginPage />
      </MockProviders>
    )
    
    expect(screen.getByText('パスワードを忘れた場合')).toBeInTheDocument()
  })

  it('should render login button', () => {
    render(
      <MockProviders>
        <LoginPage />
      </MockProviders>
    )
    
    const loginButton = screen.getByRole('button', { name: 'ログイン' })
    expect(loginButton).toBeInTheDocument()
    expect(loginButton).toHaveAttribute('type', 'submit')
  })

  it('should render Google login button', () => {
    render(
      <MockProviders>
        <LoginPage />
      </MockProviders>
    )
    
    expect(screen.getByText('Googleでログイン')).toBeInTheDocument()
  })

  it('should update email input value when typing', () => {
    render(
      <MockProviders>
        <LoginPage />
      </MockProviders>
    )
    
    const emailInput = screen.getByLabelText('メールアドレス')
    fireEvent.change(emailInput, { target: { value: 'test@example.com' } })
    
    expect(emailInput).toHaveValue('test@example.com')
  })

  it('should update password input value when typing', () => {
    render(
      <MockProviders>
        <LoginPage />
      </MockProviders>
    )
    
    const passwordInput = screen.getByLabelText('パスワード')
    fireEvent.change(passwordInput, { target: { value: 'password123' } })
    
    expect(passwordInput).toHaveValue('password123')
  })

  it('should toggle password visibility when eye button clicked', () => {
    render(
      <MockProviders>
        <LoginPage />
      </MockProviders>
    )
    
    const passwordInput = screen.getByLabelText('パスワード')
    const eyeButton = screen.getByRole('button', { name: '' }) // Eye button has no accessible name
    
    expect(passwordInput).toHaveAttribute('type', 'password')
    
    fireEvent.click(eyeButton)
    expect(passwordInput).toHaveAttribute('type', 'text')
    
    fireEvent.click(eyeButton)
    expect(passwordInput).toHaveAttribute('type', 'password')
  })

  it('should show loading state during login', async () => {
    render(
      <MockProviders>
        <LoginPage />
      </MockProviders>
    )
    
    const emailInput = screen.getByLabelText('メールアドレス')
    const passwordInput = screen.getByLabelText('パスワード')
    const loginButton = screen.getByRole('button', { name: 'ログイン' })
    
    fireEvent.change(emailInput, { target: { value: 'test@example.com' } })
    fireEvent.change(passwordInput, { target: { value: 'password123' } })
    fireEvent.click(loginButton)
    
    expect(screen.getByText('ログイン中...')).toBeInTheDocument()
    expect(loginButton).toBeDisabled()
  })

  it('should navigate to signup page when signup link clicked', () => {
    render(
      <MockProviders>
        <LoginPage />
      </MockProviders>
    )
    
    const signupLink = screen.getByText('新規登録はこちら')
    expect(signupLink).toHaveAttribute('href', '/signup')
  })

  it('should navigate to forgot password page when forgot password link clicked', () => {
    render(
      <MockProviders>
        <LoginPage />
      </MockProviders>
    )
    
    const forgotPasswordLink = screen.getByText('パスワードを忘れた場合')
    expect(forgotPasswordLink).toHaveAttribute('href', '/forgot-password')
  })

  it('should show error message on login failure', async () => {
    render(
      <MockProviders>
        <LoginPage />
      </MockProviders>
    )
    
    const emailInput = screen.getByLabelText('メールアドレス')
    const passwordInput = screen.getByLabelText('パスワード')
    const loginButton = screen.getByRole('button', { name: 'ログイン' })
    
    mockSignIn.mockRejectedValueOnce(new Error('Invalid credentials'))

    fireEvent.change(emailInput, { target: { value: 'invalid@example.com' } })
    fireEvent.change(passwordInput, { target: { value: 'wrongpassword' } })
    fireEvent.click(loginButton)
    
    await waitFor(() => {
      expect(screen.getByText('ログインに失敗しました。メールアドレスとパスワードを確認してください。')).toBeInTheDocument()
    })
  })

  it('should have correct CSS classes for main container', () => {
    const { container } = render(
      <MockProviders>
        <LoginPage />
      </MockProviders>
    )
    
    const mainDiv = container.querySelector('div')
    expect(mainDiv).toHaveClass('min-h-screen', 'bg-gray-50', 'flex', 'flex-col', 'justify-center', 'py-12', 'sm:px-6', 'lg:px-8')
  })

  it('should have correct CSS classes for form container', () => {
    const { container } = render(
      <MockProviders>
        <LoginPage />
      </MockProviders>
    )
    
    const formContainer = container.querySelector('.bg-white')
    expect(formContainer).toHaveClass('bg-white', 'py-8', 'px-4', 'shadow', 'sm:rounded-lg', 'sm:px-10')
  })

  it('should render mail icon in email input', () => {
    const { container } = render(
      <MockProviders>
        <LoginPage />
      </MockProviders>
    )
    
    const mailIcon = container.querySelector('svg.lucide-mail')
    expect(mailIcon).toBeInTheDocument()
  })

  it('should render lock icon in password input', () => {
    const { container } = render(
      <MockProviders>
        <LoginPage />
      </MockProviders>
    )
    
    const lockIcon = container.querySelector('svg.lucide-lock')
    expect(lockIcon).toBeInTheDocument()
  })

  it('should render eye icon for password visibility toggle', () => {
    const { container } = render(
      <MockProviders>
        <LoginPage />
      </MockProviders>
    )
    
    const eyeIcon = container.querySelector('svg.lucide-eye')
    expect(eyeIcon).toBeInTheDocument()
  })

  it('should render Google icon in Google login button', () => {
    const { container } = render(
      <MockProviders>
        <LoginPage />
      </MockProviders>
    )
    
    const googleIcon = container.querySelector('svg')
    expect(googleIcon).toBeInTheDocument()
  })

  it('should prevent form submission with empty fields', () => {
    render(
      <MockProviders>
        <LoginPage />
      </MockProviders>
    )
    
    const loginButton = screen.getByRole('button', { name: 'ログイン' })
    fireEvent.click(loginButton)
    
    // Form should not submit because fields are required
    expect(screen.queryByText('ログイン中...')).not.toBeInTheDocument()
  })
})
