import { Button } from "@/components/ui/button";
import { useAuth } from "@/_core/hooks/useAuth";
import { getLoginUrl } from "@/const";
import { Link } from "wouter";
import { ShoppingCart, Search, Truck, Award } from "lucide-react";

export default function Home() {
  const { isAuthenticated } = useAuth();

  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 to-white">
      {/* Navigation */}
      <nav className="border-b bg-white sticky top-0 z-50">
        <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
          <Link href="/">
            <a className="text-2xl font-bold text-blue-600">Paper Shop</a>
          </Link>
          <div className="flex items-center gap-4">
            <Link href="/products">
              <a className="text-gray-600 hover:text-gray-900">商品一覧</a>
            </Link>
            <Link href="/cart">
              <a className="text-gray-600 hover:text-gray-900">
                <ShoppingCart className="w-5 h-5" />
              </a>
            </Link>
            {isAuthenticated ? (
              <Link href="/my-orders">
                <a className="text-gray-600 hover:text-gray-900">マイページ</a>
              </Link>
            ) : (
              <a href={getLoginUrl()}>
                <Button variant="default" size="sm">ログイン</Button>
              </a>
            )}
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="max-w-6xl mx-auto px-4 py-20 text-center">
        <h1 className="text-5xl font-bold mb-6 text-gray-900">
          高品質な紙製品を<br />お手頃価格で
        </h1>
        <p className="text-xl text-gray-600 mb-8">
          ノート、封筒、印刷用紙など、様々な紙製品を取り揃えています
        </p>
        <Link href="/products">
          <a>
            <Button size="lg" className="text-lg px-8">
              商品を見る
            </Button>
          </a>
        </Link>
      </section>

      {/* Features Section */}
      <section className="bg-white py-16">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="text-3xl font-bold mb-12 text-center">特徴</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Feature 1 */}
            <div className="text-center">
              <div className="bg-blue-100 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                <Search className="w-8 h-8 text-blue-600" />
              </div>
              <h3 className="text-xl font-semibold mb-2">簡単検索</h3>
              <p className="text-gray-600">
                カテゴリやキーワードで簡単に商品を検索できます
              </p>
            </div>

            {/* Feature 2 */}
            <div className="text-center">
              <div className="bg-green-100 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                <ShoppingCart className="w-8 h-8 text-green-600" />
              </div>
              <h3 className="text-xl font-semibold mb-2">スムーズな注文</h3>
              <p className="text-gray-600">
                ショッピングカートで簡単に注文できます
              </p>
            </div>

            {/* Feature 3 */}
            <div className="text-center">
              <div className="bg-purple-100 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                <Truck className="w-8 h-8 text-purple-600" />
              </div>
              <h3 className="text-xl font-semibold mb-2">迅速配送</h3>
              <p className="text-gray-600">
                ご注文いただいた商品を迅速にお届けします
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-blue-600 text-white py-16">
        <div className="max-w-6xl mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-4">今すぐ始める</h2>
          <p className="text-lg mb-8">
            {isAuthenticated ? (
              <>商品を見て、今すぐ注文しましょう</>
            ) : (
              <>ログインして、お気に入りの商品を見つけましょう</>
            )}
          </p>
          {!isAuthenticated && (
            <a href={getLoginUrl()}>
              <Button size="lg" variant="secondary" className="text-lg px-8">
                ログイン
              </Button>
            </a>
          )}
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-400 py-8">
        <div className="max-w-6xl mx-auto px-4 text-center">
          <p>&copy; 2026 Paper Shop. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
