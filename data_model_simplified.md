# シンプルなショッピングサイト - データモデル設計

## 概要

紙製品を扱う一般的なショッピングサイトのためのシンプルなデータモデル。ユーザーが商品を検索・選択・購入できるシステムを実現します。

## テーブル設計

### users テーブル（既存）

ユーザー情報を管理します。

| カラム名 | 型 | 説明 |
|---------|-----|------|
| id | int | 主キー |
| openId | varchar | Manus OAuth ID（ユニーク） |
| name | text | ユーザー名 |
| email | varchar | メールアドレス |
| loginMethod | varchar | ログイン方法 |
| role | enum | ロール（user / admin） |
| createdAt | timestamp | 作成日時 |
| updatedAt | timestamp | 更新日時 |
| lastSignedIn | timestamp | 最終ログイン日時 |

### products テーブル（新規作成）

商品情報を管理します。

| カラム名 | 型 | 説明 |
|---------|-----|------|
| id | int | 主キー |
| sku | varchar | 商品コード |
| name | varchar | 商品名 |
| description | text | 商品説明 |
| category | varchar | カテゴリ（例：ノート、封筒） |
| price | decimal | 価格 |
| stock | int | 在庫数 |
| image_url | text | 画像 URL |
| createdAt | timestamp | 作成日時 |
| updatedAt | timestamp | 更新日時 |

### cart_items テーブル（新規作成）

ショッピングカートの内容を管理します。

| カラム名 | 型 | 説明 |
|---------|-----|------|
| id | int | 主キー |
| userId | int | ユーザー ID（外部キー） |
| productId | int | 商品 ID（外部キー） |
| quantity | int | 数量 |
| addedAt | timestamp | 追加日時 |

### orders テーブル（新規作成）

注文情報を管理します。

| カラム名 | 型 | 説明 |
|---------|-----|------|
| id | int | 主キー |
| orderNumber | varchar | 注文番号 |
| userId | int | ユーザー ID（外部キー） |
| totalAmount | decimal | 合計金額 |
| status | enum | ステータス（pending / completed / cancelled） |
| createdAt | timestamp | 作成日時 |
| updatedAt | timestamp | 更新日時 |

### order_items テーブル（新規作成）

注文内の商品行を管理します。

| カラム名 | 型 | 説明 |
|---------|-----|------|
| id | int | 主キー |
| orderId | int | 注文 ID（外部キー） |
| productId | int | 商品 ID（外部キー） |
| quantity | int | 数量 |
| price | decimal | 購入時の単価 |

## API エンドポイント設計

### 商品管理

- `GET /api/trpc/products.list` - 商品一覧取得
- `GET /api/trpc/products.getById` - 商品詳細取得
- `GET /api/trpc/products.search` - 商品検索

### カート管理

- `POST /api/trpc/cart.add` - カートに追加
- `GET /api/trpc/cart.get` - カート取得
- `DELETE /api/trpc/cart.remove` - カートから削除
- `PUT /api/trpc/cart.update` - カート更新

### 注文管理

- `POST /api/trpc/orders.create` - 注文作成
- `GET /api/trpc/orders.list` - 注文一覧取得
- `GET /api/trpc/orders.getById` - 注文詳細取得

## フロー

### 購入フロー

1. ユーザーがホームページにアクセス
2. 商品一覧から商品を検索・選択
3. 商品詳細ページで数量を選択
4. 「カートに追加」ボタンをクリック
5. カートページで確認
6. 「注文する」ボタンをクリック
7. 注文確認ページで確認
8. 注文完了

### マイページ

- ユーザーが過去の注文履歴を確認可能
- 注文詳細を表示

## 簡略化のポイント

- B2B 特有の機能（見積もり、承認フロー、取引先別価格）を削除
- 紙業界特有のスペック詳細表示を簡略化
- 基本的なショッピング機能に集中
- シンプルで使いやすい UI を実現
