import { Hero } from '@/components/home/Hero'
import { FeaturedProducts } from '@/components/home/FeaturedProducts'
import { Categories } from '@/components/home/Categories'
import { Newsletter } from '@/components/home/Newsletter'

export default function HomePage() {
  return (
    <div className="min-h-screen">
      {/* ヒーローセクション */}
      <Hero />
      
      {/* おすすめ商品セクション */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              おすすめ商品
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              厳選された高級香水コレクションから、あなたにぴったりの香りを見つけてください
            </p>
          </div>
          <FeaturedProducts />
        </div>
      </section>

      {/* カテゴリセクション */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              カテゴリから探す
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              香りのタイプやブランドから、お好みの香水を簡単に見つけることができます
            </p>
          </div>
          <Categories />
        </div>
      </section>

      {/* ニュースレターセクション */}
      <section className="py-16 bg-primary">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Newsletter />
        </div>
      </section>

      {/* ブランドストーリーセクション */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-6">
                私たちのストーリー
              </h2>
              <p className="text-lg text-gray-600 mb-6">
                1985年の創業以来、私たちは世界中から厳選された最高品質の香水をお客様にお届けしてまいりました。
                香りは記憶と感情を呼び起こす特別な力を持っています。
              </p>
              <p className="text-lg text-gray-600 mb-8">
                私たちの使命は、お客様一人ひとりにぴったりの香りを見つけていただくこと。
                専門のスタッフが丁寧にカウンセリングを行い、あなただけの特別な香りをご提案いたします。
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <a
                  href="/company"
                  className="inline-flex items-center justify-center px-6 py-3 border border-transparent text-base font-medium rounded-md text-white bg-primary hover:bg-primary-600 transition-colors"
                >
                  会社概要を見る
                </a>
                <a
                  href="/products"
                  className="inline-flex items-center justify-center px-6 py-3 border border-gray-300 text-base font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 transition-colors"
                >
                  商品一覧を見る
                </a>
              </div>
            </div>
            <div className="relative">
              <div className="aspect-w-4 aspect-h-3">
                <div className="bg-gradient-to-br from-primary-100 to-primary-200 rounded-lg p-8 flex items-center justify-center">
                  <div className="text-center">
                    <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mx-auto mb-4">
                      <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                      </svg>
                    </div>
                    <h3 className="text-xl font-semibold text-gray-900 mb-2">
                      香りへの情熱
                    </h3>
                    <p className="text-gray-600">
                      創業以来、香りの美しさと力に魅了され続けています
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* サービス特徴セクション */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              私たちのサービス
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              お客様に最高の体験を提供するためのサービスをご用意しています
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">
                品質保証
              </h3>
              <p className="text-gray-600">
                すべての商品は正規品であり、品質を保証いたします
              </p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">
                迅速配送
              </h3>
              <p className="text-gray-600">
                ご注文いただいた商品は迅速にお届けいたします
              </p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M18.364 5.636l-3.536 3.536m0 5.656l3.536 3.536M9.172 9.172L5.636 5.636m3.536 9.192L5.636 18.364M12 2.25a9.75 9.75 0 100 19.5 9.75 9.75 0 000-19.5z" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">
                専門カウンセリング
              </h3>
              <p className="text-gray-600">
                香りの専門家がお客様にぴったりの香りをご提案
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
