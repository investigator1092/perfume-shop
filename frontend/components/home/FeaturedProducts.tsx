'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Heart, Star, ShoppingCart } from 'lucide-react';

// 仮の商品データ
const featuredProducts = [
  {
    id: 1,
    name: 'Chanel N°5 Eau de Parfum',
    brand: 'Chanel',
    price: 45000,
    originalPrice: 50000,
    rating: 4.8,
    reviewCount: 1247,
    image: '/api/placeholder/300/400',
    isNew: true,
    isSale: false,
  },
  {
    id: 2,
    name: 'Dior J\'adore Eau de Parfum',
    brand: 'Dior',
    price: 38000,
    originalPrice: 42000,
    rating: 4.7,
    reviewCount: 892,
    image: '/api/placeholder/300/400',
    isNew: false,
    isSale: true,
  },
  {
    id: 3,
    name: 'Jo Malone London Wood Sage & Sea Salt',
    brand: 'Jo Malone London',
    price: 28000,
    originalPrice: 28000,
    rating: 4.9,
    reviewCount: 1563,
    image: '/api/placeholder/300/400',
    isNew: false,
    isSale: false,
  },
  {
    id: 4,
    name: 'Tom Ford Black Orchid',
    brand: 'Tom Ford',
    price: 52000,
    originalPrice: 58000,
    rating: 4.6,
    reviewCount: 734,
    image: '/api/placeholder/300/400',
    isNew: false,
    isSale: true,
  },
];

export function FeaturedProducts() {
  const [wishlist, setWishlist] = useState<number[]>([]);

  const toggleWishlist = (productId: number) => {
    setWishlist(prev => 
      prev.includes(productId) 
        ? prev.filter(id => id !== productId)
        : [...prev, productId]
    );
  };

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('ja-JP', {
      style: 'currency',
      currency: 'JPY',
    }).format(price);
  };

  return (
    <section className="py-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="font-serif text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            おすすめ商品
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            世界中から厳選された最高品質の香水とフレグランス。
            あなたの特別な瞬間に寄り添う香りをお届けします。
          </p>
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {featuredProducts.map((product) => (
            <div
              key={product.id}
              className="bg-white rounded-lg shadow-sm hover:shadow-md transition-shadow duration-300 group"
            >
              {/* Product Image */}
              <div className="relative aspect-[3/4] overflow-hidden rounded-t-lg">
                <div className="w-full h-full bg-gradient-to-br from-gray-200 to-gray-300 flex items-center justify-center">
                  <span className="text-gray-500 text-sm">商品画像</span>
                </div>
                
                {/* Badges */}
                <div className="absolute top-3 left-3 flex flex-col gap-2">
                  {product.isNew && (
                    <span className="bg-blue-500 text-white text-xs px-2 py-1 rounded-full">
                      NEW
                    </span>
                  )}
                  {product.isSale && (
                    <span className="bg-red-500 text-white text-xs px-2 py-1 rounded-full">
                      SALE
                    </span>
                  )}
                </div>

                {/* Wishlist Button */}
                <button
                  onClick={() => toggleWishlist(product.id)}
                  className={`absolute top-3 right-3 p-2 rounded-full transition-all duration-200 ${
                    wishlist.includes(product.id)
                      ? 'bg-red-500 text-white'
                      : 'bg-white/80 text-gray-600 hover:bg-white'
                  }`}
                >
                  <Heart 
                    className={`h-4 w-4 ${
                      wishlist.includes(product.id) ? 'fill-current' : ''
                    }`} 
                  />
                </button>

                {/* Quick Add to Cart */}
                <div className="absolute bottom-3 left-1/2 transform -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                  <button className="bg-primary-600 text-white px-4 py-2 rounded-full text-sm font-medium hover:bg-primary-700 transition-colors flex items-center space-x-2">
                    <ShoppingCart className="h-4 w-4" />
                    <span>カートに追加</span>
                  </button>
                </div>
              </div>

              {/* Product Info */}
              <div className="p-4">
                <div className="text-sm text-gray-500 mb-1">{product.brand}</div>
                <h3 className="font-medium text-gray-900 mb-2 line-clamp-2">
                  {product.name}
                </h3>
                
                {/* Rating */}
                <div className="flex items-center space-x-1 mb-3">
                  <div className="flex space-x-0.5">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        className={`h-3 w-3 ${
                          i < Math.floor(product.rating)
                            ? 'fill-yellow-400 text-yellow-400'
                            : 'text-gray-300'
                        }`}
                      />
                    ))}
                  </div>
                  <span className="text-xs text-gray-500 ml-1">
                    ({product.reviewCount})
                  </span>
                </div>

                {/* Price */}
                <div className="flex items-center space-x-2 mb-3">
                  <span className="text-lg font-bold text-gray-900">
                    {formatPrice(product.price)}
                  </span>
                  {product.originalPrice > product.price && (
                    <span className="text-sm text-gray-500 line-through">
                      {formatPrice(product.originalPrice)}
                    </span>
                  )}
                </div>

                {/* View Details Button */}
                <Link
                  href={`/products/${product.id}`}
                  className="block w-full text-center bg-gray-100 text-gray-700 py-2 rounded-md hover:bg-gray-200 transition-colors text-sm font-medium"
                >
                  詳細を見る
                </Link>
              </div>
            </div>
          ))}
        </div>

        {/* View All Button */}
        <div className="text-center">
          <Link
            href="/products"
            className="btn btn-primary px-8 py-3 text-lg font-semibold"
          >
            すべての商品を見る
          </Link>
        </div>
      </div>
    </section>
  );
}
