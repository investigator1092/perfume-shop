import { render, screen } from '@testing-library/react'

jest.mock('../../lib/supabaseClient', () => {
  const defaultData = [
    {
      id: 1,
      name: 'Chanel N°5',
      slug: 'chanel-no5',
      description: 'Classic luxury fragrance',
      price: 45000,
      image_url: 'https://example.com/chanel.jpg',
    },
    {
      id: 2,
      name: "Dior J'adore",
      slug: 'dior-jadore',
      description: 'Elegant floral scent',
      price: 38000,
      image_url: null,
    },
  ]

  const mockOrder = jest.fn(() => ({ data: defaultData, error: null }))
  const mockSelect = jest.fn(() => ({ order: mockOrder }))
  const mockFrom = jest.fn(() => ({ select: mockSelect }))

  const supabase = { from: mockFrom }

  return { supabase }
})

import { supabase } from '@/lib/supabaseClient'
import ProductsPage from '@/app/products/page'

describe('ProductsPage', () => {
  beforeEach(() => {
    // Reset mocks between tests
    ;(supabase.from as jest.Mock).mockReset()
    const mockOrder = jest.fn(() => ({ data: [
      {
        id: 1,
        name: 'Chanel N°5',
        slug: 'chanel-no5',
        description: 'Classic luxury fragrance',
        price: 45000,
        image_url: 'https://example.com/chanel.jpg',
      },
      {
        id: 2,
        name: "Dior J'adore",
        slug: 'dior-jadore',
        description: 'Elegant floral scent',
        price: 38000,
        image_url: null,
      },
    ], error: null }))
    const mockSelect = jest.fn(() => ({ order: mockOrder }))
    ;(supabase.from as jest.Mock).mockReturnValue({ select: mockSelect })
  })

  it('should render page title', async () => {
    render(await ProductsPage())
    expect(screen.getByText('商品一覧')).toBeInTheDocument()
  })

  it('should render page description', async () => {
    render(await ProductsPage())
    expect(screen.getByText('すべての商品をご覧いただけます。')).toBeInTheDocument()
  })

  it('should render products when available', async () => {
    render(await ProductsPage())
    expect(screen.getByText('Chanel N°5')).toBeInTheDocument()
    expect(screen.getByText("Dior J'adore")).toBeInTheDocument()
  })

  it('should render product descriptions', async () => {
    render(await ProductsPage())
    expect(screen.getByText('Classic luxury fragrance')).toBeInTheDocument()
    expect(screen.getByText('Elegant floral scent')).toBeInTheDocument()
  })

  it('should render product prices', async () => {
    render(await ProductsPage())
    expect(screen.getByText('¥45,000')).toBeInTheDocument()
    expect(screen.getByText('¥38,000')).toBeInTheDocument()
  })

  it('should render product images when available', async () => {
    render(await ProductsPage())
    const chanelImage = screen.getByAltText('Chanel N°5')
    expect(chanelImage).toBeInTheDocument()
    expect(chanelImage).toHaveAttribute('src', 'https://example.com/chanel.jpg')
  })

  it('should render placeholder text when no image', async () => {
    render(await ProductsPage())
    expect(screen.getByText('商品画像')).toBeInTheDocument()
  })

  it('should have correct link hrefs', async () => {
    render(await ProductsPage())
    const links = screen.getAllByRole('link')
    expect(links[0]).toHaveAttribute('href', '/products/chanel-no5')
    expect(links[1]).toHaveAttribute('href', '/products/dior-jadore')
  })

  it('should render empty state when no products', async () => {
    // Mock empty products
    const mockOrder = jest.fn(() => ({ data: [], error: null }))
    const mockSelect = jest.fn(() => ({ order: mockOrder }))
    ;(supabase.from as jest.Mock).mockReturnValue({ select: mockSelect })

    render(await ProductsPage())
    expect(screen.getByText('商品が登録されていません。')).toBeInTheDocument()
  })

  it('should have correct CSS classes for main container', async () => {
    const { container } = render(await ProductsPage())
    const main = container.querySelector('main')
    expect(main).toHaveClass('py-16', 'bg-white', 'min-h-screen')
  })

  it('should have correct CSS classes for product grid', async () => {
    const { container } = render(await ProductsPage())
    const grid = container.querySelector('.grid')
    expect(grid).toHaveClass('grid-cols-1', 'sm:grid-cols-2', 'lg:grid-cols-3', 'xl:grid-cols-4', 'gap-6')
  })

  it('should have correct CSS classes for product cards', async () => {
    const { container } = render(await ProductsPage())
    const productCards = container.querySelectorAll('a')
    productCards.forEach(card => {
      expect(card).toHaveClass('group', 'block', 'rounded-lg', 'border', 'border-gray-200', 'hover:border-primary/40', 'transition-colors', 'bg-white', 'overflow-hidden')
    })
  })
})
