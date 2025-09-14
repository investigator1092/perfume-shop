import { render, screen } from '@testing-library/react'

jest.mock('../../lib/supabaseClient', () => {
  const defaultData = [
    {
      id: 1,
      name: 'Perfumes',
      slug: 'perfumes',
      description: 'Luxury fragrances for special occasions',
    },
    {
      id: 2,
      name: 'Colognes',
      slug: 'colognes',
      description: 'Fresh and light everyday scents',
    },
    {
      id: 3,
      name: 'Body Sprays',
      slug: 'body-sprays',
      description: 'Light and affordable body fragrances',
    },
  ]

  const mockOrder = jest.fn(() => ({ data: defaultData, error: null }))
  const mockSelect = jest.fn(() => ({ order: mockOrder }))
  const mockFrom = jest.fn(() => ({ select: mockSelect }))

  const supabase = { from: mockFrom }

  return { supabase }
})

import { supabase } from '@/lib/supabaseClient'
import CategoriesPage from '@/app/categories/page'

describe('CategoriesPage', () => {
  beforeEach(() => {
    ;(supabase.from as jest.Mock).mockReset()
    const mockOrder = jest.fn(() => ({ data: [
      {
        id: 1,
        name: 'Perfumes',
        slug: 'perfumes',
        description: 'Luxury fragrances for special occasions',
      },
      {
        id: 2,
        name: 'Colognes',
        slug: 'colognes',
        description: 'Fresh and light everyday scents',
      },
      {
        id: 3,
        name: 'Body Sprays',
        slug: 'body-sprays',
        description: 'Light and affordable body fragrances',
      },
    ], error: null }))
    const mockSelect = jest.fn(() => ({ order: mockOrder }))
    ;(supabase.from as jest.Mock).mockReturnValue({ select: mockSelect })
  })

  it('should render page title', async () => {
    render(await CategoriesPage())
    expect(screen.getByText('カテゴリ一覧')).toBeInTheDocument()
  })

  it('should render page description', async () => {
    render(await CategoriesPage())
    expect(screen.getByText('お好みの香りや用途に合わせてカテゴリから商品を探しましょう。')).toBeInTheDocument()
  })

  it('should render all categories', async () => {
    render(await CategoriesPage())
    expect(screen.getByText('Perfumes')).toBeInTheDocument()
    expect(screen.getByText('Colognes')).toBeInTheDocument()
    expect(screen.getByText('Body Sprays')).toBeInTheDocument()
  })

  it('should render category descriptions', async () => {
    render(await CategoriesPage())
    expect(screen.getByText('Luxury fragrances for special occasions')).toBeInTheDocument()
    expect(screen.getByText('Fresh and light everyday scents')).toBeInTheDocument()
    expect(screen.getByText('Light and affordable body fragrances')).toBeInTheDocument()
  })

  it('should render category image placeholders', async () => {
    render(await CategoriesPage())
    const imagePlaceholders = screen.getAllByText('カテゴリ画像')
    expect(imagePlaceholders).toHaveLength(3)
  })

  it('should have correct link hrefs', async () => {
    render(await CategoriesPage())
    const links = screen.getAllByRole('link')
    expect(links[0]).toHaveAttribute('href', '/categories/perfumes')
    expect(links[1]).toHaveAttribute('href', '/categories/colognes')
    expect(links[2]).toHaveAttribute('href', '/categories/body-sprays')
  })

  it('should render error message when database error occurs', async () => {
    const mockOrder = jest.fn(() => ({ data: null, error: { message: 'Database connection failed' } }))
    const mockSelect = jest.fn(() => ({ order: mockOrder }))
    ;(supabase.from as jest.Mock).mockReturnValue({ select: mockSelect })

    render(await CategoriesPage())
    expect(screen.getByText('カテゴリ一覧')).toBeInTheDocument()
    expect(screen.getByText('読み込みに失敗しました: Database connection failed')).toBeInTheDocument()
  })

  it('should handle empty categories list', async () => {
    const mockOrder = jest.fn(() => ({ data: [], error: null }))
    const mockSelect = jest.fn(() => ({ order: mockOrder }))
    ;(supabase.from as jest.Mock).mockReturnValue({ select: mockSelect })

    render(await CategoriesPage())
    expect(screen.getByText('カテゴリ一覧')).toBeInTheDocument()
    expect(screen.getByText('お好みの香りや用途に合わせてカテゴリから商品を探しましょう。')).toBeInTheDocument()
  })

  it('should handle categories without descriptions', async () => {
    const mockOrder = jest.fn(() => ({ data: [
      { id: 1, name: 'Perfumes', slug: 'perfumes', description: null },
    ], error: null }))
    const mockSelect = jest.fn(() => ({ order: mockOrder }))
    ;(supabase.from as jest.Mock).mockReturnValue({ select: mockSelect })

    render(await CategoriesPage())
    expect(screen.getByText('Perfumes')).toBeInTheDocument()
  })

  it('should have correct CSS classes for main container', async () => {
    const { container } = render(await CategoriesPage())
    const main = container.querySelector('main')
    expect(main).toHaveClass('py-16', 'bg-white', 'min-h-screen')
  })

  it('should have correct CSS classes for category grid', async () => {
    const { container } = render(await CategoriesPage())
    const grid = container.querySelector('.grid')
    expect(grid).toHaveClass('grid-cols-1', 'sm:grid-cols-2', 'lg:grid-cols-3', 'xl:grid-cols-4', 'gap-6')
  })

  it('should have correct CSS classes for category cards', async () => {
    const { container } = render(await CategoriesPage())
    const categoryCards = container.querySelectorAll('a')
    categoryCards.forEach(card => {
      expect(card).toHaveClass('group', 'block', 'rounded-lg', 'border', 'border-gray-200', 'hover:border-primary/40', 'transition-colors', 'bg-gray-50')
    })
  })

  it('should have correct CSS classes for category images', async () => {
    const { container } = render(await CategoriesPage())
    const categoryImages = container.querySelectorAll('.aspect-\\[4\\/3\\]')
    categoryImages.forEach(image => {
      expect(image).toHaveClass('aspect-[4/3]', 'w-full', 'bg-gradient-to-br', 'from-gray-200', 'to-gray-300', 'rounded-t-lg', 'flex', 'items-center', 'justify-center')
    })
  })
})
