'use client'

import { useEffect, useState } from 'react'
import { useCart } from '@/hooks/useCart'
import { useRouter } from 'next/navigation'
import { ArrowLeft, ShoppingCart, Heart, Star, Truck, Shield, RefreshCw } from 'lucide-react'
import Link from 'next/link'
import { supabase } from '../../lib/supabaseClient'

// 商品データの型定義
interface ProductRow {
  id: number
  name: string
  slug: string
  description: string | null
  price: number
  image_url: string | null
}

async function fetchProductBySlugOrId(identifier: string) {
  // まずslugで検索
  let { data, error } = await supabase
    .from('products')
    .select('id, name, slug, description, price, image_url')
    .eq('slug', identifier)
    .maybeSingle()
  if (error) throw error
  if (data) return data as ProductRow

  // 見つからなければ数値IDで検索
  const asNumber = Number(identifier)
  if (!Number.isNaN(asNumber)) {
    const { data: byId, error: err2 } = await supabase
      .from('products')
      .select('id, name, slug, description, price, image_url')
      .eq('id', asNumber)
      .maybeSingle()
    if (err2) throw err2
    return (byId as ProductRow) || null
  }
  return null
}

export default function ProductDetailPage({ params }: { params: { id: string } }) {
  const { addToCart } = useCart()
  const router = useRouter()
  const [product, setProduct] = useState<ProductRow | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  
  const [selectedImage, setSelectedImage] = useState(0)
  const [selectedVariant, setSelectedVariant] = useState<{ id: string; name: string; price: number } | null>(null)
  const [quantity, setQuantity] = useState(1)
  const [isAddingToCart, setIsAddingToCart] = useState(false)
  const [isWishlisted, setIsWishlisted] = useState(false)

  useEffect(() => {
    const run = async () => {
      try {
        const p = await fetchProductBySlugOrId(params.id)
        setProduct(p)
      } catch (e: any) {
        setError(e?.message ?? '商品取得に失敗しました')
      } finally {
        setLoading(false)
      }
    }
    run()
  }, [params.id])

  // カートに追加
  const handleAddToCart = async () => {
    if (!product) return

    setIsAddingToCart(true)
    try {
      // カートに商品を追加
      addToCart({
        id: String(product.id),
        name: product.name,
        price: product.price,
        image: product.image_url || '',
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
        {loading && <p className="text-gray-600">読み込み中...</p>}
        {error && <p className="text-red-600">{error}</p>}
        {!loading && !product && !error && <p className="text-gray-600">商品が見つかりませんでした。</p>}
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
            <div className="aspect-square bg-white rounded-lg overflow-hidden shadow-sm flex items-center justify-center">
              {product?.image_url ? (
                <img src={product.image_url} alt={product.name} className="w-full h-full object-cover" />
              ) : (
                <span className="text-gray-500 text-sm">商品画像</span>
              )}
            </div>
            
            {/* サムネイル画像 */}
            <div className="flex space-x-2">
              {/* サムネイルは省略（単一画像想定） */}
            </div>
          </div>

          {/* 商品情報 */}
          <div className="space-y-6">
            {/* カテゴリ/ブランド表記はモックのため省略 */}

            {/* 商品名 */}
            <h1 className="text-3xl font-bold text-gray-900">{product?.name ?? ''}</h1>

            {/* 価格 */}
            <div className="flex items-center space-x-3">
              <span className="text-3xl font-bold text-primary">
                ¥{product ? product.price.toLocaleString() : '0'}
              </span>
            </div>

            {/* 評価はモック省略 */}

            {/* 在庫状況はモック省略 */}

            {/* バリエーションはモック省略 */}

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
                disabled={!product || isAddingToCart}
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
                {product?.description ?? ''}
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
