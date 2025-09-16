'use client'
import { useCart } from '@/hooks/useCart'
import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'

// 動的レンダリングを強制
export const dynamic = 'force-dynamic'

interface FormData {
  fullName: string
  email: string
  address: string
  paymentMethod: string
}

interface FormErrors {
  fullName?: string
  email?: string
  address?: string
  paymentMethod?: string
}

export default function CheckoutPage() {
  const { cartItems, getCartItemsCount, getTotalPrice, clearCart } = useCart()
  const [isProcessing, setIsProcessing] = useState(false)
  const [shouldRedirect, setShouldRedirect] = useState(false)
  const [formData, setFormData] = useState<FormData>({
    fullName: '',
    email: '',
    address: '',
    paymentMethod: 'credit'
  })
  const [errors, setErrors] = useState<FormErrors>({})
  const router = useRouter()

  // カートが空の場合は商品一覧にリダイレクト
  useEffect(() => {
    if (cartItems.length === 0) {
      setShouldRedirect(true)
      router.push('/products')
    }
  }, [cartItems.length, router])

  if (shouldRedirect) {
    return null
  }

  // フォーム入力ハンドラー
  const handleInputChange = (field: keyof FormData, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }))
    // エラーをクリア
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: undefined }))
    }
  }

  // バリデーション関数
  const validateForm = (): boolean => {
    const newErrors: FormErrors = {}

    if (!formData.fullName.trim()) {
      newErrors.fullName = 'お名前を入力してください'
    }

    if (!formData.email.trim()) {
      newErrors.email = 'メールアドレスを入力してください'
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = '有効なメールアドレスを入力してください'
    }

    if (!formData.address.trim()) {
      newErrors.address = '住所を入力してください'
    }

    if (!formData.paymentMethod) {
      newErrors.paymentMethod = '決済方法を選択してください'
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  // フォームが有効かチェック
  const isFormValid = formData.fullName.trim() && 
                     formData.email.trim() && 
                     formData.address.trim() && 
                     formData.paymentMethod

  const handleCheckout = async () => {
    // バリデーション実行
    if (!validateForm()) {
      return
    }

    setIsProcessing(true)
    
    try {
      // 実際の決済処理はここに実装
      console.log('チェックアウト処理中:', cartItems)
      
      // 処理完了をシミュレート
      await new Promise(resolve => setTimeout(resolve, 2000))
      
      // 完了ページにリダイレクト（カートクリアは成功ページで）
      router.push('/checkout/success')
    } catch (error) {
      console.error('チェックアウトエラー:', error)
      setIsProcessing(false)
    }
  }

  const handleBackToCart = () => {
    router.push('/cart')
  }

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-lg shadow-sm p-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-8">チェックアウト</h1>
          
          {/* 注文内容 */}
          <div className="mb-8">
            <h2 className="text-xl font-semibold text-gray-900 mb-4">注文内容</h2>
            <div className="space-y-4">
              {cartItems.map((item) => (
                <div key={item.id} className="flex justify-between items-center py-3 border-b border-gray-200">
                  <div className="flex items-center space-x-4">
                    <img 
                      src={item.image} 
                      alt={item.name}
                      className="w-16 h-16 object-cover rounded-lg"
                    />
                    <div>
                      <h3 className="font-medium text-gray-900">{item.name}</h3>
                      <p className="text-gray-500">数量: {item.quantity}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="font-medium text-gray-900">¥{item.price.toLocaleString()}</p>
                    <p className="text-sm text-gray-500">小計: ¥{(item.price * item.quantity).toLocaleString()}</p>
                  </div>
                </div>
              ))}
            </div>
            
            <div className="mt-6 pt-4 border-t border-gray-200">
              <div className="flex justify-between items-center text-lg font-semibold">
                <span>合計:</span>
                <span className="text-primary">¥{getTotalPrice().toLocaleString()}</span>
              </div>
            </div>
          </div>

          {/* 配送情報 */}
          <div className="mb-8">
            <h2 className="text-xl font-semibold text-gray-900 mb-4">配送情報</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label htmlFor="fullName" className="block text-sm font-medium text-gray-700 mb-2">お名前</label>
                <input 
                  id="fullName"
                  type="text" 
                  value={formData.fullName}
                  onChange={(e) => handleInputChange('fullName', e.target.value)}
                  className={`w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent ${
                    errors.fullName ? 'border-red-500' : 'border-gray-300'
                  }`}
                  placeholder="山田 太郎"
                />
                {errors.fullName && (
                  <p className="mt-1 text-sm text-red-600">{errors.fullName}</p>
                )}
              </div>
              <div>
                <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">メールアドレス</label>
                <input 
                  id="email"
                  type="email" 
                  value={formData.email}
                  onChange={(e) => handleInputChange('email', e.target.value)}
                  className={`w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent ${
                    errors.email ? 'border-red-500' : 'border-gray-300'
                  }`}
                  placeholder="example@email.com"
                />
                {errors.email && (
                  <p className="mt-1 text-sm text-red-600">{errors.email}</p>
                )}
              </div>
              <div className="md:col-span-2">
                <label htmlFor="address" className="block text-sm font-medium text-gray-700 mb-2">住所</label>
                <input 
                  id="address"
                  type="text" 
                  value={formData.address}
                  onChange={(e) => handleInputChange('address', e.target.value)}
                  className={`w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent ${
                    errors.address ? 'border-red-500' : 'border-gray-300'
                  }`}
                  placeholder="東京都渋谷区..."
                />
                {errors.address && (
                  <p className="mt-1 text-sm text-red-600">{errors.address}</p>
                )}
              </div>
            </div>
          </div>

          {/* 決済方法 */}
          <div className="mb-8">
            <h2 className="text-xl font-semibold text-gray-900 mb-4">決済方法</h2>
            <div className="space-y-3">
              <label className="flex items-center space-x-3">
                <input 
                  type="radio" 
                  name="payment" 
                  value="credit" 
                  checked={formData.paymentMethod === 'credit'}
                  onChange={(e) => handleInputChange('paymentMethod', e.target.value)}
                  className="text-primary focus:ring-primary" 
                />
                <span>クレジットカード</span>
              </label>
              <label className="flex items-center space-x-3">
                <input 
                  type="radio" 
                  name="payment" 
                  value="convenience" 
                  checked={formData.paymentMethod === 'convenience'}
                  onChange={(e) => handleInputChange('paymentMethod', e.target.value)}
                  className="text-primary focus:ring-primary" 
                />
                <span>コンビニ決済</span>
              </label>
              <label className="flex items-center space-x-3">
                <input 
                  type="radio" 
                  name="payment" 
                  value="bank" 
                  checked={formData.paymentMethod === 'bank'}
                  onChange={(e) => handleInputChange('paymentMethod', e.target.value)}
                  className="text-primary focus:ring-primary" 
                />
                <span>銀行振込</span>
              </label>
            </div>
            {errors.paymentMethod && (
              <p className="mt-2 text-sm text-red-600">{errors.paymentMethod}</p>
            )}
          </div>

          {/* アクションボタン */}
          <div className="flex space-x-4">
            <button
              onClick={handleBackToCart}
              className="flex-1 bg-gray-500 text-white py-3 px-6 rounded-lg font-medium hover:bg-gray-600 transition-colors"
            >
              カートに戻る
            </button>
            <button
              onClick={handleCheckout}
              disabled={isProcessing || !isFormValid}
              className="flex-1 bg-primary text-white py-3 px-6 rounded-lg font-medium hover:bg-primary-600 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isProcessing ? '処理中...' : '注文を確定する'}
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
