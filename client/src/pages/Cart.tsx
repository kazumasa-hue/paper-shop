import { trpc } from "@/lib/trpc";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Link, useLocation } from "wouter";
import { useAuth } from "@/_core/hooks/useAuth";
import { getLoginUrl } from "@/const";
import { toast } from "sonner";
import { Trash2 } from "lucide-react";
import { useEffect, useState } from "react";

export default function Cart() {
  const { isAuthenticated } = useAuth();
  const [, navigate] = useLocation();
  const [total, setTotal] = useState(0);

  const { data: cartItems = [], refetch } = trpc.cart.get.useQuery(undefined, {
    enabled: isAuthenticated,
  });
  
  const { data: products = [] } = trpc.products.list.useQuery({ limit: 100 });
  const removeFromCartMutation = trpc.cart.remove.useMutation();
  const updateCartMutation = trpc.cart.update.useMutation();
  const createOrderMutation = trpc.orders.create.useMutation();

  useEffect(() => {
    if (!isAuthenticated) {
      window.location.href = getLoginUrl();
    }
  }, [isAuthenticated]);

  useEffect(() => {
    const newTotal = cartItems.reduce((sum, item) => {
      const product = products.find(p => p.id === item.productId);
      return sum + (product ? parseFloat(product.price as any) * item.quantity : 0);
    }, 0);
    setTotal(newTotal);
  }, [cartItems, products]);

  const handleRemove = async (productId: number) => {
    try {
      await removeFromCartMutation.mutateAsync(productId);
      await refetch();
      toast.success("カートから削除しました");
    } catch (error) {
      toast.error("削除に失敗しました");
    }
  };

  const handleUpdateQuantity = async (productId: number, quantity: number) => {
    try {
      await updateCartMutation.mutateAsync({ productId, quantity });
      await refetch();
    } catch (error) {
      toast.error("更新に失敗しました");
    }
  };

  const handleCheckout = async () => {
    try {
      const items = cartItems.map(item => {
        const product = products.find(p => p.id === item.productId);
        return {
          productId: item.productId,
          quantity: item.quantity,
          price: product?.price || "0",
        };
      });

      const result = await createOrderMutation.mutateAsync({
        items,
        totalAmount: total,
      });

      toast.success("注文を作成しました");
      navigate("/order-confirm");
    } catch (error) {
      toast.error("注文の作成に失敗しました");
    }
  };

  if (!isAuthenticated) {
    return null;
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
            <a className="text-gray-600 hover:text-gray-900">商品一覧</a>
          </Link>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold mb-8">ショッピングカート</h1>

        {cartItems.length === 0 ? (
          <div className="bg-white rounded-lg shadow p-8 text-center">
            <p className="text-gray-600 mb-4">カートは空です</p>
            <Link href="/products">
              <a>
                <Button>商品を見る</Button>
              </a>
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Cart Items */}
            <div className="lg:col-span-2">
              <div className="bg-white rounded-lg shadow overflow-hidden">
                <table className="w-full">
                  <thead className="bg-gray-50 border-b">
                    <tr>
                      <th className="px-6 py-3 text-left text-sm font-semibold">商品</th>
                      <th className="px-6 py-3 text-left text-sm font-semibold">単価</th>
                      <th className="px-6 py-3 text-left text-sm font-semibold">数量</th>
                      <th className="px-6 py-3 text-left text-sm font-semibold">小計</th>
                      <th className="px-6 py-3"></th>
                    </tr>
                  </thead>
                  <tbody>
                    {cartItems.map((item) => {
                      const product = products.find(p => p.id === item.productId);
                      if (!product) return null;
                      const subtotal = parseFloat(product.price as any) * item.quantity;

                      return (
                        <tr key={item.id} className="border-b hover:bg-gray-50">
                          <td className="px-6 py-4 text-sm">{product.name}</td>
                          <td className="px-6 py-4 text-sm">¥{product.price}</td>
                          <td className="px-6 py-4">
                            <Input
                              type="number"
                              min="1"
                              value={item.quantity}
                              onChange={(e) => handleUpdateQuantity(item.productId, parseInt(e.target.value) || 1)}
                              className="w-16"
                            />
                          </td>
                          <td className="px-6 py-4 text-sm font-semibold">¥{subtotal.toFixed(0)}</td>
                          <td className="px-6 py-4 text-right">
                            <button
                              onClick={() => handleRemove(item.productId)}
                              className="text-red-600 hover:text-red-800"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Order Summary */}
            <div className="lg:col-span-1">
              <div className="bg-white rounded-lg shadow p-6 sticky top-20">
                <h2 className="text-lg font-semibold mb-4">注文内容</h2>
                <div className="border-t border-b py-4 mb-4">
                  <div className="flex justify-between mb-2">
                    <span className="text-gray-600">小計</span>
                    <span>¥{total.toFixed(0)}</span>
                  </div>
                  <div className="flex justify-between mb-2">
                    <span className="text-gray-600">送料</span>
                    <span>無料</span>
                  </div>
                </div>
                <div className="flex justify-between mb-6 text-lg font-bold">
                  <span>合計</span>
                  <span className="text-blue-600">¥{total.toFixed(0)}</span>
                </div>
                <Button
                  onClick={handleCheckout}
                  disabled={createOrderMutation.isPending}
                  className="w-full"
                  size="lg"
                >
                  {createOrderMutation.isPending ? "処理中..." : "注文する"}
                </Button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
