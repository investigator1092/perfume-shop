'use client'

import Link from 'next/link'
import { useCart } from '@/hooks/useCart'
import { useState } from 'react'

export default function HomePage() {
  const { cartItems, addToCart, getCartItemsCount } = useCart()
  const [debugInfo, setDebugInfo] = useState<string[]>([])

  // テスト用の商品
  const testProduct = {
    id: 'test-1',
    name: 'テスト商品',
    price: 1000,
    image: 'https://via.placeholder.com/300x300?text=Test'
  }

  // デバッグ情報を追加
  const addDebugInfo = (info: string) => {
    setDebugInfo(prev => [...prev, `${new Date().toLocaleTimeString()}: ${info}`])
  }

  // カートに追加（デバッグ付き）
  const handleAddToCart = () => {
    addDebugInfo('カート追加ボタンがクリックされました')
    addDebugInfo(`現在のカートアイテム数: ${getCartItemsCount()}`)
    addDebugInfo(`現在のカートアイテム: ${JSON.stringify(cartItems)}`)
    
    try {
      addToCart(testProduct)
      addDebugInfo('addToCartが正常に呼び出されました')
      addDebugInfo(`addToCart後のカートアイテム数: ${getCartItemsCount()}`)
      addDebugInfo(`addToCart後のカートアイテム: ${JSON.stringify(cartItems)}`)
    } catch (error) {
      addDebugInfo(`エラーが発生しました: ${error}`)
    }
  }

  // カートをクリア
  const handleClearCart = () => {
    addDebugInfo('カートをクリアします')
    localStorage.removeItem('cart')
    window.location.reload()
  }

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* ヘッダー */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            Perfume Shop
          </h1>
          <p className="text-xl text-gray-600 mb-8">
            高級香水の世界へようこそ
          </p>
          
          {/* カート機能テスト */}
          <div className="bg-white rounded-lg shadow-sm p-6 mb-8 max-w-2xl mx-auto">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">
              カート機能テスト（デバッグ版）
            </h2>
            
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-gray-700">カート内アイテム数:</span>
                <span className="font-bold text-primary">{getCartItemsCount()}</span>
              </div>
              
              <div className="flex space-x-4">
                <button
                  onClick={handleAddToCart}
                  className="flex-1 bg-primary text-white py-2 px-4 rounded-lg font-medium hover:bg-primary-600 transition-colors"
                >
                  テスト商品をカートに追加
                </button>
                
                <button
                  onClick={handleClearCart}
                  className="bg-red-500 text-white py-2 px-4 rounded-lg font-medium hover:bg-red-600 transition-colors"
                >
                  カートをクリア
                </button>
              </div>
              
              {cartItems.length > 0 && (
                <div className="border-t pt-4">
                  <h3 className="font-medium text-gray-900 mb-2">カート内商品:</h3>
                  <div className="space-y-2">
                    {cartItems.map((item) => (
                      <div key={item.id} className="flex justify-between text-sm">
                        <span>{item.name}</span>
                        <span>¥{item.price} × {item.quantity}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* デバッグ情報 */}
          <div className="bg-gray-100 rounded-lg p-4 mb-8 max-w-2xl mx-auto">
            <h3 className="text-lg font-semibold text-gray-900 mb-2">デバッグ情報</h3>
            <div className="bg-white rounded p-3 max-h-40 overflow-y-auto">
              {debugInfo.length === 0 ? (
                <p className="text-gray-500">デバッグ情報がありません</p>
              ) : (
                debugInfo.map((info, index) => (
                  <div key={index} className="text-xs text-gray-700 mb-1">
                    {info}
                  </div>
                ))
              )}
            </div>
          </div>
        </div>

        {/* メインナビゲーション */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <Link href="/products" className="group">
            <div className="bg-white rounded-lg shadow-sm p-6 hover:shadow-md transition-shadow">
              <h2 className="text-xl font-semibold text-gray-900 mb-2 group-hover:text-primary transition-colors">
                商品一覧
              </h2>
              <p className="text-gray-600">
                豊富な香水コレクションをご覧ください
              </p>
            </div>
          </Link>

          <Link href="/cart" className="group">
            <div className="bg-white rounded-lg shadow-sm p-6 hover:shadow-md transition-shadow">
              <h2 className="text-xl font-semibold text-gray-900 mb-2 group-hover:text-primary transition-colors">
                ショッピングカート
              </h2>
              <p className="text-gray-600">
                カート内の商品を確認・管理
              </p>
            </div>
          </Link>

          <Link href="/auth" className="group">
            <div className="bg-white rounded-lg shadow-sm p-6 hover:shadow-md transition-shadow">
              <h2 className="text-xl font-semibold text-gray-900 mb-2 group-hover:text-primary transition-colors">
                ログイン
              </h2>
              <p className="text-gray-600">
                アカウントにログインして購入履歴を確認
              </p>
            </div>
          </Link>
        </div>
      </div>
    </div>
  )
}
