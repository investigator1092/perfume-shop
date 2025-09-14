import { render, screen, fireEvent } from '@testing-library/react'
import { Hero } from '@/components/home/Hero'
// window.location の直接モックは不要

describe('Hero', () => {
  beforeEach(() => {
    window.location.href = ''
  })

  it('should render hero section with title', () => {
    render(<Hero />)
    
    expect(screen.getByText('最高品質の香水をお届け')).toBeInTheDocument()
  })

  it('should render hero section with subtitle', () => {
    render(<Hero />)
    
    expect(screen.getByText('世界中から厳選されたブランドの香水とフレグランス')).toBeInTheDocument()
  })

  it('should render products link button', () => {
    render(<Hero />)
    
    expect(screen.getByText('商品を見る')).toBeInTheDocument()
  })

  it('should navigate to products page when button clicked', () => {
    render(<Hero />)
    
    const productsButton = screen.getByText('商品を見る')
    fireEvent.click(productsButton)
    
    // Check that the link has the correct href attribute
    expect(productsButton.closest('a')).toHaveAttribute('href', '/products')
  })

  it('should have correct CSS classes', () => {
    const { container } = render(<Hero />)
    
    const heroSection = container.querySelector('section')
    expect(heroSection).toHaveClass('relative', 'bg-gradient-to-r', 'from-primary-900', 'via-primary-800', 'to-primary-700', 'text-white', 'overflow-hidden')
  })
})
