'use client'

import { useState } from 'react'
import { useCart } from '@/hooks/useCart'
import { ShoppingCart, Heart, Star, Filter, Search, Grid, List } from 'lucide-react'
import Link from 'next/link'

// 商品データの型定義
interface Product {
  id: string
  name: string
  description: string
  price: number
  originalPrice?: number
  image: string
  category: string
  brand: string
  rating: number
  reviewCount: number
  inStock: boolean
}

// ダミー商品データ（後でAPIから取得）
const dummyProducts: Product[] = [
  {
    id: '1',
    name: 'エレガント ローズ パルファム',
    description: '上品で洗練された香りを持つ高級香水',
    price: 15000,
    originalPrice: 18000,
    image: 'https://images.unsplash.com/photo-1541643600914-78b084683601?w=300&h=300&fit=crop',
    category: 'フローラル',
    brand: 'Luxury Perfumes',
    rating: 4.8,
    reviewCount: 127,
    inStock: true
  },
  {
    id: '2',
    name: 'ミスティック ムスク オードトワレ',
    description: '神秘的で魅惑的な香り',
    price: 12000,
    image: 'https://images.unsplash.com/photo-1590736969955-71cc94901354?w=300&h=300&fit=crop',
    category: 'オリエンタル',
    brand: 'Mystic Scents',
    rating: 4.6,
    reviewCount: 89,
    inStock: true
  },
  {
    id: '3',
    name: 'フレッシュ シトラス コロン',
    description: '爽やかで清潔感のある香り',
    price: 8000,
    image: 'https://images.unsplash.com/photo-1587017539504-67cfbddac569?w=300&h=300&fit=crop',
    category: 'シトラス',
    brand: 'Fresh Fragrances',
    rating: 4.4,
    reviewCount: 156,
    inStock: false
  },
  {
    id: '4',
    name: 'ウォーム バニラ パルファム',
    description: '甘く温かみのある香り',
    price: 11000,
    image: 'https://images.unsplash.com/photo-1592945403244-b3faa261b742?w=300&h=300&fit=crop',
    category: 'オリエンタル',
    brand: 'Warm Scents',
    rating: 4.7,
    reviewCount: 203,
    inStock: true
  },
  {
    id: '5',
    name: 'エレガント ジャスミン オードトワレ',
    description: '優雅で上品な花の香り',
    price: 13500,
    image: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=300&h=300&fit=crop',
    category: 'フローラル',
    brand: 'Elegant Scents',
    rating: 4.9,
    reviewCount: 178,
    inStock: true
  },
  {
    id: '6',
    name: 'スパイシー サンダルウッド パルファム',
    description: 'スパイシーで深みのある香り',
    price: 16000,
    image: 'https://images.unsplash.com/photo-1582735689369-4fe89db7114c?w=300&h=300&fit=crop',
    category: 'ウッディ',
    brand: 'Spicy Fragrances',
    rating: 4.5,
    reviewCount: 92,
    inStock: true
  }
]

