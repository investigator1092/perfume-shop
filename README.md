# Perfume Shop - E-commerce Platform

モダンな技術スタックを使用したe-commerceサイトの雛形です。

## 🚀 技術スタック

### フロントエンド
- **Next.js 14** - Reactフレームワーク（App Router）
- **TypeScript** - 型安全性
- **Tailwind CSS** - ユーティリティファーストCSS
- **React Hook Form** - フォーム管理
- **Zod** - スキーマバリデーション
- **Lucide React** - アイコン

### バックエンド
- **FastAPI** - 高速なPython Webフレームワーク
- **Python 3.11+** - プログラミング言語
- **Pydantic** - データバリデーション
- **SQLAlchemy** - ORM
- **Alembic** - データベースマイグレーション

### データベース・認証
- **Supabase** - PostgreSQL + 認証 + リアルタイム
- **Redis** - セッション管理・キャッシュ

### インフラ・DevOps
- **Docker** - コンテナ化
- **AWS** - クラウドインフラ
- **GitHub Actions** - CI/CD

## 📁 プロジェクト構造

```
perfume-shop/
├── frontend/          # Next.js フロントエンド
├── backend/           # FastAPI バックエンド
├── docker/            # Docker設定
├── docs/              # ドキュメント
└── scripts/           # セットアップスクリプト
```

## 🛠️ セットアップ

### 前提条件
- Node.js 18+
- Python 3.11+
- Docker & Docker Compose
- Git

### 1. リポジトリのクローン
```bash
git clone <your-repo-url>
cd perfume-shop
```

### 2. 環境変数の設定
```bash
cp .env.example .env
# .envファイルを編集して必要な値を設定
```

### 3. Dockerで起動
```bash
docker-compose up -d
```

### 4. フロントエンドのセットアップ
```bash
cd frontend
npm install
npm run dev
```

### 5. バックエンドのセットアップ
```bash
cd backend
pip install -r requirements.txt
uvicorn main:app --reload
```

## 🌟 主な機能

- ユーザー認証（OAuth2 + GitHub）
- 商品カタログ・検索
- ショッピングカート
- 決済処理
- 注文管理
- 管理者ダッシュボード
- レスポンシブデザイン

## 📝 開発ガイド

詳細な開発ガイドは `docs/` フォルダーを参照してください。

## 🤝 コントリビューション

1. このリポジトリをフォーク
2. フィーチャーブランチを作成 (`git checkout -b feature/amazing-feature`)
3. 変更をコミット (`git commit -m 'Add amazing feature'`)
4. ブランチにプッシュ (`git push origin feature/amazing-feature`)
5. プルリクエストを作成

## 📄 ライセンス

このプロジェクトはMITライセンスの下で公開されています。
