import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { CheckCircle } from "lucide-react";

export default function OrderConfirm() {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b">
        <div className="max-w-6xl mx-auto px-4 py-4">
          <Link href="/">
            <a className="text-2xl font-bold text-blue-600">Paper Shop</a>
          </Link>
        </div>
      </div>

      <div className="max-w-2xl mx-auto px-4 py-16">
        <div className="bg-white rounded-lg shadow p-8 text-center">
          <CheckCircle className="w-16 h-16 text-green-600 mx-auto mb-6" />
          <h1 className="text-3xl font-bold mb-4">注文完了</h1>
          <p className="text-gray-600 mb-8">
            ご注文ありがとうございます。<br />
            ご注文内容の確認メールをお送りしました。
          </p>
          
          <div className="bg-gray-50 p-6 rounded-lg mb-8 text-left">
            <h2 className="font-semibold mb-4">次のステップ</h2>
            <ul className="text-sm text-gray-600 space-y-2">
              <li>✓ 注文確認メールをご確認ください</li>
              <li>✓ 商品の準備が完了次第、発送のお知らせをお送りします</li>
              <li>✓ マイページで注文状況をご確認いただけます</li>
            </ul>
          </div>

          <div className="flex gap-4 justify-center">
            <Link href="/my-orders">
              <a>
                <Button variant="outline">注文履歴を見る</Button>
              </a>
            </Link>
            <Link href="/products">
              <a>
                <Button>続けて買い物する</Button>
              </a>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
