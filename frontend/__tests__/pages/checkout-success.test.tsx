import { render, screen, fireEvent } from '@testing-library/react'
import CheckoutSuccessPage from '@/app/checkout/success/page'
import { AuthProvider } from '@/hooks/useAuth'
import { CartProvider } from '@/hooks/useCart'

// Mock window.location
delete (window as any).location
window.location = { href: '' } as any

const MockProviders = ({ children }: { children: React.ReactNode }) => (
  <AuthProvider>
    <CartProvider>
      {children}
    </CartProvider>
  </AuthProvider>
)

describe('CheckoutSuccessPage', () => {
  beforeEach(() => {
    window.location.href = ''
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
    
    expect(window.location.href).toBe('/')
  })

  it('should navigate to products page when products button clicked', () => {
    render(
      <MockProviders>
        <CheckoutSuccessPage />
      </MockProviders>
    )
    
    const productsButton = screen.getByText('他の商品を見る')
    fireEvent.click(productsButton)
    
    expect(window.location.href).toBe('/products')
  })

  it('should navigate to orders page when orders button clicked', () => {
    render(
      <MockProviders>
        <CheckoutSuccessPage />
      </MockProviders>
    )
    
    const ordersButton = screen.getByText('注文履歴（モック）を見る')
    fireEvent.click(ordersButton)
    
    expect(window.location.href).toBe('/orders')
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
})
