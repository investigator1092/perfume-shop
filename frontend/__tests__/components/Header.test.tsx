import { render, screen, fireEvent } from '@testing-library/react'
import { Header } from '@/components/layout/Header'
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

describe('Header', () => {
  beforeEach(() => {
    window.location.href = ''
  })

  it('should render header with logo', () => {
    render(
      <MockProviders>
        <Header />
      </MockProviders>
    )
    
    expect(screen.getByText('Perfume Shop')).toBeInTheDocument()
  })

  it('should render navigation links', () => {
    render(
      <MockProviders>
        <Header />
      </MockProviders>
    )
    
    expect(screen.getByText('商品一覧')).toBeInTheDocument()
    expect(screen.getByText('カテゴリ')).toBeInTheDocument()
    expect(screen.getByText('会社概要')).toBeInTheDocument()
  })

  it('should render login button when user is not authenticated', () => {
    render(
      <MockProviders>
        <Header />
      </MockProviders>
    )
    
    expect(screen.getByText('ログイン')).toBeInTheDocument()
  })

  it('should navigate to products page when clicked', () => {
    render(
      <MockProviders>
        <Header />
      </MockProviders>
    )
    
    const productsButton = screen.getByText('商品一覧')
    fireEvent.click(productsButton)
    
    expect(window.location.href).toBe('/products')
  })

  it('should navigate to categories page when clicked', () => {
    render(
      <MockProviders>
        <Header />
      </MockProviders>
    )
    
    const categoriesButton = screen.getByText('カテゴリ')
    fireEvent.click(categoriesButton)
    
    expect(window.location.href).toBe('/categories')
  })

  it('should navigate to company page when clicked', () => {
    render(
      <MockProviders>
        <Header />
      </MockProviders>
    )
    
    const companyButton = screen.getByText('会社概要')
    fireEvent.click(companyButton)
    
    expect(window.location.href).toBe('/company')
  })

  it('should navigate to cart page when cart button clicked', () => {
    render(
      <MockProviders>
        <Header />
      </MockProviders>
    )
    
    const cartButton = screen.getByRole('button', { name: /cart/i })
    fireEvent.click(cartButton)
    
    expect(window.location.href).toBe('/cart')
  })

  it('should navigate to auth page when login button clicked', () => {
    render(
      <MockProviders>
        <Header />
      </MockProviders>
    )
    
    const loginButton = screen.getByText('ログイン')
    fireEvent.click(loginButton)
    
    expect(window.location.href).toBe('/auth')
  })
})
