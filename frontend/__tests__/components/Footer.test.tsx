import { render, screen, fireEvent } from '@testing-library/react'
import { Footer } from '@/components/layout/Footer'

describe('Footer', () => {
  beforeEach(() => {
    // No longer mocking window.location, so this is no longer needed.
    // window.location.href = ''
  })

  it('should render company name', () => {
    render(<Footer />)
    
    expect(screen.getByText('Perfume Shop')).toBeInTheDocument()
  })

  it('should render company description', () => {
    render(<Footer />)
    
    expect(
      screen.getByText(/最高品質の香水[\s\S]*?厳選されたブランドを取り揃え、[\s\S]*?あなただけの特別な香りを見つけてください。/)
    ).toBeInTheDocument()
  })

  it('should render social media links', () => {
    const { container } = render(<Footer />)
    
    expect(container.querySelector('svg.lucide-facebook')).toBeInTheDocument()
    expect(container.querySelector('svg.lucide-twitter')).toBeInTheDocument()
    expect(container.querySelector('svg.lucide-instagram')).toBeInTheDocument()
  })

  it('should render quick links section', () => {
    render(<Footer />)
    
    expect(screen.getByText('クイックリンク')).toBeInTheDocument()
    expect(screen.getByText('商品一覧')).toBeInTheDocument()
    expect(screen.getByText('カテゴリ')).toBeInTheDocument()
    expect(screen.getByText('ブランド')).toBeInTheDocument()
    expect(screen.getByText('セール')).toBeInTheDocument()
  })

  it('should render customer service section', () => {
    render(<Footer />)
    
    expect(screen.getByText('カスタマーサービス')).toBeInTheDocument()
    expect(screen.getByText('ヘルプセンター')).toBeInTheDocument()
    expect(screen.getByText('配送について')).toBeInTheDocument()
    expect(screen.getByText('返品・交換')).toBeInTheDocument()
    expect(screen.getByText('お問い合わせ')).toBeInTheDocument()
  })

  it('should render contact information', () => {
    render(<Footer />)
    
    expect(screen.getByText('03-1234-5678')).toBeInTheDocument()
    expect(screen.getByText('info@perfumeshop.com')).toBeInTheDocument()
    expect(screen.getByText('東京都渋谷区...')).toBeInTheDocument()
  })

  it('should render copyright notice', () => {
    render(<Footer />)
    
    expect(screen.getByText('© 2024 Perfume Shop. All rights reserved.')).toBeInTheDocument()
  })

  it('should render legal links', () => {
    render(<Footer />)
    
    expect(screen.getByText('プライバシーポリシー')).toBeInTheDocument()
    expect(screen.getByText('利用規約')).toBeInTheDocument()
  })

  it('should navigate to products page when products link clicked', () => {
    render(<Footer />)
    
    const productsLink = screen.getByText('商品一覧')
    // Linkのhref属性を検証
    expect(productsLink.closest('a')).toHaveAttribute('href', '/products')
  })

  it('should navigate to categories page when categories link clicked', () => {
    render(<Footer />)
    
    const categoriesLink = screen.getByText('カテゴリ')
    expect(categoriesLink.closest('a')).toHaveAttribute('href', '/categories')
  })

  it('should navigate to brands page when brands link clicked', () => {
    render(<Footer />)
    
    const brandsLink = screen.getByText('ブランド')
    expect(brandsLink.closest('a')).toHaveAttribute('href', '/brands')
  })

  it('should navigate to sale page when sale link clicked', () => {
    render(<Footer />)
    
    const saleLink = screen.getByText('セール')
    expect(saleLink.closest('a')).toHaveAttribute('href', '/sale')
  })

  it('should navigate to help page when help link clicked', () => {
    render(<Footer />)
    
    const helpLink = screen.getByText('ヘルプセンター')
    expect(helpLink.closest('a')).toHaveAttribute('href', '/help')
  })

  it('should navigate to shipping page when shipping link clicked', () => {
    render(<Footer />)
    
    const shippingLink = screen.getByText('配送について')
    expect(shippingLink.closest('a')).toHaveAttribute('href', '/shipping')
  })

  it('should navigate to returns page when returns link clicked', () => {
    render(<Footer />)
    
    const returnsLink = screen.getByText('返品・交換')
    expect(returnsLink.closest('a')).toHaveAttribute('href', '/returns')
  })

  it('should navigate to contact page when contact link clicked', () => {
    render(<Footer />)
    
    const contactLink = screen.getByText('お問い合わせ')
    expect(contactLink.closest('a')).toHaveAttribute('href', '/contact')
  })

  it('should navigate to privacy policy page when privacy link clicked', () => {
    render(<Footer />)
    
    const privacyLink = screen.getByText('プライバシーポリシー')
    expect(privacyLink.closest('a')).toHaveAttribute('href', '/privacy')
  })

  it('should navigate to terms page when terms link clicked', () => {
    render(<Footer />)
    
    const termsLink = screen.getByText('利用規約')
    expect(termsLink.closest('a')).toHaveAttribute('href', '/terms')
  })

  it('should render contact icons', () => {
    const { container } = render(<Footer />)
    
    const phoneIcon = container.querySelector('svg.lucide-phone')
    expect(phoneIcon).toBeInTheDocument()
  })

  it('should have correct CSS classes for footer', () => {
    const { container } = render(<Footer />)
    
    const footer = container.querySelector('footer')
    expect(footer).toHaveClass('bg-gray-900', 'text-white')
  })
})
