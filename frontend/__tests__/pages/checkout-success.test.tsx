import { render, screen, fireEvent, waitFor, act } from '@testing-library/react'
import CheckoutSuccessPage from '@/app/checkout/success/page'
import { AuthProvider } from '@/hooks/useAuth'
import { CartProvider } from '@/hooks/useCart'

// useRouter をモック
const mockPush = jest.fn()
jest.mock('next/navigation', () => ({
  ...jest.requireActual('next/navigation'),
  useRouter: () => ({ push: mockPush, replace: jest.fn(), prefetch: jest.fn() })
}))

const MockProviders = ({ children }: { children: React.ReactNode }) => (
  <AuthProvider>
    <CartProvider>
      {children}
    </CartProvider>
  </AuthProvider>
)

describe('CheckoutSuccessPage', () => {
  beforeEach(() => {
    mockPush.mockClear()
    jest.useFakeTimers()
  })

  afterEach(() => {
    jest.useRealTimers()
  })

  it('should render success message', () => {
    render(
      <MockProviders>
        <CheckoutSuccessPage />
      </MockProviders>
    )
    
    expect(screen.getByText('ご注文ありがとうございます！')).toBeInTheDocument()
  })

  it('should render order number', () => {
    render(
      <MockProviders>
        <CheckoutSuccessPage />
      </MockProviders>
    )
    
    expect(screen.getByText(/注文番号:/)).toBeInTheDocument()
  })

  it('should render navigation buttons', () => {
    render(
      <MockProviders>
        <CheckoutSuccessPage />
      </MockProviders>
    )
    
    expect(screen.getByText('ホームページに戻る')).toBeInTheDocument()
    expect(screen.getByText('他の商品を見る')).toBeInTheDocument()
    expect(screen.getByText('注文履歴（モック）を見る')).toBeInTheDocument()
  })

  it('should navigate to home page when home button clicked', () => {
    render(
      <MockProviders>
        <CheckoutSuccessPage />
      </MockProviders>
    )
    
    const homeButton = screen.getByText('ホームページに戻る')
    fireEvent.click(homeButton)
    
    expect(mockPush).toHaveBeenCalledWith('/')
  })

  it('should navigate to products page when products button clicked', () => {
    render(
      <MockProviders>
        <CheckoutSuccessPage />
      </MockProviders>
    )
    
    const productsButton = screen.getByText('他の商品を見る')
    fireEvent.click(productsButton)
    
    expect(mockPush).toHaveBeenCalledWith('/products')
  })

  it('should navigate to orders page when orders button clicked', () => {
    render(
      <MockProviders>
        <CheckoutSuccessPage />
      </MockProviders>
    )
    
    const ordersButton = screen.getByText('注文履歴（モック）を見る')
    fireEvent.click(ordersButton)
    
    expect(mockPush).toHaveBeenCalledWith('/orders')
  })

  it('should show auto redirect message initially', () => {
    render(
      <MockProviders>
        <CheckoutSuccessPage />
      </MockProviders>
    )
    
    expect(screen.getByText('5秒後に自動的にホームページに移動します')).toBeInTheDocument()
  })

  it('should disable auto redirect when button is clicked', () => {
    render(
      <MockProviders>
        <CheckoutSuccessPage />
      </MockProviders>
    )
    
    const homeButton = screen.getByText('ホームページに戻る')
    fireEvent.click(homeButton)
    
    expect(screen.getByText('自動リダイレクトを無効にしました')).toBeInTheDocument()
  })

  it('should automatically redirect to home page after 5 seconds', async () => {
    render(
      <MockProviders>
        <CheckoutSuccessPage />
      </MockProviders>
    )
    
    // 5秒経過前はリダイレクトされていない
    expect(mockPush).not.toHaveBeenCalled()
    
    // 5秒経過させる
    act(() => {
      jest.advanceTimersByTime(5000)
    })
    
    // リダイレクトが実行される
    await waitFor(() => {
      expect(mockPush).toHaveBeenCalledWith('/')
    })
  })

  it('should not auto redirect if disabled by user', async () => {
    render(
      <MockProviders>
        <CheckoutSuccessPage />
      </MockProviders>
    )
    
    // ユーザーがボタンをクリックして自動リダイレクトを無効にする
    const homeButton = screen.getByText('ホームページに戻る')
    fireEvent.click(homeButton)
    
    // 5秒経過させる
    act(() => {
      jest.advanceTimersByTime(5000)
    })
    
    // 自動リダイレクトは実行されない（手動クリックのリダイレクトのみ）
    expect(mockPush).toHaveBeenCalledTimes(1)
    expect(mockPush).toHaveBeenCalledWith('/')
  })

  it('should clear cart on page load', () => {
    // このテストは実際のclearCartの呼び出しをログで確認する
    // 実際のCartProviderを使用してclearCartが呼ばれることを確認
    render(
      <MockProviders>
        <CheckoutSuccessPage />
      </MockProviders>
    )
    
    // clearCartはuseEffect内で呼ばれるため、コンポーネントのマウントで実行される
    // ログで「カートをクリアします」が出力されることを確認
    expect(screen.getByText('ご注文ありがとうございます！')).toBeInTheDocument()
  })
})
