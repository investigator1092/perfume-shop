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

  it('should render checkout page when cart has items', () => {
    const mockCartItems = [
      {
        id: '1',
        name: 'Chanel N°5',
        price: 45000,
        quantity: 2,
        image: 'https://example.com/chanel.jpg',
      },
    ]

    const mockLocalStorage = {
      getItem: jest.fn((key) => {
        if (key === 'cart') {
          return JSON.stringify(mockCartItems)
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

    render(
      <MockProviders>
        <CheckoutPage />
      </MockProviders>
    )
    
    expect(screen.getByText('チェックアウト')).toBeInTheDocument()
  })

  it('should render order summary', () => {
    const mockCartItems = [
      {
        id: '1',
        name: 'Chanel N°5',
        price: 45000,
        quantity: 2,
        image: 'https://example.com/chanel.jpg',
      },
    ]

    const mockLocalStorage = {
      getItem: jest.fn((key) => {
        if (key === 'cart') {
          return JSON.stringify(mockCartItems)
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

    render(
      <MockProviders>
        <CheckoutPage />
      </MockProviders>
    )
    
    expect(screen.getByText('注文内容')).toBeInTheDocument()
    expect(screen.getByText('Chanel N°5')).toBeInTheDocument()
    expect(screen.getByText('数量: 2')).toBeInTheDocument()
    expect(screen.getByText('¥45,000')).toBeInTheDocument()
    expect(screen.getByText('小計: ¥90,000')).toBeInTheDocument()
    expect(screen.getByText('合計:')).toBeInTheDocument()
  })

  it('should render shipping information form', () => {
    const mockCartItems = [
      {
        id: '1',
        name: 'Chanel N°5',
        price: 45000,
        quantity: 2,
        image: 'https://example.com/chanel.jpg',
      },
    ]

    const mockLocalStorage = {
      getItem: jest.fn((key) => {
        if (key === 'cart') {
          return JSON.stringify(mockCartItems)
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

    render(
      <MockProviders>
        <CheckoutPage />
      </MockProviders>
    )
    
    expect(screen.getByText('配送情報')).toBeInTheDocument()
    expect(screen.getByLabelText('お名前')).toBeInTheDocument()
    expect(screen.getByLabelText('メールアドレス')).toBeInTheDocument()
    expect(screen.getByLabelText('住所')).toBeInTheDocument()
  })

  it('should render payment methods', () => {
    const mockCartItems = [
      {
        id: '1',
        name: 'Chanel N°5',
        price: 45000,
        quantity: 2,
        image: 'https://example.com/chanel.jpg',
      },
    ]

    const mockLocalStorage = {
      getItem: jest.fn((key) => {
        if (key === 'cart') {
          return JSON.stringify(mockCartItems)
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

    render(
      <MockProviders>
        <CheckoutPage />
      </MockProviders>
    )
    
    expect(screen.getByText('決済方法')).toBeInTheDocument()
    expect(screen.getByText('クレジットカード')).toBeInTheDocument()
    expect(screen.getByText('コンビニ決済')).toBeInTheDocument()
    expect(screen.getByText('銀行振込')).toBeInTheDocument()
  })

  it('should have credit card selected by default', () => {
    const mockCartItems = [
      {
        id: '1',
        name: 'Chanel N°5',
        price: 45000,
        quantity: 2,
        image: 'https://example.com/chanel.jpg',
      },
    ]

    const mockLocalStorage = {
      getItem: jest.fn((key) => {
        if (key === 'cart') {
          return JSON.stringify(mockCartItems)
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

    render(
      <MockProviders>
        <CheckoutPage />
      </MockProviders>
    )
    
    const creditCardRadio = screen.getByDisplayValue('credit')
    expect(creditCardRadio).toBeChecked()
  })

  it('should navigate back to cart when back button clicked', () => {
    const mockCartItems = [
      {
        id: '1',
        name: 'Chanel N°5',
        price: 45000,
        quantity: 2,
        image: 'https://example.com/chanel.jpg',
      },
    ]

    const mockLocalStorage = {
      getItem: jest.fn((key) => {
        if (key === 'cart') {
          return JSON.stringify(mockCartItems)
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

    render(
      <MockProviders>
        <CheckoutPage />
      </MockProviders>
    )
    
    const backButton = screen.getByText('カートに戻る')
    fireEvent.click(backButton)
    
    expect(mockPush).toHaveBeenCalledWith('/cart')
  })

  it('should process checkout and redirect to success page', async () => {
    const mockCartItems = [
      {
        id: '1',
        name: 'Chanel N°5',
        price: 45000,
        quantity: 2,
        image: 'https://example.com/chanel.jpg',
      },
    ]

    const mockLocalStorage = {
      getItem: jest.fn((key) => {
        if (key === 'cart') {
          return JSON.stringify(mockCartItems)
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

    render(
      <MockProviders>
        <CheckoutPage />
      </MockProviders>
    )
    
    const checkoutButton = screen.getByText('注文を確定する')
    fireEvent.click(checkoutButton)
    
    expect(screen.getByText('処理中...')).toBeInTheDocument()
    
    await waitFor(() => {
      expect(mockPush).toHaveBeenCalledWith('/checkout/success')
    }, { timeout: 3000 })
  })

  it('should show processing state during checkout', async () => {
    const mockCartItems = [
      {
        id: '1',
        name: 'Chanel N°5',
        price: 45000,
        quantity: 2,
        image: 'https://example.com/chanel.jpg',
      },
    ]

    const mockLocalStorage = {
      getItem: jest.fn((key) => {
        if (key === 'cart') {
          return JSON.stringify(mockCartItems)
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

    render(
      <MockProviders>
        <CheckoutPage />
      </MockProviders>
    )
    
    const checkoutButton = screen.getByText('注文を確定する')
    fireEvent.click(checkoutButton)
    
    expect(checkoutButton).toBeDisabled()
    expect(screen.getByText('処理中...')).toBeInTheDocument()
  })

  it('should render product images', () => {
    const mockCartItems = [
      {
        id: '1',
        name: 'Chanel N°5',
        price: 45000,
        quantity: 2,
        image: 'https://example.com/chanel.jpg',
      },
    ]

    const mockLocalStorage = {
      getItem: jest.fn((key) => {
        if (key === 'cart') {
          return JSON.stringify(mockCartItems)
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

    render(
      <MockProviders>
        <CheckoutPage />
      </MockProviders>
    )
    
    const productImage = screen.getByAltText('Chanel N°5')
    expect(productImage).toBeInTheDocument()
    expect(productImage).toHaveAttribute('src', 'https://example.com/chanel.jpg')
  })

  it('should render form placeholders', () => {
    const mockCartItems = [
      {
        id: '1',
        name: 'Chanel N°5',
        price: 45000,
        quantity: 2,
        image: 'https://example.com/chanel.jpg',
      },
    ]

    const mockLocalStorage = {
      getItem: jest.fn((key) => {
        if (key === 'cart') {
          return JSON.stringify(mockCartItems)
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

    render(
      <MockProviders>
        <CheckoutPage />
      </MockProviders>
    )
    
    expect(screen.getByPlaceholderText('山田 太郎')).toBeInTheDocument()
    expect(screen.getByPlaceholderText('example@email.com')).toBeInTheDocument()
    expect(screen.getByPlaceholderText('東京都渋谷区...')).toBeInTheDocument()
  })

  it('should have correct CSS classes for main container', () => {
    const mockCartItems = [
      {
        id: '1',
        name: 'Chanel N°5',
        price: 45000,
        quantity: 2,
        image: 'https://example.com/chanel.jpg',
      },
    ]

    const mockLocalStorage = {
      getItem: jest.fn((key) => {
        if (key === 'cart') {
          return JSON.stringify(mockCartItems)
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

    const { container } = render(
      <MockProviders>
        <CheckoutPage />
      </MockProviders>
    )
    
    const mainDiv = container.querySelector('div')
    expect(mainDiv).toHaveClass('min-h-screen', 'bg-gray-50', 'py-12')
  })

  it('should handle multiple cart items', () => {
    const mockCartItems = [
      {
        id: '1',
        name: 'Chanel N°5',
        price: 45000,
        quantity: 2,
        image: 'https://example.com/chanel.jpg',
      },
      {
        id: '2',
        name: 'Dior J\'adore',
        price: 38000,
        quantity: 1,
        image: 'https://example.com/dior.jpg',
      },
    ]

    const mockLocalStorage = {
      getItem: jest.fn((key) => {
        if (key === 'cart') {
          return JSON.stringify(mockCartItems)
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

    render(
      <MockProviders>
        <CheckoutPage />
      </MockProviders>
    )
    
    expect(screen.getByText('Chanel N°5')).toBeInTheDocument()
    expect(screen.getByText('Dior J\'adore')).toBeInTheDocument()
    expect(screen.getByText('数量: 2')).toBeInTheDocument()
    expect(screen.getByText('数量: 1')).toBeInTheDocument()
  })
})
