import { useAuth } from "@/_core/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Link } from "wouter";
import { trpc } from "@/lib/trpc";
import { Loader2, FileText, ShoppingCart, Package } from "lucide-react";

export default function MyPage() {
  const { user, isAuthenticated } = useAuth();

  if (!isAuthenticated) {
    return (
      <div className="container py-12 text-center">
        <p className="text-muted-foreground mb-4">ログインが必要です</p>
        <Link href="/">
          <Button>ホームに戻る</Button>
        </Link>
      </div>
    );
  }

  const companyId = user?.companyId;

  // Fetch user's orders
  const { data: orders, isLoading: ordersLoading } = trpc.orders.getByCompany.useQuery(
    companyId || 0,
    { enabled: !!companyId }
  );

  // Fetch user's quotations
  const { data: quotations, isLoading: quotationsLoading } = trpc.quotations.getByCompany.useQuery(
    companyId || 0,
    { enabled: !!companyId }
  );

  // Fetch user's sample requests
  const { data: samples, isLoading: samplesLoading } = trpc.samples.getByCompany.useQuery(
    companyId || 0,
    { enabled: !!companyId }
  );

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border bg-card">
        <div className="container py-4">
          <Link href="/">
            <Button variant="ghost" className="mb-4">
              ← ホームに戻る
            </Button>
          </Link>
          <h1 className="text-3xl font-bold">マイページ</h1>
          <p className="text-muted-foreground mt-2">
            {user?.name || user?.email} さん
          </p>
        </div>
      </header>

      <div className="container py-8">
        {/* User Info Card */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle>ユーザー情報</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <p className="text-sm text-muted-foreground">名前</p>
                <p className="font-semibold">{user?.name}</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">メール</p>
                <p className="font-semibold">{user?.email}</p>
              </div>
              {user?.department && (
                <div>
                  <p className="text-sm text-muted-foreground">部門</p>
                  <p className="font-semibold">{user.department}</p>
                </div>
              )}
              {user?.position && (
                <div>
                  <p className="text-sm text-muted-foreground">職位</p>
                  <p className="font-semibold">{user.position}</p>
                </div>
              )}
            </div>
          </CardContent>
        </Card>

        {/* Tabs */}
        <Tabs defaultValue="orders" className="w-full">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="orders" className="gap-2">
              <ShoppingCart className="w-4 h-4" />
              注文履歴
            </TabsTrigger>
            <TabsTrigger value="quotations" className="gap-2">
              <FileText className="w-4 h-4" />
              見積履歴
            </TabsTrigger>
            <TabsTrigger value="samples" className="gap-2">
              <Package className="w-4 h-4" />
              サンプル請求
            </TabsTrigger>
          </TabsList>

          {/* Orders Tab */}
          <TabsContent value="orders" className="mt-6">
            {ordersLoading ? (
              <div className="flex justify-center py-8">
                <Loader2 className="w-6 h-6 animate-spin text-primary" />
              </div>
            ) : !orders || orders.length === 0 ? (
              <Card>
                <CardContent className="py-12 text-center">
                  <ShoppingCart className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
                  <p className="text-muted-foreground">注文履歴がありません</p>
                  <Link href="/products">
                    <Button className="mt-4">商品を見る</Button>
                  </Link>
                </CardContent>
              </Card>
            ) : (
              <div className="space-y-4">
                {orders.map((order) => (
                  <Card key={order.id}>
                    <CardHeader>
                      <div className="flex justify-between items-start">
                        <div>
                          <CardTitle className="text-lg">
                            注文番号: {order.orderNumber}
                          </CardTitle>
                          <p className="text-sm text-muted-foreground mt-1">
                            {new Date(order.createdAt).toLocaleDateString('ja-JP')}
                          </p>
                        </div>
                        <span className={`px-3 py-1 rounded-full text-sm font-semibold ${
                          order.status === 'delivered' ? 'bg-green-100 text-green-800' :
                          order.status === 'shipped' ? 'bg-blue-100 text-blue-800' :
                          order.status === 'processing' ? 'bg-yellow-100 text-yellow-800' :
                          'bg-gray-100 text-gray-800'
                        }`}>
                          {order.status}
                        </span>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <div className="grid md:grid-cols-3 gap-4">
                        <div>
                          <p className="text-sm text-muted-foreground">金額</p>
                          <p className="text-lg font-bold">¥{(order.total || 0).toLocaleString()}</p>
                        </div>
                        <div>
                          <p className="text-sm text-muted-foreground">支払い方法</p>
                          <p className="font-semibold">{order.paymentMethod}</p>
                        </div>
                        <div>
                          <p className="text-sm text-muted-foreground">支払い状況</p>
                          <p className="font-semibold">{order.paymentStatus}</p>
                        </div>
                      </div>
                      <Link href={`/orders/${order.id}`}>
                        <Button variant="outline" className="mt-4">
                          詳細を見る
                        </Button>
                      </Link>
                    </CardContent>
                  </Card>
                ))}
              </div>
            )}
          </TabsContent>

          {/* Quotations Tab */}
          <TabsContent value="quotations" className="mt-6">
            {quotationsLoading ? (
              <div className="flex justify-center py-8">
                <Loader2 className="w-6 h-6 animate-spin text-primary" />
              </div>
            ) : !quotations || quotations.length === 0 ? (
              <Card>
                <CardContent className="py-12 text-center">
                  <FileText className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
                  <p className="text-muted-foreground">見積履歴がありません</p>
                  <Link href="/products">
                    <Button className="mt-4">見積もり依頼をする</Button>
                  </Link>
                </CardContent>
              </Card>
            ) : (
              <div className="space-y-4">
                {quotations.map((quotation) => (
                  <Card key={quotation.id}>
                    <CardHeader>
                      <div className="flex justify-between items-start">
                        <div>
                          <CardTitle className="text-lg">
                            見積番号: {quotation.quotationNumber}
                          </CardTitle>
                          <p className="text-sm text-muted-foreground mt-1">
                            {new Date(quotation.createdAt).toLocaleDateString('ja-JP')}
                          </p>
                        </div>
                        <span className={`px-3 py-1 rounded-full text-sm font-semibold ${
                          quotation.status === 'accepted' ? 'bg-green-100 text-green-800' :
                          quotation.status === 'quoted' ? 'bg-blue-100 text-blue-800' :
                          quotation.status === 'submitted' ? 'bg-yellow-100 text-yellow-800' :
                          'bg-gray-100 text-gray-800'
                        }`}>
                          {quotation.status}
                        </span>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <div className="grid md:grid-cols-3 gap-4">
                        <div>
                          <p className="text-sm text-muted-foreground">金額</p>
                          <p className="text-lg font-bold">¥{(quotation.total || 0).toLocaleString()}</p>
                        </div>
                        <div>
                          <p className="text-sm text-muted-foreground">有効期限</p>
                          <p className="font-semibold">
                            {quotation.validUntil ? new Date(quotation.validUntil).toLocaleDateString('ja-JP') : '-'}
                          </p>
                        </div>
                        <div></div>
                      </div>
                      <Link href={`/quotations/${quotation.id}`}>
                        <Button variant="outline" className="mt-4">
                          詳細を見る
                        </Button>
                      </Link>
                    </CardContent>
                  </Card>
                ))}
              </div>
            )}
          </TabsContent>

          {/* Samples Tab */}
          <TabsContent value="samples" className="mt-6">
            {samplesLoading ? (
              <div className="flex justify-center py-8">
                <Loader2 className="w-6 h-6 animate-spin text-primary" />
              </div>
            ) : !samples || samples.length === 0 ? (
              <Card>
                <CardContent className="py-12 text-center">
                  <Package className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
                  <p className="text-muted-foreground">サンプル請求履歴がありません</p>
                  <Link href="/products">
                    <Button className="mt-4">サンプルを請求する</Button>
                  </Link>
                </CardContent>
              </Card>
            ) : (
              <div className="space-y-4">
                {samples.map((sample) => (
                  <Card key={sample.id}>
                    <CardHeader>
                      <div className="flex justify-between items-start">
                        <div>
                          <CardTitle className="text-lg">
                            サンプル請求 #{sample.id}
                          </CardTitle>
                          <p className="text-sm text-muted-foreground mt-1">
                            {new Date(sample.createdAt).toLocaleDateString('ja-JP')}
                          </p>
                        </div>
                        <span className={`px-3 py-1 rounded-full text-sm font-semibold ${
                          sample.status === 'delivered' ? 'bg-green-100 text-green-800' :
                          sample.status === 'shipped' ? 'bg-blue-100 text-blue-800' :
                          sample.status === 'approved' ? 'bg-yellow-100 text-yellow-800' :
                          'bg-gray-100 text-gray-800'
                        }`}>
                          {sample.status}
                        </span>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <div className="grid md:grid-cols-3 gap-4">
                        <div>
                          <p className="text-sm text-muted-foreground">サンプル種別</p>
                          <p className="font-semibold">{sample.sampleType === 'free' ? '無償' : '有償'}</p>
                        </div>
                        <div>
                          <p className="text-sm text-muted-foreground">数量</p>
                          <p className="font-semibold">{sample.quantity}</p>
                        </div>
                        <div></div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            )}
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
