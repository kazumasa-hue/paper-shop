import { useAuth } from "@/_core/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Link } from "wouter";
import { getLoginUrl } from "@/const";
import { ArrowRight, Package, FileText, Truck, BarChart3 } from "lucide-react";

export default function Home() {
  const { user, isAuthenticated } = useAuth();

  return (
    <div className="min-h-screen flex flex-col">
      {/* Header */}
      <header className="border-b border-border bg-card">
        <div className="container py-4 flex justify-between items-center">
          <div className="flex items-center gap-2">
            <Package className="w-8 h-8 text-primary" />
            <h1 className="text-2xl font-bold">Paper B2B Commerce</h1>
          </div>
          <nav className="flex items-center gap-4">
            {isAuthenticated ? (
              <>
                <span className="text-sm text-muted-foreground">
                  {user?.name || user?.email}
                </span>
                <Link href="/dashboard">
                  <Button variant="outline" size="sm">
                    ダッシュボード
                  </Button>
                </Link>
              </>
            ) : (
              <a href={getLoginUrl()}>
                <Button size="sm">
                  ログイン
                </Button>
              </a>
            )}
          </nav>
        </div>
      </header>

      {/* Hero Section */}
      <section className="flex-1 bg-gradient-to-br from-primary/5 via-blue-50 to-slate-50 py-16 md:py-32">
        <div className="container">
          <div className="max-w-3xl">
            <h2 className="text-5xl md:text-6xl font-bold mb-6 text-foreground leading-tight">
              紙卸売業向けB2B販売プラットフォーム
            </h2>
            <p className="text-xl text-muted-foreground mb-8 leading-relaxed">
              業界特有の商習慣に対応した、法人顧客向けの効率的な発注システム。
              坪量・連量などのスペック管理、見積もり依頼、請求書払い対応など、
              紙製造業の取引に必要な全ての機能を備えています。
            </p>
            <div className="flex gap-4 flex-wrap">
              {isAuthenticated ? (
                <Link href="/products">
                  <Button size="lg" className="gap-2 shadow-lg hover:shadow-xl transition-shadow">
                    商品カタログを見る
                    <ArrowRight className="w-4 h-4" />
                  </Button>
                </Link>
              ) : (
                <>
                  <a href={getLoginUrl()}>
                    <Button size="lg" className="gap-2 shadow-lg hover:shadow-xl transition-shadow">
                      ログインして始める
                      <ArrowRight className="w-4 h-4" />
                    </Button>
                  </a>
                  <Link href="/register">
                    <Button size="lg" variant="outline" className="shadow-lg hover:shadow-xl transition-shadow">
                      新規企業登録
                    </Button>
                  </Link>
                </>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 md:py-24 bg-background">
        <div className="container">
          <h3 className="text-4xl font-bold mb-12 text-center">主な機能</h3>
          <div className="grid md:grid-cols-2 gap-8 lg:gap-10">
            {/* Feature 1 */}
            <Card className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                  <Package className="w-6 h-6 text-primary" />
                </div>
                <CardTitle>紙業界特有のスペック管理</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground leading-relaxed">
                  坪量（g/㎡）、連量（四六判・菊判・A判）、紙厚（μm）、流れ目など、
                  紙製品の詳細なスペック情報を正確に管理・検索できます。
                </p>
              </CardContent>
            </Card>

            {/* Feature 2 */}
            <Card className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                  <FileText className="w-6 h-6 text-primary" />
                </div>
                <CardTitle>見積もり・注文管理</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground leading-relaxed">
                  カスタム条件（断裁指定等）を含む見積もり依頼、
                  ロット単位での大量注文対応、請求書払いなど、
                  B2B取引に必要な全ての機能を備えています。
                </p>
              </CardContent>
            </Card>

            {/* Feature 3 */}
            <Card className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                  <Truck className="w-6 h-6 text-primary" />
                </div>
                <CardTitle>配送オプション管理</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground leading-relaxed">
                  配送希望日指定、パレット配送、ユニック車配送など、
                  複数の配送方法から選択でき、大型配送にも対応します。
                </p>
              </CardContent>
            </Card>

            {/* Feature 4 */}
            <Card className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                  <BarChart3 className="w-6 h-6 text-primary" />
                </div>
                <CardTitle>取引先別価格設定</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground leading-relaxed">
                  顧客ランクや取引実績に応じた個別単価の適用、
                  マイページから注文履歴・見積履歴・請求書ダウンロードが可能です。
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      {!isAuthenticated && (
        <section className="py-16 md:py-24 bg-gradient-to-r from-primary to-blue-600 text-primary-foreground">
          <div className="container text-center">
            <h3 className="text-4xl font-bold mb-6">今すぐ始めましょう</h3>
            <p className="text-lg mb-8 opacity-95 max-w-2xl mx-auto">
              新規企業登録後、管理者の承認を経て、すぐに商品検索・見積もり依頼が可能です。
            </p>
            <div className="flex gap-4 justify-center flex-wrap">
              <Link href="/register">
                <Button size="lg" variant="secondary" className="shadow-lg hover:shadow-xl transition-shadow">
                  新規企業登録
                </Button>
              </Link>
              <a href={getLoginUrl()}>
                <Button size="lg" variant="outline" className="border-primary-foreground text-primary-foreground hover:bg-primary-foreground hover:text-primary shadow-lg hover:shadow-xl transition-shadow">
                  ログイン
                </Button>
              </a>
            </div>
          </div>
        </section>
      )}

      {/* Footer */}
      <footer className="border-t border-border bg-card py-8 mt-auto">
        <div className="container text-center text-sm text-muted-foreground">
          <p>&copy; 2026 Paper B2B Commerce Platform. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
