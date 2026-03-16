import mysql from 'mysql2/promise';
import dotenv from 'dotenv';

dotenv.config();

const connection = await mysql.createConnection(process.env.DATABASE_URL);

// テストデータ：商品
const products = [
  {
    sku: 'PAPER-A4-001',
    name: 'A4 コピー用紙 500枚',
    description: '高品質な白色コピー用紙。オフィスや学校での使用に最適です。',
    category: 'コピー用紙',
    price: '450.00',
    stock: 100,
  },
  {
    sku: 'NOTE-B5-001',
    name: 'B5 ノート 100ページ',
    description: '使いやすいサイズのノート。学生から社会人まで幅広く使用できます。',
    category: 'ノート',
    price: '280.00',
    stock: 150,
  },
  {
    sku: 'ENV-LONG3-001',
    name: '封筒 長形3号 100枚',
    description: 'ビジネス用の標準的な封筒。手紙や書類の送付に使用します。',
    category: '封筒',
    price: '350.00',
    stock: 80,
  },
  {
    sku: 'POSTER-A3-001',
    name: 'A3 ポスター用紙 20枚',
    description: 'ポスターやポップ作成用の厚手用紙。鮮やかな色合いが特徴です。',
    category: 'ポスター用紙',
    price: '890.00',
    stock: 40,
  },
  {
    sku: 'POSTCARD-001',
    name: 'はがき 100枚',
    description: '年賀状や季節の挨拶に最適なはがき。高品質な紙質です。',
    category: 'はがき',
    price: '320.00',
    stock: 120,
  },
  {
    sku: 'CRAFT-A4-001',
    name: 'クラフト紙 A4 50枚',
    description: 'ナチュラルな風合いのクラフト紙。包装やDIYに活躍します。',
    category: 'クラフト紙',
    price: '520.00',
    stock: 60,
  },
  {
    sku: 'PHOTO-A4-001',
    name: 'フォトペーパー A4 20枚',
    description: '写真印刷用の高品質フォトペーパー。鮮やかな色再現が可能です。',
    category: 'フォトペーパー',
    price: '1200.00',
    stock: 30,
  },
  {
    sku: 'TRACING-A4-001',
    name: 'トレーシングペーパー A4 50枚',
    description: '透光性に優れたトレーシングペーパー。デザイン作業に最適です。',
    category: 'トレーシングペーパー',
    price: '680.00',
    stock: 45,
  },
  {
    sku: 'COLOR-A4-001',
    name: 'カラーペーパー A4 5色セット',
    description: 'カラフルな色合いのカラーペーパー。クラフトやポップ作成に。',
    category: 'カラーペーパー',
    price: '420.00',
    stock: 70,
  },
  {
    sku: 'INKJET-A4-001',
    name: 'インクジェット用紙 A4 100枚',
    description: 'インクジェットプリンタ用の高品質用紙。鮮やかな印刷が可能です。',
    category: 'インクジェット用紙',
    price: '580.00',
    stock: 90,
  },
];

try {
  // 既存のデータを削除
  await connection.execute('DELETE FROM products');

  // 商品データを挿入
  for (const product of products) {
    await connection.execute(
      'INSERT INTO products (sku, name, description, category, basePrice) VALUES (?, ?, ?, ?, ?)',
      [product.sku, product.name, product.description, product.category, product.price]
    );
  }

  console.log(`✅ ${products.length} 件の商品データを投入しました。`);
  console.log('商品データを表示します...');
  const [rows] = await connection.execute('SELECT id, name, basePrice FROM products LIMIT 5');
  console.log(rows);
} catch (error) {
  console.error('❌ エラーが発生しました:', error.message);
} finally {
  await connection.end();
}
