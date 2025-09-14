import Link from 'next/link'
import { supabase } from '../lib/supabaseClient'

export const revalidate = 60

type ProductRow = {
  id: number
  name: string
  slug: string
  description: string | null
  price: number
  image_url: string | null
}

async function fetchAllProducts() {
  const { data, error } = await supabase
    .from('products')
    .select('id, name, slug, description, price, image_url')
    .order('name', { ascending: true })
  
  if (error) throw error
  return (data ?? []) as ProductRow[]
}

export default async function ProductsPage() {
  const products = await fetchAllProducts()

  return (
    <main className="py-16 bg-white min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-10">
          <h1 className="font-serif text-3xl md:text-4xl font-bold text-gray-900 mb-3">商品一覧</h1>
          <p className="text-gray-600">すべての商品をご覧いただけます。</p>
        </div>

        {products.length === 0 ? (
          <p className="text-gray-600">商品が登録されていません。</p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {products.map((product) => (
              <Link
                key={product.id}
                href={`/products/${product.slug}`}
                className="group block rounded-lg border border-gray-200 hover:border-primary/40 transition-colors bg-white overflow-hidden"
              >
                <div className="aspect-[4/3] w-full bg-gradient-to-br from-gray-200 to-gray-300 flex items-center justify-center">
                  {product.image_url ? (
                    <img src={product.image_url} alt={product.name} className="w-full h-full object-cover" />
                  ) : (
                    <span className="text-gray-500 text-sm">商品画像</span>
                  )}
                </div>
                <div className="p-4">
                  <h2 className="text-lg font-semibold text-gray-900 group-hover:text-primary mb-1">{product.name}</h2>
                  {product.description && <p className="text-sm text-gray-600 line-clamp-2 mb-3">{product.description}</p>}
                  <p className="font-medium text-primary">¥{product.price.toLocaleString()}</p>
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </main>
  )
}