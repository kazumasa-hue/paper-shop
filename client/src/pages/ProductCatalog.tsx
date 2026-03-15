import { useState } from "react";
import { trpc } from "@/lib/trpc";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Link } from "wouter";
import { Loader2, Search } from "lucide-react";

export default function ProductCatalog() {
  const [filters, setFilters] = useState({
    category: "",
    usage: "",
    color: "",
    texture: "",
  });

  const { data: products, isLoading } = trpc.products.search.useQuery(
    Object.fromEntries(Object.entries(filters).filter(([_, v]) => v))
  );

  const handleFilterChange = (key: string, value: string) => {
    setFilters(prev => ({ ...prev, [key]: value }));
  };

  const handleClearFilters = () => {
    setFilters({
      category: "",
      usage: "",
      color: "",
      texture: "",
    });
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border bg-card sticky top-0 z-10">
        <div className="container py-4">
          <Link href="/">
            <Button variant="ghost" className="mb-4">
              ← ホームに戻る
            </Button>
          </Link>
          <h1 className="text-3xl font-bold">商品カタログ</h1>
          <p className="text-muted-foreground mt-2">
            紙製品を用途・紙質・厚さ・色から検索できます
          </p>
        </div>
      </header>

      <div className="container py-8">
        <div className="grid md:grid-cols-4 gap-8">
          {/* Sidebar - Filters */}
          <aside className="md:col-span-1">
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">検索フィルター</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <Label htmlFor="category">用途</Label>
                  <Input
                    id="category"
                    placeholder="例：商業印刷"
                    value={filters.category}
                    onChange={(e) => handleFilterChange("category", e.target.value)}
                    className="mt-2"
                  />
                </div>

                <div>
                  <Label htmlFor="usage">紙質</Label>
                  <Input
                    id="usage"
                    placeholder="例：コート紙"
                    value={filters.usage}
                    onChange={(e) => handleFilterChange("usage", e.target.value)}
                    className="mt-2"
                  />
                </div>

                <div>
                  <Label htmlFor="color">色</Label>
                  <Input
                    id="color"
                    placeholder="例：白"
                    value={filters.color}
                    onChange={(e) => handleFilterChange("color", e.target.value)}
                    className="mt-2"
                  />
                </div>

                <div>
                  <Label htmlFor="texture">質感</Label>
                  <Input
                    id="texture"
                    placeholder="例：光沢"
                    value={filters.texture}
                    onChange={(e) => handleFilterChange("texture", e.target.value)}
                    className="mt-2"
                  />
                </div>

                <Button
                  onClick={handleClearFilters}
                  variant="outline"
                  className="w-full"
                >
                  フィルターをクリア
                </Button>
              </CardContent>
            </Card>
          </aside>

          {/* Main Content - Products */}
          <main className="md:col-span-3">
            {isLoading ? (
              <div className="flex justify-center items-center h-64">
                <Loader2 className="w-8 h-8 animate-spin text-primary" />
              </div>
            ) : !products || products.length === 0 ? (
              <Card>
                <CardContent className="py-12 text-center">
                  <Search className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
                  <p className="text-muted-foreground">
                    検索条件に該当する商品がありません
                  </p>
                </CardContent>
              </Card>
            ) : (
              <div className="grid gap-6">
                {products.map((product) => (
                  <Link key={product.id} href={`/products/${product.id}`}>
                    <Card className="hover:shadow-lg transition-shadow cursor-pointer">
                      <CardHeader>
                        <div className="flex justify-between items-start">
                          <div>
                            <CardTitle>{product.name}</CardTitle>
                            <p className="text-sm text-muted-foreground mt-1">
                              SKU: {product.sku}
                            </p>
                          </div>
                          <span className="text-lg font-bold text-primary">
                            ¥{product.basePrice.toLocaleString()}
                          </span>
                        </div>
                      </CardHeader>
                      <CardContent>
                        <p className="text-muted-foreground mb-4">
                          {product.description}
                        </p>
                        <div className="flex gap-2 flex-wrap">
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
                  </Link>
                ))}
              </div>
            )}
          </main>
        </div>
      </div>
    </div>
  );
}
