'use client'
import Link from 'next/link'
import { useEffect, useMemo, useRef, useState } from 'react'
import { useRouter } from 'next/navigation'
import { useCart } from '@/hooks/useCart'

export default function CheckoutSuccessPage() {
  const router = useRouter()
  const { clearCart } = useCart()
  const [showConfetti, setShowConfetti] = useState(true)
  const [autoRedirectDisabled, setAutoRedirectDisabled] = useState(false)
  const autoRef = useRef(false)

  // 簡易的な注文番号を生成（表示専用）
  const orderNo = useMemo(() => {
    const d = new Date()
    const y = d.getFullYear().toString().slice(-2)
    const m = String(d.getMonth() + 1).padStart(2, '0')
    const day = String(d.getDate()).padStart(2, '0')
    // 固定のサフィックスを使用してハイドレーションエラーを回避
    return `PS-${y}${m}${day}-ORDER`
  }, [])

  // autoRedirectDisabled の最新値を参照できるように同期
  useEffect(() => {
    autoRef.current = autoRedirectDisabled
  }, [autoRedirectDisabled])

  // 初回マウント時のみ副作用を実行（関数参照の変化による再実行ループを回避）
  useEffect(() => {
    // カートをクリア
    clearCart()

    // 5秒後にホームページにリダイレクト（自動リダイレクトが無効でない場合のみ）
    const timer = setTimeout(() => {
      if (!autoRef.current) {
        router.push('/')
      }
    }, 5000)

    // コンフェッティは数秒で止める
    const stop = setTimeout(() => setShowConfetti(false), 2500)
    return () => {
      clearTimeout(timer)
      clearTimeout(stop)
    }
    // 注意: clearCart や router への参照変化で再実行しない
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="relative bg-white rounded-lg shadow-sm p-8 overflow-hidden">
          {/* 簡易コンフェッティ（絵文字） */}
          {showConfetti && (
            <div className="pointer-events-none absolute inset-0 animate-pulse opacity-90">
              <div className="absolute -top-4 left-4 text-2xl">🎉</div>
              <div className="absolute top-6 right-6 text-2xl">🎊</div>
              <div className="absolute bottom-8 left-12 text-2xl">✨</div>
              <div className="absolute bottom-4 right-10 text-2xl">🎉</div>
            </div>
          )}
          {/* 成功アイコン */}
          <div className="mx-auto flex items-center justify-center h-16 w-16 rounded-full bg-green-100 mb-6">
            <svg className="h-8 w-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
            </svg>
          </div>

          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            ご注文ありがとうございます！
          </h1>
          <p className="text-gray-600 mb-6">注文番号: <span className="font-mono">{orderNo}</span></p>
          
          <p className="text-lg text-gray-600 mb-8">ご注文の処理が完了しました。確認メール（モック）をご確認ください。</p>

          <div className="bg-gray-50 rounded-lg p-6 mb-8">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">次のステップ</h2>
            <div className="space-y-3 text-left">
              <div className="flex items-center space-x-3">
                <div className="w-6 h-6 bg-blue-500 text-white rounded-full flex items-center justify-center text-sm font-bold">1</div>
                <span className="text-gray-700">確認メールの受信（数分以内）</span>
              </div>
              <div className="flex items-center space-x-3">
                <div className="w-6 h-6 bg-blue-500 text-white rounded-full flex items-center justify-center text-sm font-bold">2</div>
                <span className="text-gray-700">商品の準備・発送（1-2営業日）</span>
              </div>
              <div className="flex items-center space-x-3">
                <div className="w-6 h-6 bg-blue-500 text-white rounded-full flex items-center justify-center text-sm font-bold">3</div>
                <span className="text-gray-700">配送状況の追跡（発送後）</span>
              </div>
            </div>
          </div>

          <div className="space-y-4">
            <button
              type="button"
              onClick={(e) => {
                e.preventDefault()
                e.stopPropagation()
                console.log('ホームページボタンクリック - イベント発火')
                setAutoRedirectDisabled(true)
                router.push('/')
              }}
              className="inline-block w-full bg-primary text-white py-3 px-6 rounded-lg font-medium hover:bg-primary-600 transition-colors cursor-pointer"
              style={{ pointerEvents: 'auto' }}
            >
              ホームページに戻る
            </button>
            
            <button
              type="button"
              onClick={() => {
                console.log('商品一覧ボタンクリック')
                setAutoRedirectDisabled(true)
                router.push('/products')
              }}
              className="inline-block w-full bg-gray-500 text-white py-3 px-6 rounded-lg font-medium hover:bg-gray-600 transition-colors"
            >
              他の商品を見る
            </button>
            <button
              type="button"
              onClick={() => {
                console.log('注文履歴ボタンクリック')
                setAutoRedirectDisabled(true)
                router.push('/orders')
              }}
              className="inline-block w-full bg-white border border-gray-300 text-gray-700 py-3 px-6 rounded-lg font-medium hover:bg-gray-50 transition-colors"
            >
              注文履歴（モック）を見る
            </button>
          </div>

          <p className="text-sm text-gray-500 mt-6">
            {autoRedirectDisabled ? '自動リダイレクトを無効にしました' : '5秒後に自動的にホームページに移動します'}
          </p>
        </div>
      </div>
    </div>
  )
}
