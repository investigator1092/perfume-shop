import { renderHook, act } from '@testing-library/react'
import { useCart, CartProvider } from '@/hooks/useCart'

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

const wrapper = ({ children }: { children: React.ReactNode }) => (
  <CartProvider>{children}</CartProvider>
)

describe('useCart', () => {
  beforeEach(() => {
    jest.clearAllMocks()
    mockLocalStorage.getItem.mockReturnValue(null)
  })

  it('should initialize with empty cart', () => {
    const { result } = renderHook(() => useCart(), { wrapper })
    
    expect(result.current.cartItems).toEqual([])
    expect(result.current.getCartItemsCount()).toBe(0)
    expect(result.current.getTotalPrice()).toBe(0)
  })

  it('should add item to cart', () => {
    const { result } = renderHook(() => useCart(), { wrapper })
    
    const newItem = {
      id: '1',
      name: 'Test Product',
      price: 1000,
      image: 'test.jpg',
    }

    act(() => {
      result.current.addToCart(newItem)
    })

    expect(result.current.cartItems).toHaveLength(1)
    expect(result.current.cartItems[0]).toEqual({
      ...newItem,
      quantity: 1,
    })
    expect(result.current.getCartItemsCount()).toBe(1)
    expect(result.current.getTotalPrice()).toBe(1000)
  })

  it('should increase quantity when adding existing item', () => {
    const { result } = renderHook(() => useCart(), { wrapper })
    
    const item = {
      id: '1',
      name: 'Test Product',
      price: 1000,
      image: 'test.jpg',
    }

    act(() => {
      result.current.addToCart(item)
      result.current.addToCart(item)
    })

    expect(result.current.cartItems).toHaveLength(1)
    expect(result.current.cartItems[0].quantity).toBe(2)
    expect(result.current.getCartItemsCount()).toBe(2)
    expect(result.current.getTotalPrice()).toBe(2000)
  })

  it('should remove item from cart', () => {
    const { result } = renderHook(() => useCart(), { wrapper })
    
    const item = {
      id: '1',
      name: 'Test Product',
      price: 1000,
      image: 'test.jpg',
    }

    act(() => {
      result.current.addToCart(item)
      result.current.removeFromCart('1')
    })

    expect(result.current.cartItems).toHaveLength(0)
    expect(result.current.getCartItemsCount()).toBe(0)
  })

  it('should update item quantity', () => {
    const { result } = renderHook(() => useCart(), { wrapper })
    
    const item = {
      id: '1',
      name: 'Test Product',
      price: 1000,
      image: 'test.jpg',
    }

    act(() => {
      result.current.addToCart(item)
      result.current.updateQuantity('1', 3)
    })

    expect(result.current.cartItems[0].quantity).toBe(3)
    expect(result.current.getCartItemsCount()).toBe(3)
    expect(result.current.getTotalPrice()).toBe(3000)
  })

  it('should remove item when quantity is set to 0', () => {
    const { result } = renderHook(() => useCart(), { wrapper })
    
    const item = {
      id: '1',
      name: 'Test Product',
      price: 1000,
      image: 'test.jpg',
    }

    act(() => {
      result.current.addToCart(item)
      result.current.updateQuantity('1', 0)
    })

    expect(result.current.cartItems).toHaveLength(0)
  })

  it('should clear cart', () => {
    const { result } = renderHook(() => useCart(), { wrapper })
    
    const item = {
      id: '1',
      name: 'Test Product',
      price: 1000,
      image: 'test.jpg',
    }

    act(() => {
      result.current.addToCart(item)
      result.current.clearCart()
    })

    expect(result.current.cartItems).toHaveLength(0)
    expect(mockLocalStorage.removeItem).toHaveBeenCalledWith('cart')
  })
})
