import { render, screen, fireEvent } from '@testing-library/react'
import { Header } from '@/components/layout/Header'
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

describe('Header', () => {
  beforeEach(() => {
    mockPush.mockClear()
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

  it('should render login button when user is not authenticated', async () => {
    render(
      <MockProviders>
        <Header />
      </MockProviders>
    )
    
    expect(await screen.findByText('ログイン')).toBeInTheDocument()
  })

  it('should navigate to products page when clicked', () => {
    render(
      <MockProviders>
        <Header />
      </MockProviders>
    )
    
    const productsButton = screen.getByText('商品一覧')
    fireEvent.click(productsButton)
    expect(mockPush).toHaveBeenCalledWith('/products')
  })

  it('should navigate to categories page when clicked', () => {
    render(
      <MockProviders>
        <Header />
      </MockProviders>
    )
    
    const categoriesButton = screen.getByText('カテゴリ')
    fireEvent.click(categoriesButton)
    expect(mockPush).toHaveBeenCalledWith('/categories')
  })

  it('should navigate to company page when clicked', () => {
    render(
      <MockProviders>
        <Header />
      </MockProviders>
    )
    
    const companyButton = screen.getByText('会社概要')
    fireEvent.click(companyButton)
    expect(mockPush).toHaveBeenCalledWith('/company')
  })

  it('should navigate to cart page when cart button clicked', () => {
    render(
      <MockProviders>
        <Header />
      </MockProviders>
    )
    
    const cartButtons = screen.getAllByRole('button')
    const cartButton = cartButtons.find(btn => btn.querySelector('svg.lucide-shopping-cart'))
    expect(cartButton).toBeTruthy()
    if (cartButton) fireEvent.click(cartButton)
    expect(mockPush).toHaveBeenCalledWith('/cart')
  })

  it('should navigate to auth page when login button clicked', async () => {
    render(
      <MockProviders>
        <Header />
      </MockProviders>
    )
    
    const loginButton = await screen.findByText('ログイン')
    fireEvent.click(loginButton)
    expect(mockPush).toHaveBeenCalledWith('/auth')
  })
})
