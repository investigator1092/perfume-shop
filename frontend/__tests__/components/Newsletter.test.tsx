import { render, screen, fireEvent, waitFor } from '@testing-library/react'
import { Newsletter } from '@/components/home/Newsletter'

// Mock console.log
const mockConsoleLog = jest.spyOn(console, 'log').mockImplementation(() => {})

describe('Newsletter', () => {
  beforeEach(() => {
    mockConsoleLog.mockClear()
  })

  afterAll(() => {
    mockConsoleLog.mockRestore()
  })

  it('should render newsletter section title', () => {
    render(<Newsletter />)
    
    expect(screen.getByText('最新情報をお届け')).toBeInTheDocument()
  })

  it('should render newsletter description', () => {
    render(<Newsletter />)
    
    expect(screen.getByText(/新商品の情報、限定セール、香りの豆知識など/)).toBeInTheDocument()
    expect(screen.getByText(/香水に関する最新情報をメールでお届けします/)).toBeInTheDocument()
  })

  it('should render email input field', () => {
    render(<Newsletter />)
    
    const emailInput = screen.getByPlaceholderText('メールアドレスを入力')
    expect(emailInput).toBeInTheDocument()
    expect(emailInput).toHaveAttribute('type', 'email')
    expect(emailInput).toHaveAttribute('required')
  })

  it('should render subscribe button', () => {
    render(<Newsletter />)
    
    expect(screen.getByText('登録')).toBeInTheDocument()
  })

  it('should render privacy notice', () => {
    render(<Newsletter />)
    
    expect(screen.getByText('いつでも配信停止できます。プライバシーポリシーに同意の上、ご登録ください。')).toBeInTheDocument()
  })

  it('should render newsletter benefits', () => {
    render(<Newsletter />)
    
    expect(screen.getByText('新商品')).toBeInTheDocument()
    expect(screen.getByText('最新の香水情報をいち早く')).toBeInTheDocument()
    
    expect(screen.getByText('限定セール')).toBeInTheDocument()
    expect(screen.getByText('特別価格の情報をお届け')).toBeInTheDocument()
    
    expect(screen.getByText('香りの豆知識')).toBeInTheDocument()
    expect(screen.getByText('香水の選び方や使い方のコツ')).toBeInTheDocument()
  })

  it('should update email input value when typing', () => {
    render(<Newsletter />)
    
    const emailInput = screen.getByPlaceholderText('メールアドレスを入力')
    fireEvent.change(emailInput, { target: { value: 'test@example.com' } })
    
    expect(emailInput).toHaveValue('test@example.com')
  })

  it('should submit form with valid email', async () => {
    render(<Newsletter />)
    
    const emailInput = screen.getByPlaceholderText('メールアドレスを入力')
    const submitButton = screen.getByText('登録')
    
    fireEvent.change(emailInput, { target: { value: 'test@example.com' } })
    fireEvent.click(submitButton)
    
    await waitFor(() => {
      expect(mockConsoleLog).toHaveBeenCalledWith('Newsletter subscription:', 'test@example.com')
    })
  })

  it('should show success message after subscription', async () => {
    render(<Newsletter />)
    
    const emailInput = screen.getByPlaceholderText('メールアドレスを入力')
    const submitButton = screen.getByText('登録')
    
    fireEvent.change(emailInput, { target: { value: 'test@example.com' } })
    fireEvent.click(submitButton)
    
    await waitFor(() => {
      expect(screen.getByText('登録完了！')).toBeInTheDocument()
      expect(screen.getByText(/ニュースレターの配信を開始しました/)).toBeInTheDocument()
      expect(screen.getByText(/最新情報をお楽しみください/)).toBeInTheDocument()
    })
  })

  it('should clear email input after successful subscription', async () => {
    render(<Newsletter />)
    
    const emailInput = screen.getByPlaceholderText('メールアドレスを入力')
    const submitButton = screen.getByText('登録')
    
    fireEvent.change(emailInput, { target: { value: 'test@example.com' } })
    fireEvent.click(submitButton)
    
    await waitFor(() => {
      expect(screen.getByText('登録完了！')).toBeInTheDocument()
    })
    
    // After successful subscription, the form should be hidden
    expect(screen.queryByPlaceholderText('メールアドレスを入力')).not.toBeInTheDocument()
  })

  it('should not show form after successful subscription', async () => {
    render(<Newsletter />)
    
    const emailInput = screen.getByPlaceholderText('メールアドレスを入力')
    const submitButton = screen.getByText('登録')
    
    fireEvent.change(emailInput, { target: { value: 'test@example.com' } })
    fireEvent.click(submitButton)
    
    await waitFor(() => {
      expect(screen.queryByPlaceholderText('メールアドレスを入力')).not.toBeInTheDocument()
      expect(screen.queryByText('登録')).not.toBeInTheDocument()
    })
  })

  it('should prevent form submission with empty email', () => {
    render(<Newsletter />)
    
    const submitButton = screen.getByText('登録')
    fireEvent.click(submitButton)
    
    // Form should not submit because email is required
    expect(mockConsoleLog).not.toHaveBeenCalled()
  })

  it('should render mail icon', () => {
    const { container } = render(<Newsletter />)
    
    const mailIcon = container.querySelector('svg.lucide-mail')
    expect(mailIcon).toBeInTheDocument()
  })

  it('should render send icon in submit button', () => {
    render(<Newsletter />)
    
    const submitButton = screen.getByText('登録')
    const sendIcon = submitButton.querySelector('svg')
    expect(sendIcon).toBeInTheDocument()
  })
})
