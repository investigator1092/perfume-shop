'use client'

import { useState } from 'react'
import { useCart } from '@/hooks/useCart'
import { useRouter } from 'next/navigation'
import { Trash2, Plus, Minus, ShoppingBag, ArrowLeft } from 'lucide-react'
import Link from 'next/link'

export default function CartPage() {
  const { cartItems, removeFromCart, updateQuantity, clearCart, getTotalPrice } = useCart()
  const router = useRouter()
  const [isUpdating, setIsUpdating] = useState<string | null>(null)

  // 数量更新の処理
  const handleQuantityChange = async (itemId: string, newQuantity: number) => {
    setIsUpdating(itemId)
    try {
      updateQuantity(itemId, newQuantity)
    } finally {
      setIsUpdating(null)
    }
  }

  // 商品削除の処理
  const handleRemoveItem = (itemId: string) => {
    removeFromCart(itemId)
  }

  // カートを空にする処理
  const handleClearCart = () => {
    if (confirm('カート内の商品をすべて削除しますか？')) {
      clearCart()
    }
  }

  // チェックアウト処理
  const handleCheckout = () => {
    router.push('/checkout')
  }

  // カートが空の場合
  if (cartItems.length === 0) {
    return (
      <div className="min-h-screen bg-gray-50 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* ヘッダー */}
          <div className="mb-8">
            <Link 
              href="/"
              className="inline-flex items-center text-primary hover:text-primary-600 transition-colors mb-4"
            >
              <ArrowLeft className="w-4 h-4 mr-2" />
              ショッピングを続ける
            </Link>
            <h1 className="text-3xl font-bold text-gray-900">ショッピングカート</h1>
          </div>

          {/* 空のカート */}
          <div className="bg-white rounded-lg shadow-sm p-12 text-center">
            <ShoppingBag className="w-16 h-16 text-gray-400 mx-auto mb-4" />
            <h2 className="text-xl font-semibold text-gray-900 mb-2">カートは空です</h2>
            <p className="text-gray-600 mb-6">商品を追加してショッピングを始めましょう</p>
            <Link
              href="/products"
              className="inline-flex items-center px-6 py-3 bg-primary text-white font-medium rounded-lg hover:bg-primary-600 transition-colors"
            >
              商品を見る
            </Link>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* ヘッダー */}
        <div className="mb-8">
          <Link 
            href="/"
            className="inline-flex items-center text-primary hover:text-primary-600 transition-colors mb-4"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            ショッピングを続ける
          </Link>
          <h1 className="text-3xl font-bold text-gray-900">ショッピングカート</h1>
          <p className="text-gray-600 mt-2">
            {cartItems.length}個の商品がカートに入っています
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* カート内商品一覧 */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-lg shadow-sm">
              {/* カートヘッダー */}
              <div className="px-6 py-4 border-b border-gray-200">
                <div className="flex items-center justify-between">
                  <h2 className="text-lg font-semibold text-gray-900">商品</h2>
                  <button
                    onClick={handleClearCart}
                    className="text-sm text-red-600 hover:text-red-700 transition-colors"
                  >
                    カートを空にする
                  </button>
                </div>
              </div>

              {/* 商品リスト */}
              <div className="divide-y divide-gray-200">
                {cartItems.map((item) => (
                  <div key={item.id} className="p-6">
                    <div className="flex items-center space-x-4">
                      {/* 商品画像 */}
                      <div className="flex-shrink-0">
                        <img
                          src={item.image}
                          alt={item.name}
                          className="w-20 h-20 object-cover rounded-lg"
                        />
                      </div>

                      {/* 商品情報 */}
                      <div className="flex-1 min-w-0">
                        <h3 className="text-lg font-medium text-gray-900 truncate">
                          {item.name}
                        </h3>
                        {item.variant && (
                          <p className="text-sm text-gray-500 mt-1">
                            バリエーション: {item.variant}
                          </p>
                        )}
                        <p className="text-lg font-semibold text-primary mt-2">
                          ¥{item.price.toLocaleString()}
                        </p>
                      </div>

                      {/* 数量コントロール */}
                      <div className="flex items-center space-x-2">
                        <button
                          onClick={() => handleQuantityChange(item.id, item.quantity - 1)}
                          disabled={isUpdating === item.id || item.quantity <= 1}
                          className="p-1 rounded-md hover:bg-gray-100 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                        >
                          <Minus className="w-4 h-4" />
                        </button>
                        
                        <span className="w-12 text-center text-gray-900 font-medium">
                          {isUpdating === item.id ? '...' : item.quantity}
                        </span>
                        
                        <button
                          onClick={() => handleQuantityChange(item.id, item.quantity + 1)}
                          disabled={isUpdating === item.id}
                          className="p-1 rounded-md hover:bg-gray-100 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                        >
                          <Plus className="w-4 h-4" />
                        </button>
                      </div>

                      {/* 小計 */}
                      <div className="text-right">
                        <p className="text-lg font-semibold text-gray-900">
                          ¥{(item.price * item.quantity).toLocaleString()}
                        </p>
                      </div>

                      {/* 削除ボタン */}
                      <button
                        onClick={() => handleRemoveItem(item.id)}
                        className="p-2 text-gray-400 hover:text-red-600 transition-colors"
                        title="商品を削除"
                      >
                        <Trash2 className="w-5 h-5" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* 注文サマリー */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-lg shadow-sm p-6 sticky top-4">
              <h2 className="text-lg font-semibold text-gray-900 mb-4">注文サマリー</h2>
              
              {/* 小計 */}
              <div className="space-y-3 mb-6">
                <div className="flex justify-between text-sm text-gray-600">
                  <span>商品小計</span>
                  <span>¥{getTotalPrice().toLocaleString()}</span>
                </div>
                <div className="flex justify-between text-sm text-gray-600">
                  <span>送料</span>
                  <span>¥0</span>
                </div>
                <div className="flex justify-between text-sm text-gray-600">
                  <span>消費税</span>
                  <span>¥{Math.floor(getTotalPrice() * 0.1).toLocaleString()}</span>
                </div>
              </div>

              {/* 合計 */}
              <div className="border-t border-gray-200 pt-4 mb-6">
                <div className="flex justify-between text-lg font-semibold text-gray-900">
                  <span>合計</span>
                  <span>¥{(getTotalPrice() * 1.1).toLocaleString()}</span>
                </div>
              </div>

              {/* チェックアウトボタン */}
              <button
                onClick={handleCheckout}
                className="w-full bg-primary text-white py-3 px-4 rounded-lg font-medium hover:bg-primary-600 focus:ring-2 focus:ring-primary focus:ring-offset-2 transition-colors"
              >
                チェックアウト
              </button>

              {/* 注意事項 */}
              <div className="mt-4 text-xs text-gray-500">
                <p>※ 送料は全国一律無料です</p>
                <p>※ 消費税は10%です</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
