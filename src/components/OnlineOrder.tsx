import React, { useState, useEffect } from 'react';
import {
  ShoppingBag,
  Clock,
  CheckCircle2,
  ChefHat,
  Coffee,
  PackageCheck,
  MapPin,
  Phone,
  Sparkles,
  ArrowRight,
  RefreshCw
} from 'lucide-react';
import { CartItem, PageView } from '../types';
import { MenuSection } from './MenuSection';

interface OnlineOrderProps {
  onAddToCart: (cartItem: Omit<CartItem, 'cartId'>) => void;
  activeOrder: {
    orderId: string;
    items: CartItem[];
    total: number;
    fulfillmentType: 'pickup' | 'delivery';
    estimatedMinutes: number;
    customerName: string;
  } | null;
  onClearActiveOrder: () => void;
  onNavigate: (page: PageView) => void;
  onOpenCart: () => void;
}

export const OnlineOrder: React.FC<OnlineOrderProps> = ({
  onAddToCart,
  activeOrder,
  onClearActiveOrder,
  onNavigate,
  onOpenCart,
}) => {
  const [orderStage, setOrderStage] = useState<number>(1); // 1 = Received, 2 = Preparing, 3 = Ready

  useEffect(() => {
    if (!activeOrder) return;
    const timer1 = setTimeout(() => setOrderStage(2), 6000); // 6s -> Preparing
    const timer2 = setTimeout(() => setOrderStage(3), 15000); // 15s -> Ready

    return () => {
      clearTimeout(timer1);
      clearTimeout(timer2);
    };
  }, [activeOrder]);

  return (
    <div className="py-12 bg-[#FAFAFA] min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Active Order Tracker Banner if an order was just placed */}
        {activeOrder && (
          <div className="bg-white rounded-3xl border border-emerald-200 shadow-xl p-6 sm:p-8 space-y-6 relative overflow-hidden animate-fadeIn">
            <div className="absolute top-0 left-0 right-0 h-2 bg-gradient-to-r from-emerald-500 via-amber-400 to-[#2E7D32]" />

            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-stone-100 pb-6">
              <div>
                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-100 text-[#2E7D32] text-xs font-bold mb-2">
                  <Sparkles className="w-3.5 h-3.5" /> Order Placed Successfully!
                </div>
                <h3 className="text-2xl font-bold text-stone-900 font-[#Poppins,sans-serif]">
                  Order #{activeOrder.orderId}
                </h3>
                <p className="text-xs text-stone-500 mt-1">
                  Thank you, <span className="font-bold text-stone-800">{activeOrder.customerName}</span>! We are preparing your fresh order right now.
                </p>
              </div>

              <div className="bg-emerald-50 border border-emerald-200 rounded-2xl p-4 text-center shrink-0">
                <span className="text-[11px] font-bold text-emerald-800 uppercase tracking-wider block">
                  Estimated Ready In
                </span>
                <span className="text-3xl font-extrabold text-[#2E7D32] font-[#Poppins,sans-serif]">
                  {orderStage === 3 ? 'READY NOW!' : `${activeOrder.estimatedMinutes} Mins`}
                </span>
              </div>
            </div>

            {/* Progress Bar Steps */}
            <div className="space-y-3">
              <h4 className="font-bold text-xs uppercase text-stone-500 tracking-wider">Order Status Tracker</h4>
              <div className="grid grid-cols-3 gap-2">
                <div
                  className={`p-3 rounded-2xl border text-center space-y-1 transition-all ${
                    orderStage >= 1
                      ? 'border-[#2E7D32] bg-emerald-50 text-[#2E7D32] font-bold'
                      : 'border-stone-200 text-stone-400'
                  }`}
                >
                  <Coffee className="w-5 h-5 mx-auto" />
                  <p className="text-xs">1. Order Received</p>
                </div>

                <div
                  className={`p-3 rounded-2xl border text-center space-y-1 transition-all ${
                    orderStage >= 2
                      ? 'border-[#2E7D32] bg-emerald-50 text-[#2E7D32] font-bold animate-pulse'
                      : 'border-stone-200 text-stone-400'
                  }`}
                >
                  <ChefHat className="w-5 h-5 mx-auto" />
                  <p className="text-xs">2. Barista Preparing</p>
                </div>

                <div
                  className={`p-3 rounded-2xl border text-center space-y-1 transition-all ${
                    orderStage >= 3
                      ? 'border-amber-500 bg-amber-50 text-amber-900 font-bold'
                      : 'border-stone-200 text-stone-400'
                  }`}
                >
                  <PackageCheck className="w-5 h-5 mx-auto" />
                  <p className="text-xs">3. Ready for {activeOrder.fulfillmentType}</p>
                </div>
              </div>
            </div>

            {/* Order Items Summary */}
            <div className="bg-stone-50 rounded-2xl p-4 border border-stone-200 text-xs space-y-2">
              <h5 className="font-bold text-stone-800">Items Ordered ({activeOrder.items.length}):</h5>
              <ul className="divide-y divide-stone-200/60">
                {activeOrder.items.map((it) => (
                  <li key={it.cartId} className="py-2 flex justify-between items-center">
                    <div>
                      <span className="font-bold text-stone-900">{it.quantity}x {it.item.name}</span>
                      {it.size && <span className="text-stone-500"> ({it.size})</span>}
                    </div>
                    <span className="font-semibold text-stone-700">${(it.unitPrice * it.quantity).toFixed(2)}</span>
                  </li>
                ))}
              </ul>
              <div className="flex justify-between font-extrabold text-stone-900 text-sm pt-2 border-t border-stone-200">
                <span>Total Paid:</span>
                <span className="text-[#2E7D32]">${activeOrder.total.toFixed(2)}</span>
              </div>
            </div>

            <div className="flex items-center justify-between gap-4 pt-2">
              <button
                onClick={onClearActiveOrder}
                className="text-xs font-semibold text-stone-500 hover:text-stone-800 flex items-center gap-1"
              >
                <RefreshCw className="w-3.5 h-3.5" /> Start New Order
              </button>

              <button
                onClick={onOpenCart}
                className="px-4 py-2 bg-[#2E7D32] text-white text-xs font-bold rounded-xl shadow hover:bg-[#236328] transition-colors"
              >
                View Full Cart
              </button>
            </div>
          </div>
        )}

        {/* Regular Menu & Ordering Component */}
        <MenuSection onAddToCart={onAddToCart} />
      </div>
    </div>
  );
};
