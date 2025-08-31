'use client'

import { useState } from 'react'
import { useCart } from '@/hooks/useCart'
import { useRouter } from 'next/navigation'
import { ArrowLeft, ShoppingCart, Heart, Star, Truck, Shield, RefreshCw } from 'lucide-react'
import Link from 'next/link'

// 商品データの型定義
interface Product {
  id: string
  name: string
  description: string
  price: number
  originalPrice?: number
  images: string[]
  category: string
  brand: string
  rating: number
  reviewCount: number
  inStock: boolean
  variants?: Array<{
    id: string
    name: string
    price: number
    inStock: boolean
  }>
}

// ダミー商品データ（後でAPIから取得）
const dummyProduct: Product = {
  id: '1',
  name: 'エレガント ローズ パルファム',
  description: '上品で洗練された香りを持つ高級香水。バラの花の甘い香りと、ムスクの深みのある香りが調和し、優雅で魅惑的な香りを演出します。特別な日のために作られた、記憶に残る香りです。',
  price: 15000,
  originalPrice: 18000,
  images: [
    'https://images.unsplash.com/photo-1541643600914-78b084683601?w=400&h=400&fit=crop',
    'https://images.unsplash.com/photo-1590736969955-71cc94901354?w=400&h=400&fit=crop',
    'https://images.unsplash.com/photo-1587017539504-67cfbddac569?w=400&h=400&fit=crop'
  ],
  category: 'フローラル',
  brand: 'Luxury Perfumes',
  rating: 4.8,
  reviewCount: 127,
  inStock: true,
  variants: [
    { id: '1-30ml', name: '30ml', price: 15000, inStock: true },
    { id: '1-50ml', name: '50ml', price: 22000, inStock: true },
    { id: '1-100ml', name: '100ml', price: 38000, inStock: false }
  ]
}

