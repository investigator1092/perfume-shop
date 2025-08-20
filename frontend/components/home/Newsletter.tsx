'use client';

import { useState } from 'react';
import { Mail, Send } from 'lucide-react';

export function Newsletter() {
  const [email, setEmail] = useState('');
  const [isSubscribed, setIsSubscribed] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // ここでニュースレター登録のAPIを呼び出す
    console.log('Newsletter subscription:', email);
    setIsSubscribed(true);
    setEmail('');
  };

  return (
    <section className="py-16 bg-primary-900 text-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="mb-8">
          <Mail className="h-16 w-16 mx-auto mb-6 text-primary-200" />
          <h2 className="font-serif text-3xl md:text-4xl font-bold mb-4">
            最新情報をお届け
          </h2>
          <p className="text-xl text-primary-100 max-w-2xl mx-auto">
            新商品の情報、限定セール、香りの豆知識など、
            香水に関する最新情報をメールでお届けします。
          </p>
        </div>

        {!isSubscribed ? (
          <form onSubmit={handleSubmit} className="max-w-md mx-auto">
            <div className="flex flex-col sm:flex-row gap-4">
              <div className="flex-1">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="メールアドレスを入力"
                  className="w-full px-4 py-3 rounded-lg text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-primary-300"
                  required
                />
              </div>
              <button
                type="submit"
                className="btn bg-primary-600 hover:bg-primary-500 px-6 py-3 font-semibold inline-flex items-center justify-center"
              >
                <Send className="h-5 w-5 mr-2" />
                登録
              </button>
            </div>
            <p className="text-sm text-primary-200 mt-3">
              いつでも配信停止できます。プライバシーポリシーに同意の上、ご登録ください。
            </p>
          </form>
        ) : (
          <div className="bg-primary-800 rounded-lg p-6 max-w-md mx-auto">
            <div className="text-2xl mb-2">🎉</div>
            <h3 className="text-xl font-semibold mb-2">登録完了！</h3>
            <p className="text-primary-100">
              ニュースレターの配信を開始しました。
              最新情報をお楽しみください。
            </p>
          </div>
        )}

        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
          <div>
            <div className="text-2xl font-bold text-primary-200 mb-2">新商品</div>
            <p className="text-primary-100">最新の香水情報をいち早く</p>
          </div>
          <div>
            <div className="text-2xl font-bold text-primary-200 mb-2">限定セール</div>
            <p className="text-primary-100">特別価格の情報をお届け</p>
          </div>
          <div>
            <div className="text-2xl font-bold text-primary-200 mb-2">香りの豆知識</div>
            <p className="text-primary-100">香水の選び方や使い方のコツ</p>
          </div>
        </div>
      </div>
    </section>
  );
}
