import { render, screen, fireEvent, waitFor } from '@testing-library/react'
import AuthPage from '@/app/auth/page'
import { AuthProvider } from '@/hooks/useAuth'

// Mock useRouter
const mockPush = jest.fn()
jest.mock('next/navigation', () => ({
  useRouter: () => ({
    push: mockPush,
  }),
}))

const MockProviders = ({ children }: { children: React.ReactNode }) => (
  <AuthProvider>{children}</AuthProvider>
)

describe('AuthPage', () => {
  beforeEach(() => {
    jest.clearAllMocks()
    mockPush.mockClear()
  })

  it('should render login form by default', () => {
    render(
      <MockProviders>
        <AuthPage />
      </MockProviders>
    )
    expect(screen.getByRole('heading', { name: 'ログイン' })).toBeInTheDocument()
    expect(screen.getByText('アカウントにログインしてください')).toBeInTheDocument()
  })

  it('should render signup form when toggled', () => {
    render(
      <MockProviders>
        <AuthPage />
      </MockProviders>
    )

    const toggleButton = screen.getByRole('button', { name: 'アカウントを作成' })
    fireEvent.click(toggleButton)

    expect(screen.getByRole('heading', { name: 'アカウント作成' })).toBeInTheDocument()
    expect(screen.getByText('新しいアカウントを作成してください')).toBeInTheDocument()
  })

  it('should render home link', () => {
    render(
      <MockProviders>
        <AuthPage />
      </MockProviders>
    )

    expect(screen.getByRole('link', { name: 'ホームに戻る' })).toBeInTheDocument()
  })

  it('should navigate to home when home link clicked', () => {
    render(
      <MockProviders>
        <AuthPage />
      </MockProviders>
    )

    const homeLink = screen.getByRole('link', { name: 'ホームに戻る' })
    expect(homeLink).toHaveAttribute('href', '/')
  })

  it('should render email input field', () => {
    render(
      <MockProviders>
        <AuthPage />
      </MockProviders>
    )

    const emailInput = screen.getByLabelText('メールアドレス')
    expect(emailInput).toBeInTheDocument()
    expect(emailInput).toHaveAttribute('type', 'email')
    expect(emailInput).toHaveAttribute('required')
  })

  it('should render password input field', () => {
    render(
      <MockProviders>
        <AuthPage />
      </MockProviders>
    )

    const passwordInput = screen.getByLabelText('パスワード')
    expect(passwordInput).toBeInTheDocument()
    expect(passwordInput).toHaveAttribute('type', 'password')
    expect(passwordInput).toHaveAttribute('required')
  })

  it('should render name fields in signup mode', () => {
    render(
      <MockProviders>
        <AuthPage />
      </MockProviders>
    )

    const toggleButton = screen.getByRole('button', { name: 'アカウントを作成' })
    fireEvent.click(toggleButton)

    expect(screen.getByLabelText('姓')).toBeInTheDocument()
    expect(screen.getByLabelText('名')).toBeInTheDocument()
  })

  it('should render remember me checkbox in login mode', () => {
    render(
      <MockProviders>
        <AuthPage />
      </MockProviders>
    )

    expect(screen.getByLabelText('ログイン状態を保持')).toBeInTheDocument()
  })

  it('should render forgot password link in login mode', () => {
    render(
      <MockProviders>
        <AuthPage />
      </MockProviders>
    )

    expect(screen.getByRole('link', { name: 'パスワードを忘れた方' })).toBeInTheDocument()
  })

  it('should navigate to reset password page when forgot password link clicked', () => {
    render(
      <MockProviders>
        <AuthPage />
      </MockProviders>
    )

    const forgotPasswordLink = screen.getByRole('link', { name: 'パスワードを忘れた方' })
    expect(forgotPasswordLink).toHaveAttribute('href', '/auth/reset-password')
  })

  it('should render login button in login mode', () => {
    render(
      <MockProviders>
        <AuthPage />
      </MockProviders>
    )

    const loginButton = screen.getByRole('button', { name: 'ログイン' })
    expect(loginButton).toBeInTheDocument()
    expect(loginButton).toHaveAttribute('type', 'submit')
  })

  it('should render signup button in signup mode', () => {
    render(
      <MockProviders>
        <AuthPage />
      </MockProviders>
    )

    const toggleButton = screen.getByRole('button', { name: 'アカウントを作成' })
    fireEvent.click(toggleButton)

    const signupButton = screen.getByRole('button', { name: 'アカウント作成' })
    expect(signupButton).toBeInTheDocument()
    expect(signupButton).toHaveAttribute('type', 'submit')
  })

  it('should render Google login button', () => {
    render(
      <MockProviders>
        <AuthPage />
      </MockProviders>
    )

    expect(screen.getByText('Googleでログイン')).toBeInTheDocument()
  })

  it('should render Google signup button in signup mode', () => {
    render(
      <MockProviders>
        <AuthPage />
      </MockProviders>
    )

    const toggleButton = screen.getByRole('button', { name: 'アカウントを作成' })
    fireEvent.click(toggleButton)

    expect(screen.getByText('Googleでサインアップ')).toBeInTheDocument()
  })

  it('should update form data when typing', () => {
    render(
      <MockProviders>
        <AuthPage />
      </MockProviders>
    )

    const emailInput = screen.getByLabelText('メールアドレス')
    const passwordInput = screen.getByLabelText('パスワード')

    fireEvent.change(emailInput, { target: { value: 'test@example.com' } })
    fireEvent.change(passwordInput, { target: { value: 'password123' } })

    expect(emailInput).toHaveValue('test@example.com')
    expect(passwordInput).toHaveValue('password123')
  })

  it('should update name fields in signup mode', () => {
    render(
      <MockProviders>
        <AuthPage />
      </MockProviders>
    )

    const toggleButton = screen.getByRole('button', { name: 'アカウントを作成' })
    fireEvent.click(toggleButton)

    const firstNameInput = screen.getByLabelText('姓')
    const lastNameInput = screen.getByLabelText('名')

    fireEvent.change(firstNameInput, { target: { value: '山田' } })
    fireEvent.change(lastNameInput, { target: { value: '太郎' } })

    expect(firstNameInput).toHaveValue('山田')
    expect(lastNameInput).toHaveValue('太郎')
  })

  it('should toggle password visibility', () => {
    render(
      <MockProviders>
        <AuthPage />
      </MockProviders>
    )

    const passwordInput = screen.getByLabelText('パスワード')
    const eyeButton = screen.getByRole('button', { name: 'パスワード表示切り替え' })

    expect(passwordInput).toHaveAttribute('type', 'password')

    fireEvent.click(eyeButton)
    expect(passwordInput).toHaveAttribute('type', 'text')

    fireEvent.click(eyeButton)
    expect(passwordInput).toHaveAttribute('type', 'password')
  })

  it('should show loading state during login', async () => {
    render(
      <MockProviders>
        <AuthPage />
      </MockProviders>
    )

    const emailInput = screen.getByLabelText('メールアドレス')
    const passwordInput = screen.getByLabelText('パスワード')
    const loginButton = screen.getByRole('button', { name: 'ログイン' })

    fireEvent.change(emailInput, { target: { value: 'test@example.com' } })
    fireEvent.change(passwordInput, { target: { value: 'password123' } })
    fireEvent.click(loginButton)

    expect(loginButton).toBeDisabled()
  })

  it('should show loading state during signup', async () => {
    render(
      <MockProviders>
        <AuthPage />
      </MockProviders>
    )

    const toggleButton = screen.getByRole('button', { name: 'アカウントを作成' })
    fireEvent.click(toggleButton)

    const emailInput = screen.getByLabelText('メールアドレス')
    const passwordInput = screen.getByLabelText('パスワード')
    const firstNameInput = screen.getByLabelText('姓')
    const lastNameInput = screen.getByLabelText('名')
    const signupButton = screen.getByRole('button', { name: 'アカウント作成' })

    fireEvent.change(emailInput, { target: { value: 'test@example.com' } })
    fireEvent.change(passwordInput, { target: { value: 'password123' } })
    fireEvent.change(firstNameInput, { target: { value: '山田' } })
    fireEvent.change(lastNameInput, { target: { value: '太郎' } })
    fireEvent.click(signupButton)

    expect(signupButton).toBeDisabled()
  })

  it('should show error message on login failure', async () => {
    render(
      <MockProviders>
        <AuthPage />
      </MockProviders>
    )

    const emailInput = screen.getByLabelText('メールアドレス')
    const passwordInput = screen.getByLabelText('パスワード')
    const loginButton = screen.getByRole('button', { name: 'ログイン' })

    fireEvent.change(emailInput, { target: { value: 'invalid@example.com' } })
    fireEvent.change(passwordInput, { target: { value: 'wrongpassword' } })
    fireEvent.click(loginButton)

    await waitFor(() => {
      expect(screen.getByText('メールアドレスまたはパスワードが正しくありません')).toBeInTheDocument()
    })
  })

  it('should show error message on signup failure', async () => {
    // Initialize localStorage users to avoid duplicate email error
    localStorage.getItem.mockImplementation((key) => null)

    render(
      <MockProviders>
        <AuthPage />
      </MockProviders>
    )

    const toggleButton = screen.getByRole('button', { name: 'アカウントを作成' })
    fireEvent.click(toggleButton)

    const emailInput = screen.getByLabelText('メールアドレス')
    const passwordInput = screen.getByLabelText('パスワード')
    const firstNameInput = screen.getByLabelText('姓')
    const lastNameInput = screen.getByLabelText('名')
    const signupButton = screen.getByRole('button', { name: 'アカウント作成' })

    fireEvent.change(emailInput, { target: { value: 'test@example.com' } })
    fireEvent.change(passwordInput, { target: { value: 'short' } }) // Short password
    fireEvent.change(firstNameInput, { target: { value: '山田' } })
    fireEvent.change(lastNameInput, { target: { value: '太郎' } })
    fireEvent.click(signupButton)

    await waitFor(() => {
      expect(screen.getByText('パスワードは8文字以上で入力してください')).toBeInTheDocument()
    })
  })

  it('should show success message on successful signup', async () => {
    // Ensure no existing user
    localStorage.getItem.mockImplementation((key) => null)

    render(
      <MockProviders>
        <AuthPage />
      </MockProviders>
    )

    const toggleButton = screen.getByRole('button', { name: 'アカウントを作成' })
    fireEvent.click(toggleButton)

    const emailInput = screen.getByLabelText('メールアドレス')
    const passwordInput = screen.getByLabelText('パスワード')
    const firstNameInput = screen.getByLabelText('姓')
    const lastNameInput = screen.getByLabelText('名')
    const signupButton = screen.getByRole('button', { name: 'アカウント作成' })

    fireEvent.change(emailInput, { target: { value: 'newuser@example.com' } })
    fireEvent.change(passwordInput, { target: { value: 'password123' } })
    fireEvent.change(firstNameInput, { target: { value: '山田' } })
    fireEvent.change(lastNameInput, { target: { value: '太郎' } })
    fireEvent.click(signupButton)

    await waitFor(() => {
      expect(screen.getByText('アカウントが作成されました！確認メールをチェックしてください。')).toBeInTheDocument()
    })
  })

  it('should clear form data when toggling between modes', () => {
    render(
      <MockProviders>
        <AuthPage />
      </MockProviders>
    )

    const emailInput = screen.getByLabelText('メールアドレス')
    const passwordInput = screen.getByLabelText('パスワード')

    fireEvent.change(emailInput, { target: { value: 'test@example.com' } })
    fireEvent.change(passwordInput, { target: { value: 'password123' } })

    const toggleButton = screen.getByRole('button', { name: 'アカウントを作成' })
    fireEvent.click(toggleButton)

    const toggleBackButton = screen.getByRole('button', { name: 'ログイン' })
    fireEvent.click(toggleBackButton)

    expect(emailInput).toHaveValue('')
    expect(passwordInput).toHaveValue('')
  })

  it('should have correct CSS classes for main container', () => {
    const { container } = render(
      <MockProviders>
        <AuthPage />
      </MockProviders>
    )

    const mainDiv = container.querySelector('div')
    expect(mainDiv).toHaveClass('min-h-screen', 'bg-gray-50', 'flex', 'flex-col', 'justify-center', 'py-12', 'sm:px-6', 'lg:px-8')
  })

  it('should have correct CSS classes for form container', () => {
    const { container } = render(
      <MockProviders>
        <AuthPage />
      </MockProviders>
    )

    const formContainer = container.querySelector('.bg-white')
    expect(formContainer).toHaveClass('bg-white', 'py-8', 'px-4', 'shadow', 'sm:rounded-lg', 'sm:px-10')
  })

  it('should render icons in input fields', () => {
    const { container } = render(
      <MockProviders>
        <AuthPage />
      </MockProviders>
    )

    const icons = container.querySelectorAll('svg.lucide-mail, svg.lucide-lock, svg.lucide-user')
    expect(icons.length).toBeGreaterThan(0)
  })

  it('should prevent form submission with empty required fields', () => {
    render(
      <MockProviders>
        <AuthPage />
      </MockProviders>
    )

    const loginButton = screen.getByRole('button', { name: 'ログイン' })
    fireEvent.click(loginButton)

    // Form should not submit because fields are required
    expect(screen.queryByText('ログイン中にエラーが発生しました')).not.toBeInTheDocument()
  })
})
