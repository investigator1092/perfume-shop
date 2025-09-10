export default function CompanyPage() {
  return (
    <main className="min-h-screen bg-white py-16">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-6">会社概要（モック）</h1>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <section className="space-y-2">
            <h2 className="text-xl font-semibold">基本情報</h2>
            <ul className="text-gray-700 space-y-1">
              <li>会社名: Perfume Shop Inc.（架空）</li>
              <li>所在地: 東京都千代田区丸の内1-1-1</li>
              <li>設立: 2024年</li>
              <li>代表者: 山田 太郎</li>
            </ul>
          </section>

          <section className="space-y-2">
            <h2 className="text-xl font-semibold">事業内容</h2>
            <ul className="text-gray-700 space-y-1 list-disc list-inside">
              <li>香水・フレグランスのEC販売</li>
              <li>セレクトブランドの企画・モック販売</li>
              <li>ギフト提案（モック）</li>
            </ul>
          </section>
        </div>

        <section className="mt-10">
          <h2 className="text-xl font-semibold mb-2">ミッション</h2>
          <p className="text-gray-700">
            匂いで日常に彩りを。誰もが気軽に自分らしい香りに出会える体験を提供します（本サイトはポートフォリオ用モック）。
          </p>
        </section>
      </div>
    </main>
  )
}


