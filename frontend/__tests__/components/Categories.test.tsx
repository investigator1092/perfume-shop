import { render, screen } from '@testing-library/react'
import { Categories } from '@/components/home/Categories'

describe('Categories', () => {

  it('should render section title', () => {
    render(<Categories />)
    
    expect(screen.getByText('カテゴリ別商品')).toBeInTheDocument()
  })

  it('should render section description', () => {
    render(<Categories />)
    
    expect(screen.getByText('お好みの香りや用途に合わせて、最適なカテゴリから商品をお選びください。')).toBeInTheDocument()
  })

  it('should render all category cards', () => {
    render(<Categories />)
    
    expect(screen.getByText('Perfumes')).toBeInTheDocument()
    expect(screen.getByText('Colognes')).toBeInTheDocument()
    expect(screen.getByText('Body Sprays')).toBeInTheDocument()
    expect(screen.getByText('Room Fragrances')).toBeInTheDocument()
  })

  it('should render category descriptions', () => {
    render(<Categories />)
    
    expect(screen.getByText('Luxury fragrances for special occasions')).toBeInTheDocument()
    expect(screen.getByText('Fresh and light everyday scents')).toBeInTheDocument()
    expect(screen.getByText('Light and affordable body fragrances')).toBeInTheDocument()
    expect(screen.getByText('Transform your space with beautiful scents')).toBeInTheDocument()
  })

  it('should render product counts for each category', () => {
    render(<Categories />)
    
    expect(screen.getByText('150 商品')).toBeInTheDocument()
    expect(screen.getByText('120 商品')).toBeInTheDocument()
    expect(screen.getByText('80 商品')).toBeInTheDocument()
    expect(screen.getByText('60 商品')).toBeInTheDocument()
  })

  it('should render view all categories button', () => {
    render(<Categories />)
    
    expect(screen.getByText('すべてのカテゴリを見る')).toBeInTheDocument()
  })

  it('should navigate to specific category link href', () => {
    render(<Categories />)
    
    const perfumesLink = screen.getByText('Perfumes').closest('a')
    expect(perfumesLink).toHaveAttribute('href', '/categories/perfumes')
  })

  it('should navigate to colognes category link href', () => {
    render(<Categories />)
    
    const colognesLink = screen.getByText('Colognes').closest('a')
    expect(colognesLink).toHaveAttribute('href', '/categories/colognes')
  })

  it('should navigate to body sprays category link href', () => {
    render(<Categories />)
    
    const bodySpraysLink = screen.getByText('Body Sprays').closest('a')
    expect(bodySpraysLink).toHaveAttribute('href', '/categories/body-sprays')
  })

  it('should navigate to room fragrances category link href', () => {
    render(<Categories />)
    
    const roomFragrancesLink = screen.getByText('Room Fragrances').closest('a')
    expect(roomFragrancesLink).toHaveAttribute('href', '/categories/room-fragrances')
  })

  it('should navigate to all categories page link href', () => {
    render(<Categories />)
    
    const viewAllLink = screen.getByText('すべてのカテゴリを見る').closest('a')
    expect(viewAllLink).toHaveAttribute('href', '/categories')
  })

  it('should render category images placeholder', () => {
    render(<Categories />)
    
    const imagePlaceholders = screen.getAllByText('カテゴリ画像')
    expect(imagePlaceholders).toHaveLength(4)
  })
})