export default function ProductsPage() {
  const { addToCart } = useCart()
  
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid')
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('all')
  const [selectedBrand, setSelectedBrand] = useState('all')
  const [sortBy, setSortBy] = useState('name')

  // カートに追加
  const handleAddToCart = (product: Product) => {
    console.log('Adding to cart from product list:', product); // デバッグログ
    
    addToCart({
      id: product.id,
      name: product.name,
      price: product.price,
      image: product.image
    })
    
    console.log('Successfully called addToCart!'); // デバッグログ
    
    // 成功メッセージ（後でトースト通知に変更）
    alert(`${product.name}をカートに追加しました！`)
  }

  // 商品のフィルタリング
  const filteredProducts = dummyProducts.filter(product => {
    const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         product.description.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesCategory = selectedCategory === 'all' || product.category === selectedCategory
    const matchesBrand = selectedBrand === 'all' || product.brand === selectedBrand
    
    return matchesSearch && matchesCategory && matchesBrand
  })

  // 商品のソート
  const sortedProducts = [...filteredProducts].sort((a, b) => {
    switch (sortBy) {
      case 'price-low':
        return a.price - b.price
      case 'price-high':
        return b.price - a.price
      case 'rating':
        return b.rating - a.rating
      case 'name':
      default:
        return a.name.localeCompare(b.name)
    }
  })

  // ユニークなカテゴリとブランドを取得
  const categories = ['all', ...Array.from(new Set(dummyProducts.map(p => p.category)))]
  const brands = ['all', ...Array.from(new Set(dummyProducts.map(p => p.brand)))]

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* ヘッダー */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">商品一覧</h1>
          <p className="text-gray-600">
            {filteredProducts.length}件の商品が見つかりました
          </p>
        </div>

        {/* フィルターと検索 */}
        <div className="bg-white rounded-lg shadow-sm p-6 mb-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            {/* 検索 */}
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input
                type="text"
                placeholder="商品を検索..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
              />
            </div>

            {/* カテゴリフィルター */}
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
            >
              {categories.map(category => (
                <option key={category} value={category}>
                  {category === 'all' ? 'すべてのカテゴリ' : category}
                </option>
              ))}
            </select>

            {/* ブランドフィルター */}
            <select
              value={selectedBrand}
              onChange={(e) => setSelectedBrand(e.target.value)}
              className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
            >
              {brands.map(brand => (
                <option key={brand} value={brand}>
                  {brand === 'all' ? 'すべてのブランド' : brand}
                </option>
              ))}
            </select>

            {/* ソート */}
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
            >
              <option value="name">名前順</option>
              <option value="price-low">価格安い順</option>
              <option value="price-high">価格高い順</option>
              <option value="rating">評価順</option>
            </select>
          </div>
        </div>

        {/* ビューモード切り替え */}
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center space-x-2">
            <button
              onClick={() => setViewMode('grid')}
              className={`p-2 rounded-lg transition-colors ${
                viewMode === 'grid' 
                  ? 'bg-primary text-white' 
                  : 'bg-white text-gray-600 hover:bg-gray-50'
              }`}
            >
              <Grid className="w-5 h-5" />
            </button>
            <button
              onClick={() => setViewMode('list')}
              className={`p-2 rounded-lg transition-colors ${
                viewMode === 'list' 
                  ? 'bg-primary text-white' 
                  : 'bg-white text-gray-600 hover:bg-gray-50'
              }`}
            >
              <List className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* 商品グリッド */}
        {viewMode === 'grid' ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {sortedProducts.map((product) => (
              <div key={product.id} className="bg-white rounded-lg shadow-sm overflow-hidden hover:shadow-md transition-shadow">
                {/* 商品画像 */}
                <Link href={`/products/${product.id}`}>
                  <div className="aspect-square bg-gray-100">
                    <img
                      src={product.image}
                      alt={product.name}
                      className="w-full h-full object-cover hover:scale-105 transition-transform duration-200"
                    />
                  </div>
                </Link>

                {/* 商品情報 */}
                <div className="p-4">
                  <div className="mb-2">
                    <p className="text-sm text-gray-500">{product.brand}</p>
                    <Link 
                      href={`/products/${product.id}`}
                      className="text-lg font-semibold text-gray-900 hover:text-primary transition-colors line-clamp-2"
                    >
                      {product.name}
                    </Link>
                  </div>

                  {/* 評価 */}
                  <div className="flex items-center space-x-1 mb-3">
                    <div className="flex items-center">
                      {[...Array(5)].map((_, i) => (
                        <Star
                          key={i}
                          className={`w-4 h-4 ${
                            i < Math.floor(product.rating)
                              ? 'text-yellow-400 fill-current'
                              : 'text-gray-300'
                          }`}
                        />
                      ))}
                    </div>
                    <span className="text-sm text-gray-600 ml-1">
                      ({product.reviewCount})
                    </span>
                  </div>

                  {/* 価格 */}
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center space-x-2">
                      <span className="text-lg font-bold text-primary">
                        ¥{product.price.toLocaleString()}
                      </span>
                      {product.originalPrice && (
                        <span className="text-sm text-gray-500 line-through">
                          ¥{product.originalPrice.toLocaleString()}
                        </span>
                      )}
                    </div>
                    <span className={`text-sm px-2 py-1 rounded-full ${
                      product.inStock 
                        ? 'bg-green-100 text-green-800' 
                        : 'bg-red-100 text-red-800'
                    }`}>
                      {product.inStock ? '在庫あり' : '在庫切れ'}
                    </span>
                  </div>

                  {/* アクションボタン */}
                  <div className="flex space-x-2">
                    <button
                      onClick={() => handleAddToCart(product)}
                      disabled={!product.inStock}
                      className="flex-1 bg-primary text-white py-2 px-4 rounded-lg font-medium hover:bg-primary-600 focus:ring-2 focus:ring-primary focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed transition-colors flex items-center justify-center space-x-2"
                    >
                      <ShoppingCart className="w-4 h-4" />
                      <span>カートに追加</span>
                    </button>
                    <button className="p-2 text-gray-400 hover:text-red-600 transition-colors border border-gray-300 rounded-lg hover:border-red-300">
                      <Heart className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          /* リストビュー */
          <div className="space-y-4">
            {sortedProducts.map((product) => (
              <div key={product.id} className="bg-white rounded-lg shadow-sm p-6">
                <div className="flex items-center space-x-6">
                  {/* 商品画像 */}
                  <Link href={`/products/${product.id}`}>
                    <div className="w-24 h-24 bg-gray-100 rounded-lg overflow-hidden">
                      <img
                        src={product.image}
                        alt={product.name}
                        className="w-full h-full object-cover"
                      />
                    </div>
                  </Link>

                  {/* 商品情報 */}
                  <div className="flex-1">
                    <div className="mb-2">
                      <p className="text-sm text-gray-500">{product.brand}</p>
                      <Link 
                        href={`/products/${product.id}`}
                        className="text-xl font-semibold text-gray-900 hover:text-primary transition-colors"
                      >
                        {product.name}
                      </Link>
                      <p className="text-gray-600 mt-1 line-clamp-2">{product.description}</p>
                    </div>

                    {/* 評価 */}
                    <div className="flex items-center space-x-1 mb-3">
                      <div className="flex items-center">
                        {[...Array(5)].map((_, i) => (
                          <Star
                            key={i}
                            className={`w-4 h-4 ${
                              i < Math.floor(product.rating)
                                ? 'text-yellow-400 fill-current'
                                : 'text-gray-300'
                            }`}
                          />
                        ))}
                      </div>
                      <span className="text-sm text-gray-600 ml-1">
                        {product.rating} ({product.reviewCount}件のレビュー)
                      </span>
                    </div>

                    {/* 価格と在庫 */}
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-3">
                        <span className="text-2xl font-bold text-primary">
                          ¥{product.price.toLocaleString()}
                        </span>
                        {product.originalPrice && (
                          <span className="text-lg text-gray-500 line-through">
                            ¥{product.originalPrice.toLocaleString()}
                          </span>
                        )}
                        <span className={`text-sm px-3 py-1 rounded-full ${
                          product.inStock 
                            ? 'bg-green-100 text-green-800' 
                            : 'bg-red-100 text-red-800'
                        }`}>
                          {product.inStock ? '在庫あり' : '在庫切れ'}
                        </span>
                      </div>

                      {/* アクションボタン */}
                      <div className="flex space-x-2">
                        <button
                          onClick={() => handleAddToCart(product)}
                          disabled={!product.inStock}
                          className="bg-primary text-white py-2 px-6 rounded-lg font-medium hover:bg-primary-600 focus:ring-2 focus:ring-primary focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed transition-colors flex items-center space-x-2"
                        >
                          <ShoppingCart className="w-4 h-4" />
                          <span>カートに追加</span>
                        </button>
                        <button className="p-2 text-gray-400 hover:text-red-600 transition-colors border border-gray-300 rounded-lg hover:border-red-300">
                          <Heart className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* 商品が見つからない場合 */}
        {sortedProducts.length === 0 && (
          <div className="text-center py-12">
            <p className="text-gray-500 text-lg">商品が見つかりませんでした</p>
            <p className="text-gray-400 mt-2">検索条件を変更してお試しください</p>
          </div>
        )}
      </div>
    </div>
  )
}
