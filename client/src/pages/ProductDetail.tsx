import { trpc } from "@/lib/trpc";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Link, useParams } from "wouter";
import { useState } from "react";
import { useAuth } from "@/_core/hooks/useAuth";
import { getLoginUrl } from "@/const";
import { toast } from "sonner";
import { ShoppingCart } from "lucide-react";

export default function ProductDetail() {
  const { id } = useParams();
  const { isAuthenticated } = useAuth();
  const [quantity, setQuantity] = useState(1);

  const { data: product, isLoading } = trpc.products.getById.useQuery(Number(id));
  const addToCartMutation = trpc.cart.add.useMutation();

  const handleAddToCart = async () => {
    if (!isAuthenticated) {
      window.location.href = getLoginUrl();
      return;
    }

    try {
      await addToCartMutation.mutateAsync({
        productId: Number(id),
        quantity,
      });
      toast.success("カートに追加しました");
      setQuantity(1);
    } catch (error) {
      toast.error("カートに追加できませんでした");
    }
  };

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-gray-600">読み込み中...</p>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-gray-600">商品が見つかりません</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b sticky top-0 z-40">
        <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
          <Link href="/">
            <a className="text-2xl font-bold text-blue-600">Paper Shop</a>
          </Link>
          <Link href="/products">
            <a className="text-gray-600 hover:text-gray-900">戻る</a>
          </Link>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 py-8">
        <div className="bg-white rounded-lg shadow p-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Product Image */}
            <div>
              {product.imageUrl && (
                <img
                  src={product.imageUrl}
                  alt={product.name}
                  className="w-full h-96 object-cover rounded-lg"
                />
              )}
            </div>

            {/* Product Info */}
            <div>
              <h1 className="text-3xl font-bold mb-4">{product.name}</h1>
              
              <div className="mb-6">
                <p className="text-gray-600 mb-4">{product.description}</p>
              </div>

              <div className="border-t border-b py-6 mb-6">
                <div className="flex items-center justify-between mb-4">
                  <span className="text-lg text-gray-600">価格</span>
                  <span className="text-3xl font-bold text-blue-600">
                    ¥{product.price}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-lg text-gray-600">在庫</span>
                  <span className="text-lg font-semibold">
                    {product.stock > 0 ? (
                      <span className="text-green-600">{product.stock}個</span>
                    ) : (
                      <span className="text-red-600">在庫なし</span>
                    )}
                  </span>
                </div>
              </div>

              {/* Quantity and Add to Cart */}
              <div className="mb-6">
                <label className="block text-sm font-semibold mb-2">数量</label>
                <div className="flex items-center gap-4">
                  <Input
                    type="number"
                    min="1"
                    max={product.stock}
                    value={quantity}
                    onChange={(e) => setQuantity(Math.max(1, parseInt(e.target.value) || 1))}
                    className="w-20"
                  />
                  <Button
                    size="lg"
                    onClick={handleAddToCart}
                    disabled={product.stock === 0 || addToCartMutation.isPending}
                    className="flex-1"
                  >
                    <ShoppingCart className="w-5 h-5 mr-2" />
                    {addToCartMutation.isPending ? "追加中..." : "カートに追加"}
                  </Button>
                </div>
              </div>

              {/* Additional Info */}
              <div className="bg-gray-50 p-4 rounded-lg">
                <h3 className="font-semibold mb-2">商品情報</h3>
                <ul className="text-sm text-gray-600 space-y-1">
                  <li>商品コード: {product.sku}</li>
                  <li>カテゴリ: {product.category}</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