export default function ProductDetailPage({ params }: { params: { id: string } }) {
  const { addToCart } = useCart()
  const router = useRouter()
  
  const [selectedImage, setSelectedImage] = useState(0)
  const [selectedVariant, setSelectedVariant] = useState(dummyProduct.variants?.[0] || null)
  const [quantity, setQuantity] = useState(1)
  const [isAddingToCart, setIsAddingToCart] = useState(false)
  const [isWishlisted, setIsWishlisted] = useState(false)

  // カートに追加
  const handleAddToCart = async () => {
    if (!selectedVariant) return

    console.log('Adding to cart from product detail:', {
      id: selectedVariant.id,
      name: `${dummyProduct.name} (${selectedVariant.name})`,
      price: selectedVariant.price,
      image: dummyProduct.images[0],
      variant: selectedVariant.name
    });

    setIsAddingToCart(true)
    try {
      // カートに商品を追加
      addToCart({
        id: selectedVariant.id,
        name: `${dummyProduct.name} (${selectedVariant.name})`,
        price: selectedVariant.price,
        image: dummyProduct.images[0],
        variant: selectedVariant.name
      })

      console.log('Successfully added to cart!'); // デバッグログ

      // 成功メッセージを表示（後でトースト通知に変更）
      alert('カートに追加しました！')
      
      // カートページにリダイレクト
      router.push('/cart')
    } catch (error) {
      console.error('カートへの追加に失敗しました:', error)
      alert('カートへの追加に失敗しました')
    } finally {
      setIsAddingToCart(false)
    }
  }

  // お気に入りに追加
  const handleToggleWishlist = () => {
    setIsWishlisted(!isWishlisted)
    // 後でAPI呼び出しを追加
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* ナビゲーション */}
        <div className="mb-8">
          <Link 
            href="/products"
            className="inline-flex items-center text-primary hover:text-primary-600 transition-colors"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            商品一覧に戻る
          </Link>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* 商品画像 */}
          <div className="space-y-4">
            {/* メイン画像 */}
            <div className="aspect-square bg-white rounded-lg overflow-hidden shadow-sm">
              <img
                src={dummyProduct.images[selectedImage]}
                alt={dummyProduct.name}
                className="w-full h-full object-cover"
              />
            </div>
            
            {/* サムネイル画像 */}
            <div className="flex space-x-2">
              {dummyProduct.images.map((image, index) => (
                <button
                  key={index}
                  onClick={() => setSelectedImage(index)}
                  className={`w-20 h-20 rounded-lg overflow-hidden border-2 transition-colors ${
                    selectedImage === index 
                      ? 'border-primary' 
                      : 'border-gray-200 hover:border-gray-300'
                  }`}
                >
                  <img
                    src={image}
                    alt={`${dummyProduct.name} ${index + 1}`}
                    className="w-full h-full object-cover"
                  />
                </button>
              ))}
            </div>
          </div>

          {/* 商品情報 */}
          <div className="space-y-6">
            {/* ブランド・カテゴリ */}
            <div className="space-y-2">
              <p className="text-sm text-gray-500">{dummyProduct.brand}</p>
              <p className="text-sm text-gray-500">{dummyProduct.category}</p>
            </div>

            {/* 商品名 */}
            <h1 className="text-3xl font-bold text-gray-900">{dummyProduct.name}</h1>

            {/* 価格 */}
            <div className="flex items-center space-x-3">
              <span className="text-3xl font-bold text-primary">
                ¥{selectedVariant ? selectedVariant.price.toLocaleString() : dummyProduct.price.toLocaleString()}
              </span>
              {dummyProduct.originalPrice && (
                <span className="text-lg text-gray-500 line-through">
                  ¥{dummyProduct.originalPrice.toLocaleString()}
                </span>
              )}
            </div>

            {/* 評価 */}
            <div className="flex items-center space-x-2">
              <div className="flex items-center">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    className={`w-5 h-5 ${
                      i < Math.floor(dummyProduct.rating)
                        ? 'text-yellow-400 fill-current'
                        : 'text-gray-300'
                    }`}
                  />
                ))}
              </div>
              <span className="text-sm text-gray-600">
                {dummyProduct.rating} ({dummyProduct.reviewCount}件のレビュー)
              </span>
            </div>

            {/* 在庫状況 */}
            <div className="flex items-center space-x-2">
              <div className={`w-3 h-3 rounded-full ${
                dummyProduct.inStock ? 'bg-green-500' : 'bg-red-500'
              }`} />
              <span className={`text-sm ${
                dummyProduct.inStock ? 'text-green-600' : 'text-red-600'
              }`}>
                {dummyProduct.inStock ? '在庫あり' : '在庫切れ'}
              </span>
            </div>

            {/* バリエーション選択 */}
            {dummyProduct.variants && dummyProduct.variants.length > 0 && (
              <div className="space-y-3">
                <h3 className="text-lg font-semibold text-gray-900">サイズ</h3>
                <div className="flex space-x-3">
                  {dummyProduct.variants.map((variant) => (
                    <button
                      key={variant.id}
                      onClick={() => setSelectedVariant(variant)}
                      disabled={!variant.inStock}
                      className={`px-4 py-2 rounded-lg border-2 transition-colors ${
                        selectedVariant?.id === variant.id
                          ? 'border-primary bg-primary text-white'
                          : variant.inStock
                            ? 'border-gray-300 hover:border-primary hover:text-primary'
                            : 'border-gray-200 text-gray-400 cursor-not-allowed'
                      }`}
                    >
                      {variant.name}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* 数量選択 */}
            <div className="space-y-3">
              <h3 className="text-lg font-semibold text-gray-900">数量</h3>
              <div className="flex items-center space-x-3">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="w-10 h-10 rounded-lg border border-gray-300 flex items-center justify-center hover:bg-gray-50 transition-colors"
                >
                  -
                </button>
                <span className="w-16 text-center text-lg font-medium">
                  {quantity}
                </span>
                <button
                  onClick={() => setQuantity(quantity + 1)}
                  className="w-10 h-10 rounded-lg border border-gray-300 flex items-center justify-center hover:bg-gray-50 transition-colors"
                >
                  +
                </button>
              </div>
            </div>

            {/* アクションボタン */}
            <div className="flex space-x-4">
              <button
                onClick={handleAddToCart}
                disabled={!dummyProduct.inStock || !selectedVariant || isAddingToCart}
                className="flex-1 bg-primary text-white py-4 px-6 rounded-lg font-semibold hover:bg-primary-600 focus:ring-2 focus:ring-primary focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed transition-colors flex items-center justify-center space-x-2"
              >
                {isAddingToCart ? (
                  <>
                    <RefreshCw className="w-5 h-5 animate-spin" />
                    <span>追加中...</span>
                  </>
                ) : (
                  <>
                    <ShoppingCart className="w-5 h-5" />
                    <span>カートに追加</span>
                  </>
                )}
              </button>
              
              <button
                onClick={handleToggleWishlist}
                className={`w-14 h-14 rounded-lg border-2 flex items-center justify-center transition-colors ${
                  isWishlisted
                    ? 'border-red-300 bg-red-50 text-red-600'
                    : 'border-gray-300 hover:border-red-300 hover:text-red-600'
                }`}
              >
                <Heart className={`w-6 h-6 ${isWishlisted ? 'fill-current' : ''}`} />
              </button>
            </div>

            {/* 商品説明 */}
            <div className="space-y-4">
              <h3 className="text-lg font-semibold text-gray-900">商品説明</h3>
              <p className="text-gray-600 leading-relaxed">
                {dummyProduct.description}
              </p>
            </div>

            {/* 配送・保証情報 */}
            <div className="space-y-4 pt-6 border-t border-gray-200">
              <div className="flex items-center space-x-3">
                <Truck className="w-5 h-5 text-gray-400" />
                <span className="text-sm text-gray-600">全国送料無料</span>
              </div>
              <div className="flex items-center space-x-3">
                <Shield className="w-5 h-5 text-gray-400" />
                <span className="text-sm text-gray-600">30日間返品保証</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
