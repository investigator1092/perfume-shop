import Link from 'next/link';
import { supabase } from '../lib/supabaseClient';

export const revalidate = 60;

type CategoryRow = {
  id: number;
  name: string;
  slug: string;
  description: string | null;
};

export default async function CategoriesPage() {
  const { data, error } = await supabase
    .from('categories')
    .select('id, name, slug, description')
    .order('name', { ascending: true });

  if (error) {
    return (
      <main className="py-16 min-h-screen">
        <div className="max-w-3xl mx-auto px-4">
          <h1 className="text-2xl font-bold mb-2">カテゴリ一覧</h1>
          <p className="text-red-600">読み込みに失敗しました: {error.message}</p>
        </div>
      </main>
    );
  }

  const categories = (data ?? []) as CategoryRow[];

  return (
    <main className="py-16 bg-white min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-10">
          <h1 className="font-serif text-3xl md:text-4xl font-bold text-gray-900 mb-3">カテゴリ一覧</h1>
          <p className="text-gray-600">お好みの香りや用途に合わせてカテゴリから商品を探しましょう。</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {categories.map((category) => (
            <Link
              key={category.id}
              href={`/categories/${category.slug}`}
              className="group block rounded-lg border border-gray-200 hover:border-primary/40 transition-colors bg-gray-50"
            >
              <div className="aspect-[4/3] w-full bg-gradient-to-br from-gray-200 to-gray-300 rounded-t-lg flex items-center justify-center">
                <span className="text-gray-500 text-sm">カテゴリ画像</span>
              </div>
              <div className="p-5">
                <h2 className="text-lg font-semibold text-gray-900 group-hover:text-primary mb-1">{category.name}</h2>
                <p className="text-sm text-gray-600 line-clamp-2 mb-3">{category.description ?? ''}</p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </main>
  );
}


