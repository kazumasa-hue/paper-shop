import { useParams } from "wouter";
import { trpc } from "@/lib/trpc";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Link } from "wouter";
import { Loader2, ArrowLeft, Package } from "lucide-react";
import { useAuth } from "@/_core/hooks/useAuth";
import { getLoginUrl } from "@/const";

export default function ProductDetail() {
  const { id } = useParams();
  const { isAuthenticated } = useAuth();
  const productId = id ? parseInt(id) : null;

  const { data: productData, isLoading } = trpc.products.getWithSpecs.useQuery(
    productId || 0,
    { enabled: !!productId }
  );

  if (!productId) {
    return <div>Invalid product ID</div>;
  }

  if (isLoading) {
    return (
      <div className="flex justify-center items-center h-screen">
        <Loader2 className="w-8 h-8 animate-spin text-primary" />
      </div>
    );
  }

  if (!productData?.product) {
    return (
      <div className="container py-12 text-center">
        <p className="text-muted-foreground">商品が見つかりません</p>
        <Link href="/products">
          <Button className="mt-4">商品カタログに戻る</Button>
        </Link>
      </div>
    );
  }

  const { product, specs, inventory } = productData;

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border bg-card">
        <div className="container py-4">
          <Link href="/products">
            <Button variant="ghost" className="gap-2 mb-4">
              <ArrowLeft className="w-4 h-4" />
              商品カタログに戻る
            </Button>
          </Link>
        </div>
      </header>

      <div className="container py-8">
        <div className="grid md:grid-cols-3 gap-8">
          {/* Product Images */}
          <div className="md:col-span-1">
            <Card>
              <CardContent className="p-6">
                <div className="bg-muted rounded-lg h-64 flex items-center justify-center">
                  <Package className="w-16 h-16 text-muted-foreground" />
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Product Info */}
          <div className="md:col-span-2 space-y-6">
            {/* Basic Info */}
            <Card>
              <CardHeader>
                <CardTitle className="text-2xl">{product.name}</CardTitle>
                <p className="text-sm text-muted-foreground mt-2">
                  SKU: {product.sku}
                </p>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <p className="text-muted-foreground">説明</p>
                  <p className="mt-2">{product.description}</p>
                </div>

                <div className="border-t pt-4">
                  <p className="text-3xl font-bold text-primary">
                    ¥{product.basePrice.toLocaleString()}
                  </p>
                  <p className="text-sm text-muted-foreground mt-1">
                    基本単価（取引先別価格は別途適用）
                  </p>
                </div>

                {/* Tags */}
                <div className="flex gap-2 flex-wrap pt-4 border-t">
                  {product.category && (
                    <span className="inline-block bg-secondary text-secondary-foreground px-3 py-1 rounded-full text-sm">
                      {product.category}
                    </span>
                  )}
                  {product.usage && (
                    <span className="inline-block bg-secondary text-secondary-foreground px-3 py-1 rounded-full text-sm">
                      {product.usage}
                    </span>
                  )}
                  {product.color && (
                    <span className="inline-block bg-secondary text-secondary-foreground px-3 py-1 rounded-full text-sm">
                      {product.color}
                    </span>
                  )}
                  {product.texture && (
                    <span className="inline-block bg-secondary text-secondary-foreground px-3 py-1 rounded-full text-sm">
                      {product.texture}
                    </span>
                  )}
                </div>
              </CardContent>
            </Card>

            {/* Specifications */}
            {specs && (
              <Card>
                <CardHeader>
                  <CardTitle>紙のスペック</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid md:grid-cols-2 gap-4">
                    {specs.basisWeight && (
                      <div>
                        <p className="text-sm text-muted-foreground">坪量（g/㎡）</p>
                        <p className="font-semibold">{specs.basisWeight}</p>
                      </div>
                    )}
                    {specs.connectingWeight46 && (
                      <div>
                        <p className="text-sm text-muted-foreground">連量（四六判）</p>
                        <p className="font-semibold">{specs.connectingWeight46}kg</p>
                      </div>
                    )}
                    {specs.connectingWeightKiku && (
                      <div>
                        <p className="text-sm text-muted-foreground">連量（菊判）</p>
                        <p className="font-semibold">{specs.connectingWeightKiku}kg</p>
                      </div>
                    )}
                    {specs.connectingWeightA && (
                      <div>
                        <p className="text-sm text-muted-foreground">連量（A判）</p>
                        <p className="font-semibold">{specs.connectingWeightA}kg</p>
                      </div>
                    )}
                    {specs.thickness && (
                      <div>
                        <p className="text-sm text-muted-foreground">紙厚（μm）</p>
                        <p className="font-semibold">{specs.thickness}</p>
                      </div>
                    )}
                    {specs.standardSize && (
                      <div>
                        <p className="text-sm text-muted-foreground">標準サイズ</p>
                        <p className="font-semibold">{specs.standardSize}</p>
                      </div>
                    )}
                    {specs.flowDirection && (
                      <div>
                        <p className="text-sm text-muted-foreground">流れ目</p>
                        <p className="font-semibold">{specs.flowDirection}目</p>
                      </div>
                    )}
                    {specs.packagingUnit && (
                      <div>
                        <p className="text-sm text-muted-foreground">梱包単位</p>
                        <p className="font-semibold">{specs.packagingUnit}連</p>
                      </div>
                    )}
                    {specs.surfaceFinish && (
                      <div>
                        <p className="text-sm text-muted-foreground">表面加工</p>
                        <p className="font-semibold">{specs.surfaceFinish}</p>
                      </div>
                    )}
                  </div>
                </CardContent>
              </Card>
            )}

            {/* Inventory */}
            {inventory && (
              <Card>
                <CardHeader>
                  <CardTitle>在庫情報</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <p className="text-sm text-muted-foreground">在庫数</p>
                      <p className="text-2xl font-bold text-primary">
                        {inventory.quantity}
                      </p>
                    </div>
                    {inventory.warehouseLocation && (
                      <div>
                        <p className="text-sm text-muted-foreground">保管場所</p>
                        <p className="font-semibold">{inventory.warehouseLocation}</p>
                      </div>
                    )}
                  </div>
                </CardContent>
              </Card>
            )}

            {/* Action Buttons */}
            <div className="flex gap-4">
              {isAuthenticated ? (
                <>
                  <Link href={`/quotation/request?productId=${product.id}`}>
                    <Button className="flex-1" size="lg">
                      見積もり依頼
                    </Button>
                  </Link>
                  <Link href={`/samples/request?productId=${product.id}`}>
                    <Button variant="outline" className="flex-1" size="lg">
                      サンプル請求
                    </Button>
                  </Link>
                </>
              ) : (
                <a href={getLoginUrl()} className="w-full">
                  <Button className="w-full" size="lg">
                    ログインして見積もり依頼
                  </Button>
                </a>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
