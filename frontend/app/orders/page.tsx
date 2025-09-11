export default function OrdersPage() {
  return (
    <main className="py-16 bg-white min-h-screen">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-8">注文履歴（モック）</h1>
        
        <div className="bg-white rounded-lg shadow-sm p-8">
          <div className="text-center py-12">
            <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <svg className="w-8 h-8 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
            </div>
            <h2 className="text-xl font-semibold text-gray-900 mb-2">注文履歴はありません</h2>
            <p className="text-gray-600 mb-6">まだ注文履歴がありません。商品を購入すると、ここに表示されます。</p>
            
            <div className="space-y-3">
              <a
                href="/products"
                className="inline-block bg-primary text-white py-3 px-6 rounded-lg font-medium hover:bg-primary-600 transition-colors"
              >
                商品を見る
              </a>
              <br />
              <a
                href="/"
                className="inline-block bg-gray-500 text-white py-3 px-6 rounded-lg font-medium hover:bg-gray-600 transition-colors"
              >
                ホームに戻る
              </a>
            </div>
          </div>
        </div>
      </div>
    </main>
  )
}
