# 🌸 Perfume Shop - Full-Stack E-commerce Platform

**本格的なフルスタックEコマースアプリケーション**  
モダンな技術スタックを使用して構築された、本番環境対応の香水販売サイトです。

[![Live Demo](https://img.shields.io/badge/Live%20Demo-Vercel-00C7B7?style=for-the-badge&logo=vercel)](https://perfume-shop-phi.vercel.app/)
[![Next.js](https://img.shields.io/badge/Next.js-14.2.32-black?style=for-the-badge&logo=next.js)](https://nextjs.org/)
[![FastAPI](https://img.shields.io/badge/FastAPI-0.104.1-009688?style=for-the-badge&logo=fastapi)](https://fastapi.tiangolo.com/)
[![Supabase](https://img.shields.io/badge/Supabase-3ECF8E-181818?style=for-the-badge&logo=supabase)](https://supabase.com/)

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

### 🔐 認証・セキュリティ
- **Google OAuth2認証** - Supabase統合
- **JWT トークン管理** - アクセス・リフレッシュトークン
- **セキュアなセッション管理** - bcrypt パスワードハッシュ
- **CORS設定** - 本番環境対応

### 🛒 Eコマース機能
- **商品カタログ** - カテゴリ別表示・検索
- **ショッピングカート** - リアルタイム更新
- **決済処理** - Stripe統合準備済み
- **注文管理** - 完全な注文フロー
- **レスポンシブデザイン** - モバイル・デスクトップ対応

### 🧪 開発・テスト
- **226個のテストケース** - Jest + React Testing Library
- **型安全性** - TypeScript完全対応
- **CI/CD** - GitHub Actions統合
- **Docker化** - 本番環境デプロイ対応

## 📝 開発ガイド

詳細な開発ガイドは `docs/` フォルダーを参照してください。

## 🤝 コントリビューション

1. このリポジトリをフォーク
2. フィーチャーブランチを作成 (`git checkout -b feature/amazing-feature`)
3. 変更をコミット (`git commit -m 'Add amazing feature'`)
4. ブランチにプッシュ (`git push origin feature/amazing-feature`)
5. プルリクエストを作成

## 🎯 プロジェクトの特徴

### 💼 ポートフォリオとしての価値
- **フルスタック開発経験** - フロントエンドからバックエンド、インフラまで
- **本番環境デプロイ** - Vercelでの実際の運用経験
- **セキュリティ実装** - 認証・認可の実装経験
- **テスト駆動開発** - 高品質なコードの実装

### 🚀 技術的ハイライト
- **Next.js 14 App Router** - 最新のReactフレームワーク
- **FastAPI** - 高性能なPython Webフレームワーク
- **Supabase** - モダンなBaaS活用
- **TypeScript** - 型安全な開発
- **Docker** - コンテナ化技術

## 📄 ライセンス

このプロジェクトはMITライセンスの下で公開されています。

---

**👨‍💻 開発者**: investigator1092  
**🌐 ライブデモ**: [perfume-shop-phi.vercel.app](https://perfume-shop-phi.vercel.app/)  
**📧 お問い合わせ**: ポートフォリオに関するご質問はお気軽にどうぞ
