'use client'
import { useState } from 'react'
import Link from 'next/link'
import { ArrowLeft, Database, Trash2, CheckCircle2 } from 'lucide-react'
import { supabase } from '../../lib/supabaseClient'

type Category = { id?: number; name: string; slug: string; description?: string }
type Product = { id?: number; name: string; slug: string; description?: string; price: number; image_url?: string; category_slug: string }

const sampleCategories: Category[] = [
  { name: 'Perfumes', slug: 'perfumes', description: 'Luxury fragrances for special occasions' },
  { name: 'Colognes', slug: 'colognes', description: 'Fresh and light everyday scents' },
  { name: 'Body Sprays', slug: 'body-sprays', description: 'Light and affordable body fragrances' },
  { name: 'Room Fragrances', slug: 'room-fragrances', description: 'Transform your space with beautiful scents' }
]

const sampleProducts: Product[] = [
  { name: 'Noir Essence', slug: 'noir-essence', description: 'Deep and elegant notes', price: 12000, image_url: '', category_slug: 'perfumes' },
  { name: 'Citrus Breeze', slug: 'citrus-breeze', description: 'Fresh citrus everyday cologne', price: 6800, image_url: '', category_slug: 'colognes' },
  { name: 'Soft Mist', slug: 'soft-mist', description: 'Light body spray for daily use', price: 1800, image_url: '', category_slug: 'body-sprays' },
  { name: 'Room Calm', slug: 'room-calm', description: 'Relaxing room fragrance', price: 3200, image_url: '', category_slug: 'room-fragrances' }
]

export default function SetupCatalogPage() {
  const [message, setMessage] = useState('')
  const [isLoading, setIsLoading] = useState(false)

  const seedCatalog = async () => {
    setMessage('')
    setIsLoading(true)
    try {
      // upsert categories
      const { error: catErr } = await supabase.from('categories').upsert(
        sampleCategories.map(c => ({ name: c.name, slug: c.slug, description: c.description })),
        { onConflict: 'slug' }
      )
      if (catErr) throw catErr

      // fetch categories to map slug -> id
      const { data: catRows, error: fetchCatErr } = await supabase.from('categories').select('id, slug')
      if (fetchCatErr) throw fetchCatErr
      const slugToId = Object.fromEntries((catRows ?? []).map(c => [c.slug, c.id])) as Record<string, number>

      // upsert products with category_id
      const { error: prodErr } = await supabase.from('products').upsert(
        sampleProducts.map(p => ({
          name: p.name,
          slug: p.slug,
          description: p.description,
          price: p.price,
          image_url: p.image_url,
          category_id: slugToId[p.category_slug]
        })),
        { onConflict: 'slug' }
      )
      if (prodErr) throw prodErr

      setMessage('サンプルのカテゴリと商品を投入しました。')
    } catch (e: any) {
      setMessage(`エラー: ${e.message ?? String(e)}`)
    } finally {
      setIsLoading(false)
    }
  }

  const clearCatalog = async () => {
    if (!confirm('カテゴリと商品を全削除しますか？')) return
    setIsLoading(true)
    setMessage('')
    try {
      await supabase.from('products').delete().neq('id', 0)
      await supabase.from('categories').delete().neq('id', 0)
      setMessage('カテゴリと商品を削除しました。')
    } catch (e: any) {
      setMessage(`エラー: ${e.message ?? String(e)}`)
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <Link href="/" className="inline-flex items-center text-primary hover:text-primary-600 transition-colors mb-4">
            <ArrowLeft className="w-4 h-4 mr-2" />
            ホームに戻る
          </Link>
          <h1 className="text-3xl font-bold text-gray-900">開発用：カタログ初期化</h1>
          <p className="text-gray-600 mt-2">Supabaseにカテゴリ・商品を投入／削除します。</p>
        </div>

        {message && (
          <div className="mb-6 p-4 bg-white border border-gray-200 rounded-lg flex items-center gap-2">
            <CheckCircle2 className="w-5 h-5 text-green-600" />
            <p className="text-gray-800">{message}</p>
          </div>
        )}

        <div className="bg-white rounded-lg shadow-sm p-6">
          <h2 className="text-xl font-semibold text-gray-900 mb-4">操作</h2>
          <div className="flex gap-4">
            <button
              onClick={seedCatalog}
              disabled={isLoading}
              className="inline-flex items-center px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 disabled:opacity-50"
            >
              <Database className="w-4 h-4 mr-2" />
              サンプルデータ投入
            </button>
            <button
              onClick={clearCatalog}
              disabled={isLoading}
              className="inline-flex items-center px-4 py-2 bg-red-600 text-white rounded-md hover:bg-red-700 disabled:opacity-50"
            >
              <Trash2 className="w-4 h-4 mr-2" />
              全削除
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}


