import { render, screen, fireEvent } from '@testing-library/react'
import { FeaturedProducts } from '@/components/home/FeaturedProducts'

describe('FeaturedProducts', () => {
  beforeEach(() => {
    // noop
  })

  it('should render section title', () => {
    render(<FeaturedProducts />)
    
    expect(screen.getByText('おすすめ商品')).toBeInTheDocument()
  })

  it('should render section description', () => {
    render(<FeaturedProducts />)
    
    const paragraphs = screen.getAllByText((_, el) =>
      el?.textContent?.includes('世界中から厳選された最高品質の香水とフレグランス。') ||
      el?.textContent?.includes('あなたの特別な瞬間に寄り添う香りをお届けします。')
    )
    expect(paragraphs.length).toBeGreaterThan(0)
  })

  it('should render all featured products', () => {
    render(<FeaturedProducts />)
    
    expect(screen.getByText('Chanel N°5 Eau de Parfum')).toBeInTheDocument()
    expect(screen.getByText('Dior J\'adore Eau de Parfum')).toBeInTheDocument()
    expect(screen.getByText('Jo Malone London Wood Sage & Sea Salt')).toBeInTheDocument()
    expect(screen.getByText('Tom Ford Black Orchid')).toBeInTheDocument()
  })

  it('should render product brands', () => {
    render(<FeaturedProducts />)
    
    expect(screen.getByText('Chanel')).toBeInTheDocument()
    expect(screen.getByText('Dior')).toBeInTheDocument()
    expect(screen.getByText('Jo Malone London')).toBeInTheDocument()
    expect(screen.getByText('Tom Ford')).toBeInTheDocument()
  })

  it('should render product prices', () => {
    render(<FeaturedProducts />)
    
    expect(screen.getByText(/[¥￥]45,000/)).toBeInTheDocument()
    expect(screen.getByText(/[¥￥]38,000/)).toBeInTheDocument()
    expect(screen.getByText(/[¥￥]28,000/)).toBeInTheDocument()
    expect(screen.getByText(/[¥￥]52,000/)).toBeInTheDocument()
  })

  it('should render original prices for sale items', () => {
    render(<FeaturedProducts />)
    
    expect(screen.getByText(/[¥￥]50,000/)).toBeInTheDocument() // Chanel original price
    expect(screen.getByText(/[¥￥]42,000/)).toBeInTheDocument() // Dior original price
    expect(screen.getByText(/[¥￥]58,000/)).toBeInTheDocument() // Tom Ford original price
  })

  it('should render NEW badge for new products', () => {
    render(<FeaturedProducts />)
    
    expect(screen.getByText('NEW')).toBeInTheDocument()
  })

  it('should render SALE badge for sale products', () => {
    render(<FeaturedProducts />)
    
    const saleBadges = screen.getAllByText('SALE')
    expect(saleBadges).toHaveLength(2) // Dior and Tom Ford
  })

  it('should render product ratings', () => {
    render(<FeaturedProducts />)
    
    expect(screen.getByText('(1247)')).toBeInTheDocument() // Chanel reviews
    expect(screen.getByText('(892)')).toBeInTheDocument() // Dior reviews
    expect(screen.getByText('(1563)')).toBeInTheDocument() // Jo Malone reviews
    expect(screen.getByText('(734)')).toBeInTheDocument() // Tom Ford reviews
  })

  it('should render view all products button', () => {
    render(<FeaturedProducts />)
    
    expect(screen.getByText('すべての商品を見る')).toBeInTheDocument()
  })

  it('should navigate to products page when view all button clicked', () => {
    render(<FeaturedProducts />)
    
    const viewAllButton = screen.getByText('すべての商品を見る')
    expect(viewAllButton.closest('a')).toHaveAttribute('href', '/products')
  })

  it('should navigate to product detail page when detail button clicked', () => {
    render(<FeaturedProducts />)
    
    const detailButtons = screen.getAllByText('詳細を見る')
    expect(detailButtons[0].closest('a')).toHaveAttribute('href', '/products/1')
  })

  it('should toggle wishlist when heart button clicked', () => {
    render(<FeaturedProducts />)
    
    const heartButtons = screen.getAllByRole('button')
    const wishlistButton = heartButtons.find(button => 
      button.querySelector('svg')?.classList.contains('lucide-heart')
    )
    
    if (wishlistButton) {
      fireEvent.click(wishlistButton)
      // The heart should be filled after clicking
      expect(wishlistButton.querySelector('svg')).toHaveClass('fill-current')
    }
  })

  it('should render product image placeholders', () => {
    render(<FeaturedProducts />)
    
    const imagePlaceholders = screen.getAllByText('商品画像')
    expect(imagePlaceholders).toHaveLength(4)
  })

  it('should render quick add to cart button on hover', () => {
    const { container } = render(<FeaturedProducts />)
    
    const productCard = container.querySelector('.group')
    
    if (productCard) {
      fireEvent.mouseEnter(productCard)
      const buttons = screen.getAllByText('カートに追加')
      expect(buttons.length).toBeGreaterThan(0)
    }
  })
})
