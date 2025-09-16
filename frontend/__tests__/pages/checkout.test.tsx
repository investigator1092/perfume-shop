import { render, screen, fireEvent, waitFor } from '@testing-library/react'
import CheckoutPage from '@/app/checkout/page'
import { CartProvider } from '@/hooks/useCart'

// Mock useRouter
const mockPush = jest.fn()
jest.mock('next/navigation', () => ({
  useRouter: () => ({
    push: mockPush,
  }),
}))

// Mock console.log and console.error
const mockConsoleLog = jest.spyOn(console, 'log').mockImplementation(() => {})
const mockConsoleError = jest.spyOn(console, 'error').mockImplementation(() => {})

// Mock window.location
delete (window as any).location
window.location = { href: '' } as any

const MockProviders = ({ children }: { children: React.ReactNode }) => (
  <CartProvider>{children}</CartProvider>
)

// Helper function to setup cart with items
const setupCartWithItems = (cartItems: any[]) => {
  const mockLocalStorage = {
    getItem: jest.fn((key) => {
      if (key === 'cart') {
        return JSON.stringify(cartItems)
      }
      return null
    }),
    setItem: jest.fn(),
    removeItem: jest.fn(),
    clear: jest.fn(),
  }

  Object.defineProperty(window, 'localStorage', {
    value: mockLocalStorage,
  })

  return mockLocalStorage
}

describe('CheckoutPage', () => {
  beforeEach(() => {
    jest.clearAllMocks()
    mockPush.mockClear()
    mockConsoleLog.mockClear()
    mockConsoleError.mockClear()
    window.location.href = ''
  })

  afterAll(() => {
    mockConsoleLog.mockRestore()
    mockConsoleError.mockRestore()
  })

  it('should redirect to products when cart is empty', () => {
    render(
      <MockProviders>
        <CheckoutPage />
      </MockProviders>
    )
    
    expect(mockPush).toHaveBeenCalledWith('/products')
  })

  it('should render checkout page when cart has items', async () => {
    const mockCartItems = [
      {
        id: '1',
        name: 'Chanel N°5',
        price: 45000,
        quantity: 2,
        image: 'https://example.com/chanel.jpg',
      },
    ]

    setupCartWithItems(mockCartItems)

    render(
      <MockProviders>
        <CheckoutPage />
      </MockProviders>
    )
    
    await waitFor(() => {
      expect(screen.getByText('チェックアウト')).toBeInTheDocument()
    }, { timeout: 5000 })
  })

  it('should disable checkout button when form is invalid', async () => {
    const mockCartItems = [
      {
        id: '1',
        name: 'Chanel N°5',
        price: 45000,
        quantity: 2,
        image: 'https://example.com/chanel.jpg',
      },
    ]

    setupCartWithItems(mockCartItems)

    render(
      <MockProviders>
        <CheckoutPage />
      </MockProviders>
    )
    
    await waitFor(() => {
      const checkoutButton = screen.getByText('注文を確定する')
      expect(checkoutButton).toBeDisabled()
    }, { timeout: 5000 })
  })

  it('should show validation errors for empty fields', async () => {
    const mockCartItems = [
      {
        id: '1',
        name: 'Chanel N°5',
        price: 45000,
        quantity: 2,
        image: 'https://example.com/chanel.jpg',
      },
    ]

    setupCartWithItems(mockCartItems)

    render(
      <MockProviders>
        <CheckoutPage />
      </MockProviders>
    )
    
    await waitFor(() => {
      const checkoutButton = screen.getByText('注文を確定する')
      fireEvent.click(checkoutButton)
      
      expect(screen.getByText('お名前を入力してください')).toBeInTheDocument()
      expect(screen.getByText('メールアドレスを入力してください')).toBeInTheDocument()
      expect(screen.getByText('住所を入力してください')).toBeInTheDocument()
    }, { timeout: 5000 })
  })
})