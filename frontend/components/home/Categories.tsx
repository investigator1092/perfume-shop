'use client';

import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

const categories = [
  {
    id: 1,
    name: 'Perfumes',
    description: 'Luxury fragrances for special occasions',
    image: '/api/placeholder/400/300',
    productCount: 150,
    slug: 'perfumes'
  },
  {
    id: 2,
    name: 'Colognes',
    description: 'Fresh and light everyday scents',
    image: '/api/placeholder/400/300',
    productCount: 120,
    slug: 'colognes'
  },
  {
    id: 3,
    name: 'Body Sprays',
    description: 'Light and affordable body fragrances',
    image: '/api/placeholder/400/300',
    productCount: 80,
    slug: 'body-sprays'
  },
  {
    id: 4,
    name: 'Room Fragrances',
    description: 'Transform your space with beautiful scents',
    image: '/api/placeholder/400/300',
    productCount: 60,
    slug: 'room-fragrances'
  }
];

export function Categories() {
  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="font-serif text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            カテゴリ別商品
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            お好みの香りや用途に合わせて、最適なカテゴリから商品をお選びください。
          </p>
        </div>

        {/* Categories Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {categories.map((category) => (
            <Link
              key={category.id}
              href={`/categories/${category.slug}`}
              className="group block"
            >
              <div className="bg-gray-50 rounded-lg p-6 hover:bg-gray-100 transition-colors duration-300">
                <div className="aspect-square bg-gradient-to-br from-gray-200 to-gray-300 rounded-lg mb-4 flex items-center justify-center">
                  <span className="text-gray-500 text-sm">カテゴリ画像</span>
                </div>
                
                <h3 className="text-xl font-semibold text-gray-900 mb-2 group-hover:text-primary transition-colors">
                  {category.name}
                </h3>
                
                <p className="text-gray-600 text-sm mb-3 line-clamp-2">
                  {category.description}
                </p>
                
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-500">
                    {category.productCount} 商品
                  </span>
                  <ArrowRight className="h-4 w-4 text-gray-400 group-hover:text-primary group-hover:translate-x-1 transition-all" />
                </div>
              </div>
            </Link>
          ))}
        </div>

        {/* View All Categories Button */}
        <div className="text-center">
          <Link
            href="/categories"
            className="btn btn-outline px-8 py-3 text-lg font-semibold hover:bg-primary hover:text-white transition-colors"
          >
            すべてのカテゴリを見る
          </Link>
        </div>
      </div>
    </section>
  );
}
