'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Search, ShoppingCart, User, Menu, X, Heart } from 'lucide-react';
import { useAuth } from '@/hooks/useAuth';
import { useCart } from '@/hooks/useCart';

export function Header() {
  const router = useRouter();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const { user, signOut, loading } = useAuth();
  const { getCartItemsCount } = useCart();
  
  // カート内のアイテム数を取得
  const cartItemsCount = getCartItemsCount();

  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <header className="bg-white shadow-sm border-b sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16 px-2 sm:px-0">
          {/* Logo */}
          <div className="flex-shrink-0">
            <Link href="/" className="flex items-center">
              <span className="font-serif text-lg sm:text-2xl font-bold text-primary">
                Perfume Shop
              </span>
            </Link>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex space-x-8">
            <button
              onClick={() => router.push('/products')}
              className="text-gray-700 hover:text-primary transition-colors cursor-pointer"
            >
              商品一覧
            </button>
            <button
              onClick={() => router.push('/categories')}
              className="text-gray-700 hover:text-primary transition-colors cursor-pointer"
            >
              カテゴリ
            </button>
            <button
              onClick={() => router.push('/company')}
              className="text-gray-700 hover:text-primary transition-colors cursor-pointer"
            >
              会社概要
            </button>
          </nav>

          {/* Right side actions */}
          <div className="flex items-center space-x-2 sm:space-x-4">
            {/* Search removed */}

            {/* Wishlist - Hidden on mobile to save space */}
            <button
              onClick={() => router.push('/wishlist')}
              className="hidden sm:block p-2 text-gray-700 hover:text-primary transition-colors relative cursor-pointer"
            >
              <Heart className="h-5 w-5" />
            </button>

            {/* Cart */}
            <button
              onClick={() => router.push('/cart')}
              className="p-2 text-gray-700 hover:text-primary transition-colors relative cursor-pointer"
            >
              <ShoppingCart className="h-5 w-5" />
              {cartItemsCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-primary text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
                  {cartItemsCount}
                </span>
              )}
            </button>

            {/* User menu */}
            {!mounted ? (
              // SSR/初回クライアント描画で同一マークアップを出すためのプレースホルダ
              <button
                className="btn btn-primary cursor-pointer"
                aria-hidden="true"
                tabIndex={-1}
              >
                ログイン
              </button>
            ) : loading ? (
              <div className="p-2 text-gray-400">
                <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-primary"></div>
              </div>
            ) : user ? (
              <div className="relative group">
                <button className="p-2 text-gray-700 hover:text-primary transition-colors">
                  <User className="h-5 w-5" />
                </button>
                <div className="absolute right-0 mt-2 w-48 bg-white rounded-md shadow-lg py-1 z-50 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200">
                  <button
                    onClick={() => router.push('/profile')}
                    className="block w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 cursor-pointer"
                  >
                    プロフィール
                  </button>
                  <button
                    onClick={() => router.push('/orders')}
                    className="block w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 cursor-pointer"
                  >
                    注文履歴
                  </button>
                  <button
                    onClick={signOut}
                    className="block w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 cursor-pointer"
                  >
                    ログアウト
                  </button>
                </div>
              </div>
            ) : (
              <button
                onClick={() => router.push('/auth')}
                className="btn btn-primary cursor-pointer text-sm px-3 py-1 sm:px-4 sm:py-2"
              >
                ログイン
              </button>
            )}

            {/* Mobile menu button */}
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="md:hidden p-2 text-gray-700 hover:text-primary transition-colors"
            >
              {isMenuOpen ? (
                <X className="h-6 w-6" />
              ) : (
                <Menu className="h-6 w-6" />
              )}
            </button>
          </div>
        </div>

        {/* Search bar removed */}

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden pb-4 border-t border-gray-200">
            <nav className="flex flex-col space-y-2 pt-4">
              <button
                onClick={() => {
                  setIsMenuOpen(false)
                  router.push('/products')
                }}
                className="text-gray-700 hover:text-primary transition-colors px-4 py-2 text-left cursor-pointer"
              >
                商品一覧
              </button>
              <button
                onClick={() => {
                  setIsMenuOpen(false)
                  router.push('/categories')
                }}
                className="text-gray-700 hover:text-primary transition-colors px-4 py-2 text-left cursor-pointer"
              >
                カテゴリ
              </button>
              <button
                onClick={() => {
                  setIsMenuOpen(false)
                  router.push('/company')
                }}
                className="text-gray-700 hover:text-primary transition-colors px-4 py-2 text-left cursor-pointer"
              >
                会社概要
              </button>
              <button
                onClick={() => {
                  setIsMenuOpen(false)
                  router.push('/wishlist')
                }}
                className="text-gray-700 hover:text-primary transition-colors px-4 py-2 text-left cursor-pointer"
              >
                ウィッシュリスト
              </button>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
}
