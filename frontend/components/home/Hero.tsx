'use client';
import Link from 'next/link';
import { ArrowRight, Star } from 'lucide-react';
export function Hero() {
  return (
    <section className="relative bg-gradient-to-r from-primary-900 via-primary-800 to-primary-700 text-white overflow-hidden">
      <div className="text-center py-24">
        <h1 className="text-4xl font-bold mb-4">最高品質の香水をお届け</h1>
        <p className="text-xl mb-8">世界中から厳選されたブランドの香水とフレグランス</p>
        <Link href="/products" className="btn btn-primary">商品を見る</Link>
      </div>
    </section>
  );
}
