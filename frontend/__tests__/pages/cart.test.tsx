import { render, screen, fireEvent } from '@testing-library/react'
import CartPage from '@/app/cart/page'
import { CartProvider } from '@/hooks/useCart'

// Mock useRouter
const mockPush = jest.fn()
jest.mock('next/navigation', () => ({
  useRouter: () => ({
    push: mockPush,
  }),
}))

// Mock window.confirm
const mockConfirm = jest.fn()
Object.defineProperty(window, 'confirm', {
  value: mockConfirm,
})

const MockProviders = ({ children }: { children: React.ReactNode }) => (
  <CartProvider>{children}</CartProvider>
)

describe('CartPage', () => {
  beforeEach(() => {
    jest.clearAllMocks()
    mockPush.mockClear()
    mockConfirm.mockClear()
  })

  it('should render empty cart when no items', () => {
    render(
      <MockProviders>
        <CartPage />
      </MockProviders>
    )
    
    expect(screen.getByText('ショッピングカート')).toBeInTheDocument()
    expect(screen.getByText('カートは空です')).toBeInTheDocument()
    expect(screen.getByText('商品を追加してショッピングを始めましょう')).toBeInTheDocument()
  })

  it('should render continue shopping link', () => {
    render(
      <MockProviders>
        <CartPage />
      </MockProviders>
    )
    
    expect(screen.getByText('ショッピングを続ける')).toBeInTheDocument()
  })

  it('should navigate to home when continue shopping clicked', () => {
    render(
      <MockProviders>
        <CartPage />
      </MockProviders>
    )
    
    const continueShoppingLink = screen.getByText('ショッピングを続ける')
    const anchor = continueShoppingLink.closest('a')
    expect(anchor).toHaveAttribute('href', '/')
  })

  it('should navigate to products when view products clicked', () => {
    render(
      <MockProviders>
        <CartPage />
      </MockProviders>
    )
    
    const viewProductsButton = screen.getByText('商品を見る')
    const anchor = viewProductsButton.closest('a')
    expect(anchor).toHaveAttribute('href', '/products')
  })

  it('should render cart items when items exist', () => {
    // Mock cart items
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
        name: "Dior J'adore",
        price: 38000,
        quantity: 1,
        image: 'https://example.com/dior.jpg',
      },
    ]

    // Mock localStorage to return cart items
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
        <CartPage />
      </MockProviders>
    )
    
    expect(screen.getByText('Chanel N°5')).toBeInTheDocument()
    expect(screen.getByText("Dior J'adore")).toBeInTheDocument()
    expect(screen.getByText('2個の商品がカートに入っています')).toBeInTheDocument()
  })

  it('should render product prices', () => {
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
        <CartPage />
      </MockProviders>
    )
    
    expect(screen.getByText('¥45,000')).toBeInTheDocument()
    expect(screen.getAllByText('¥90,000').length).toBeGreaterThan(0)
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
        <CartPage />
      </MockProviders>
    )
    
    expect(screen.getByText('注文サマリー')).toBeInTheDocument()
    expect(screen.getByText('商品小計')).toBeInTheDocument()
    expect(screen.getByText('送料')).toBeInTheDocument()
    expect(screen.getByText('消費税')).toBeInTheDocument()
    expect(screen.getByText('合計')).toBeInTheDocument()
  })

  it('should calculate tax correctly', () => {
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
        <CartPage />
      </MockProviders>
    )
    
    // 45000 * 2 = 90000, tax = 9000, total = 99000
    expect(screen.getByText('¥9,000')).toBeInTheDocument() // Tax
    expect(screen.getByText('¥99,000')).toBeInTheDocument() // Total with tax
  })

  it('should navigate to checkout when checkout button clicked', () => {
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
        <CartPage />
      </MockProviders>
    )
    
    const checkoutButton = screen.getByText('チェックアウト')
    fireEvent.click(checkoutButton)
    
    expect(mockPush).toHaveBeenCalledWith('/checkout')
  })

  it('should show clear cart confirmation', () => {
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

    mockConfirm.mockReturnValue(true)

    render(
      <MockProviders>
        <CartPage />
      </MockProviders>
    )
    
    const clearCartButton = screen.getByText('カートを空にする')
    fireEvent.click(clearCartButton)
    
    expect(mockConfirm).toHaveBeenCalledWith('カート内の商品をすべて削除しますか？')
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
        <CartPage />
      </MockProviders>
    )
    
    const productImage = screen.getByAltText('Chanel N°5')
    expect(productImage).toBeInTheDocument()
    expect(productImage).toHaveAttribute('src', 'https://example.com/chanel.jpg')
  })

  it('should render quantity controls', () => {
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
        <CartPage />
      </MockProviders>
    )
    
    expect(screen.getByText('2')).toBeInTheDocument() // Quantity
  })

  it('should render shipping information', () => {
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
        <CartPage />
      </MockProviders>
    )
    
    expect(screen.getByText('※ 送料は全国一律無料です')).toBeInTheDocument()
    expect(screen.getByText('※ 消費税は10%です')).toBeInTheDocument()
  })
})
