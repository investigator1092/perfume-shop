import Link from 'next/link'
import { supabase } from '../../lib/supabaseClient'

export const revalidate = 60

type ProductRow = {
  id: number
  name: string
  slug: string
  description: string | null
  price: number
  image_url: string | null
}

export default async function CategoryDetailPage({ params }: { params: { slug: string } }) {
  // カテゴリ取得
  const { data: cat, error: catErr } = await supabase
    .from('categories')
    .select('id, name, slug, description')
    .eq('slug', params.slug)
    .maybeSingle()

  if (catErr) {
    return (
      <main className="py-16 min-h-screen">
        <div className="max-w-3xl mx-auto px-4">
          <p className="text-red-600">カテゴリ取得に失敗: {catErr.message}</p>
        </div>
      </main>
    )
  }

  if (!cat) {
    return (
      <main className="py-16 min-h-screen">
        <div className="max-w-3xl mx-auto px-4">
          <h1 className="text-2xl font-bold">カテゴリが見つかりません</h1>
          <Link href="/categories" className="text-primary underline">カテゴリ一覧に戻る</Link>
        </div>
      </main>
    )
  }

  // 商品取得
  const { data: products, error: prodErr } = await supabase
    .from('products')
    .select('id, name, slug, description, price, image_url')
    .eq('category_id', cat.id)
    .order('name', { ascending: true })

  if (prodErr) {
    return (
      <main className="py-16 min-h-screen">
        <div className="max-w-3xl mx-auto px-4">
          <p className="text-red-600">商品取得に失敗: {prodErr.message}</p>
        </div>
      </main>
    )
  }

  return (
    <main className="py-16 bg-white min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-10">
          <Link href="/categories" className="text-primary underline">カテゴリ一覧へ</Link>
          <h1 className="font-serif text-3xl md:text-4xl font-bold text-gray-900 mb-3">{cat.name}</h1>
          {cat.description && <p className="text-gray-600">{cat.description}</p>}
        </div>

        {(!products || products.length === 0) ? (
          <p className="text-gray-600">このカテゴリにはまだ商品がありません。</p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {products.map((p: ProductRow) => (
              <Link key={p.id} href={`/products/${p.slug}`} className="rounded-lg border border-gray-200 bg-white overflow-hidden block hover:border-primary/40 transition-colors">
                <div className="aspect-[4/3] w-full bg-gradient-to-br from-gray-200 to-gray-300 flex items-center justify-center">
                  <span className="text-gray-500 text-sm">商品画像</span>
                </div>
                <div className="p-4">
                  <h2 className="text-lg font-semibold text-gray-900">{p.name}</h2>
                  {p.description && <p className="text-sm text-gray-600 line-clamp-2 mt-1">{p.description}</p>}
                  <p className="mt-2 font-medium">¥{p.price.toLocaleString()}</p>
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </main>
  )
}


