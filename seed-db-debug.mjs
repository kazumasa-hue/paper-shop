import mysql from 'mysql2/promise';
import dotenv from 'dotenv';

dotenv.config();

const connection = await mysql.createConnection(process.env.DATABASE_URL);

try {
  // テーブルのカラム情報を確認
  const [columns] = await connection.execute('DESCRIBE products');
  console.log('Products テーブルのカラム:');
  console.log(columns);

  // テストデータ
  const testProduct = {
    sku: 'TEST-001',
    name: 'テスト商品',
    description: 'テスト用商品',
    category: 'テスト',
    price: '100.00',
    stock: 10,
  };

  console.log('\n挿入するデータ:', testProduct);

  // INSERT を実行
  const [result] = await connection.execute(
    'INSERT INTO products (sku, name, description, category, price, stock) VALUES (?, ?, ?, ?, ?, ?)',
    [testProduct.sku, testProduct.name, testProduct.description, testProduct.category, testProduct.price, testProduct.stock]
  );

  console.log('✅ データ挿入成功:', result);
} catch (error) {
  console.error('❌ エラー:', error);
} finally {
  await connection.end();
}
