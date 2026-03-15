import { trpc } from "@/lib/trpc";
import { Button } from "@/components/ui/button";
import { Link, useLocation } from "wouter";
import { useAuth } from "@/_core/hooks/useAuth";
import { getLoginUrl } from "@/const";
import { useEffect } from "react";
import { format } from "date-fns";
import { ja } from "date-fns/locale";

export default function MyOrders() {
  const { isAuthenticated, user } = useAuth();
  const [, navigate] = useLocation();

  const { data: orders = [], isLoading } = trpc.orders.list.useQuery(undefined, {
    enabled: isAuthenticated,
  });

  useEffect(() => {
    if (!isAuthenticated) {
      window.location.href = getLoginUrl();
    }
  }, [isAuthenticated]);

  if (!isAuthenticated) {
    return null;
  }

  const getStatusLabel = (status: string) => {
    switch (status) {
      case "pending":
        return "処理中";
      case "completed":
        return "完了";
      case "cancelled":
        return "キャンセル";
      default:
        return status;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "pending":
        return "bg-yellow-100 text-yellow-800";
      case "completed":
        return "bg-green-100 text-green-800";
      case "cancelled":
        return "bg-red-100 text-red-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b sticky top-0 z-40">
        <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
          <Link href="/">
            <a className="text-2xl font-bold text-blue-600">Paper Shop</a>
          </Link>
          <div className="flex items-center gap-4">
            <Link href="/products">
              <a className="text-gray-600 hover:text-gray-900">商品一覧</a>
            </Link>
            <Link href="/cart">
              <a className="text-gray-600 hover:text-gray-900">カート</a>
            </Link>
          </div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2">マイページ</h1>
          <p className="text-gray-600">ようこそ、{user?.name}さん</p>
        </div>

        {/* Orders Section */}
        <div className="bg-white rounded-lg shadow">
          <div className="border-b px-6 py-4">
            <h2 className="text-xl font-semibold">注文履歴</h2>
          </div>

          {isLoading ? (
            <div className="p-8 text-center">
              <p className="text-gray-600">読み込み中...</p>
            </div>
          ) : orders.length === 0 ? (
            <div className="p-8 text-center">
              <p className="text-gray-600 mb-4">注文がありません</p>
              <Link href="/products">
                <a>
                  <Button>商品を見る</Button>
                </a>
              </Link>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-50 border-b">
                  <tr>
                    <th className="px-6 py-3 text-left text-sm font-semibold">注文番号</th>
                    <th className="px-6 py-3 text-left text-sm font-semibold">注文日</th>
                    <th className="px-6 py-3 text-left text-sm font-semibold">合計金額</th>
                    <th className="px-6 py-3 text-left text-sm font-semibold">ステータス</th>
                    <th className="px-6 py-3"></th>
                  </tr>
                </thead>
                <tbody>
                  {orders.map((order) => (
                    <tr key={order.id} className="border-b hover:bg-gray-50">
                      <td className="px-6 py-4 text-sm font-mono">{order.orderNumber}</td>
                      <td className="px-6 py-4 text-sm">
                        {format(new Date(order.createdAt), "yyyy年MM月dd日", { locale: ja })}
                      </td>
                      <td className="px-6 py-4 text-sm font-semibold">¥{order.totalAmount}</td>
                      <td className="px-6 py-4">
                        <span className={`px-3 py-1 rounded-full text-xs font-semibold ${getStatusColor(order.status)}`}>
                          {getStatusLabel(order.status)}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-right">
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => navigate(`/orders/${order.id}`)}
                        >
                          詳細
                        </Button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
