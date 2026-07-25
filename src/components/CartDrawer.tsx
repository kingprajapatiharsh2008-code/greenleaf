import React, { useState } from 'react';
import {
  X,
  Trash2,
  ShoppingBag,
  ArrowRight,
  Clock,
  Tag,
  CheckCircle,
  Truck,
  Store,
  CreditCard,
  Sparkles
} from 'lucide-react';
import { CartItem } from '../types';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  cart: CartItem[];
  onUpdateQuantity: (cartId: string, delta: number) => void;
  onRemoveItem: (cartId: string) => void;
  onClearCart: () => void;
  onPlaceOrderSuccess: (orderSummary: {
    orderId: string;
    items: CartItem[];
    total: number;
    fulfillmentType: 'pickup' | 'delivery';
    estimatedMinutes: number;
    customerName: string;
  }) => void;
}

export const CartDrawer: React.FC<CartDrawerProps> = ({
  isOpen,
  onClose,
  cart,
  onUpdateQuantity,
  onRemoveItem,
  onClearCart,
  onPlaceOrderSuccess,
}) => {
  const [fulfillmentType, setFulfillmentType] = useState<'pickup' | 'delivery'>('pickup');
  const [promoCode, setPromoCode] = useState('');
  const [appliedDiscount, setAppliedDiscount] = useState<{ code: string; percent?: number; amount?: number } | null>(null);
  const [promoError, setPromoError] = useState('');
  const [tipPercent, setTipPercent] = useState<number>(15);
  const [isCheckoutModalOpen, setIsCheckoutModalOpen] = useState(false);

  // Customer checkout form
  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [customerEmail, setCustomerEmail] = useState('');
  const [deliveryAddress, setDeliveryAddress] = useState('');
  const [paymentMethod, setPaymentMethod] = useState<'card' | 'counter' | 'applepay'>('card');
  const [pickupTime, setPickupTime] = useState('ASAP (15-20 mins)');

  if (!isOpen) return null;

  const subtotal = cart.reduce((sum, item) => sum + item.unitPrice * item.quantity, 0);

  let discountAmount = 0;
  if (appliedDiscount) {
    if (appliedDiscount.percent) {
      discountAmount = (subtotal * appliedDiscount.percent) / 100;
    } else if (appliedDiscount.amount) {
      discountAmount = Math.min(subtotal, appliedDiscount.amount);
    }
  }

  const tax = (subtotal - discountAmount) * 0.0825; // 8.25% CA sales tax
  const deliveryFee = fulfillmentType === 'delivery' ? 3.99 : 0;
  const tipAmount = ((subtotal - discountAmount) * tipPercent) / 100;
  const total = Math.max(0, subtotal - discountAmount + tax + deliveryFee + tipAmount);

  const handleApplyPromo = (e: React.FormEvent) => {
    e.preventDefault();
    setPromoError('');
    const code = promoCode.trim().toUpperCase();

    if (code === 'GREEN10') {
      setAppliedDiscount({ code: 'GREEN10', percent: 10 });
    } else if (code === 'FRESH5') {
      if (subtotal < 15) {
        setPromoError('FRESH5 requires a minimum subtotal of $15.00');
        return;
      }
      setAppliedDiscount({ code: 'FRESH5', amount: 5.0 });
    } else {
      setPromoError('Invalid promo code. Try "GREEN10" or "FRESH5"');
    }
  };

  const handleCompleteOrder = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customerName || !customerPhone || !customerEmail) {
      alert('Please fill out all required contact fields.');
      return;
    }

    const orderId = `GL-${Math.floor(1000 + Math.random() * 9000)}`;
    const estimatedMinutes = fulfillmentType === 'pickup' ? 18 : 35;

    onPlaceOrderSuccess({
      orderId,
      items: [...cart],
      total,
      fulfillmentType,
      estimatedMinutes,
      customerName,
    });

    onClearCart();
    setIsCheckoutModalOpen(false);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 overflow-hidden animate-fadeIn">
      <div
        className="absolute inset-0 bg-stone-950/60 backdrop-blur-sm transition-opacity"
        onClick={onClose}
      />

      <div className="fixed inset-y-0 right-0 max-w-full flex pl-10">
        <div className="w-screen max-w-md bg-white shadow-2xl flex flex-col border-l border-stone-200">
          {/* Cart Header */}
          <div className="p-4 sm:p-6 bg-[#1b431e] text-white flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-xl bg-emerald-700/60 flex items-center justify-center text-amber-300">
                <ShoppingBag className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-bold text-lg leading-none">Your Order</h3>
                <p className="text-xs text-emerald-200/80 mt-1">
                  GreenLeaf Café &amp; Bakery
                </p>
              </div>
            </div>
            <button
              onClick={onClose}
              className="p-1.5 text-stone-300 hover:text-white hover:bg-emerald-800/50 rounded-lg transition-colors"
              aria-label="Close cart"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Fulfillment Toggle */}
          <div className="p-4 bg-stone-50 border-b border-stone-200 flex gap-2 text-xs">
            <button
              onClick={() => setFulfillmentType('pickup')}
              className={`flex-1 py-2 rounded-xl font-bold transition-all flex items-center justify-center gap-2 ${
                fulfillmentType === 'pickup'
                  ? 'bg-[#2E7D32] text-white shadow-sm'
                  : 'bg-white border border-stone-200 text-stone-700 hover:bg-stone-100'
              }`}
            >
              <Store className="w-4 h-4" />
              <span>Store Pickup (Free)</span>
            </button>
            <button
              onClick={() => setFulfillmentType('delivery')}
              className={`flex-1 py-2 rounded-xl font-bold transition-all flex items-center justify-center gap-2 ${
                fulfillmentType === 'delivery'
                  ? 'bg-[#2E7D32] text-white shadow-sm'
                  : 'bg-white border border-stone-200 text-stone-700 hover:bg-stone-100'
              }`}
            >
              <Truck className="w-4 h-4" />
              <span>Delivery ($3.99)</span>
            </button>
          </div>

          {/* Cart Items List */}
          <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-4">
            {cart.length === 0 ? (
              <div className="text-center py-12 space-y-3">
                <div className="w-16 h-16 rounded-2xl bg-emerald-50 text-[#2E7D32] flex items-center justify-center mx-auto">
                  <ShoppingBag className="w-8 h-8" />
                </div>
                <h4 className="font-bold text-stone-800 text-base">Your cart is empty</h4>
                <p className="text-stone-500 text-xs max-w-xs mx-auto">
                  Explore our menu to add freshly brewed espresso, baked croissants, or avocado toast.
                </p>
              </div>
            ) : (
              <div className="space-y-3 divide-y divide-stone-100">
                {cart.map((cartItem) => (
                  <div key={cartItem.cartId} className="pt-3 first:pt-0 flex gap-3 items-start">
                    <img
                      src={cartItem.item.image}
                      alt={cartItem.item.name}
                      className="w-16 h-16 rounded-xl object-cover shrink-0 shadow-sm"
                      referrerPolicy="no-referrer"
                    />
                    <div className="flex-1 min-w-0">
                      <div className="flex justify-between items-start">
                        <h4 className="font-bold text-stone-900 text-sm truncate">
                          {cartItem.item.name}
                        </h4>
                        <button
                          onClick={() => onRemoveItem(cartItem.cartId)}
                          className="text-stone-400 hover:text-rose-600 p-0.5 rounded transition-colors"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>

                      {/* Customizations details */}
                      <div className="text-[11px] text-stone-500 mt-0.5 space-y-0.5">
                        {cartItem.size && <span>Size: {cartItem.size} • </span>}
                        {cartItem.milk && <span>Milk: {cartItem.milk} • </span>}
                        {cartItem.temperature && <span>Temp: {cartItem.temperature}</span>}
                        {cartItem.syrup && <p>Syrup: {cartItem.syrup}</p>}
                        {cartItem.selectedExtras.length > 0 && (
                          <p>Extras: {cartItem.selectedExtras.join(', ')}</p>
                        )}
                        {cartItem.specialNotes && (
                          <p className="italic text-stone-400">"{cartItem.specialNotes}"</p>
                        )}
                      </div>

                      <div className="flex items-center justify-between mt-2">
                        <span className="font-bold text-xs text-[#2E7D32]">
                          ${(cartItem.unitPrice * cartItem.quantity).toFixed(2)}
                        </span>

                        <div className="flex items-center gap-2 bg-stone-100 px-2 py-0.5 rounded-lg text-xs">
                          <button
                            onClick={() => onUpdateQuantity(cartItem.cartId, -1)}
                            className="text-stone-600 hover:text-stone-900 font-bold px-1"
                          >
                            -
                          </button>
                          <span className="font-bold text-stone-800">{cartItem.quantity}</span>
                          <button
                            onClick={() => onUpdateQuantity(cartItem.cartId, 1)}
                            className="text-stone-600 hover:text-stone-900 font-bold px-1"
                          >
                            +
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Cart Footer */}
          {cart.length > 0 && (
            <div className="p-4 sm:p-6 bg-white border-t border-stone-200 space-y-4 text-xs">
              {/* Promo Code Input */}
              <form onSubmit={handleApplyPromo} className="flex gap-2">
                <div className="relative flex-1">
                  <Tag className="w-3.5 h-3.5 absolute left-3 top-1/2 -translate-y-1/2 text-stone-400" />
                  <input
                    type="text"
                    placeholder="Promo code (e.g. GREEN10)"
                    value={promoCode}
                    onChange={(e) => setPromoCode(e.target.value)}
                    className="w-full pl-9 pr-3 py-2 rounded-xl border border-stone-200 bg-stone-50 text-xs focus:outline-none focus:ring-1 focus:ring-[#2E7D32]"
                  />
                </div>
                <button
                  type="submit"
                  className="px-3 py-2 rounded-xl bg-stone-900 hover:bg-stone-800 text-white font-bold transition-colors"
                >
                  Apply
                </button>
              </form>
              {promoError && <p className="text-[11px] text-rose-600">{promoError}</p>}
              {appliedDiscount && (
                <div className="flex items-center justify-between text-emerald-700 bg-emerald-50 px-2.5 py-1.5 rounded-lg border border-emerald-200 font-semibold text-[11px]">
                  <span>Applied code: {appliedDiscount.code}</span>
                  <button
                    onClick={() => setAppliedDiscount(null)}
                    className="text-rose-600 hover:underline"
                  >
                    Remove
                  </button>
                </div>
              )}

              {/* Tip Selector */}
              <div className="space-y-1">
                <span className="font-semibold text-stone-700 block">Add Barista Tip:</span>
                <div className="grid grid-cols-4 gap-1.5">
                  {[10, 15, 20, 0].map((t) => (
                    <button
                      key={t}
                      type="button"
                      onClick={() => setTipPercent(t)}
                      className={`py-1 rounded-lg border font-bold transition-all text-center ${
                        tipPercent === t
                          ? 'bg-amber-500 text-stone-950 border-amber-500'
                          : 'bg-stone-50 text-stone-600 border-stone-200 hover:bg-stone-100'
                      }`}
                    >
                      {t === 0 ? 'No tip' : `${t}%`}
                    </button>
                  ))}
                </div>
              </div>

              {/* Summary Calculations */}
              <div className="space-y-1.5 text-stone-600 border-t border-stone-100 pt-3">
                <div className="flex justify-between">
                  <span>Subtotal:</span>
                  <span className="font-semibold text-stone-900">${subtotal.toFixed(2)}</span>
                </div>
                {discountAmount > 0 && (
                  <div className="flex justify-between text-emerald-600 font-semibold">
                    <span>Discount:</span>
                    <span>-${discountAmount.toFixed(2)}</span>
                  </div>
                )}
                <div className="flex justify-between">
                  <span>Estimated Tax (8.25%):</span>
                  <span>${tax.toFixed(2)}</span>
                </div>
                {fulfillmentType === 'delivery' && (
                  <div className="flex justify-between">
                    <span>Delivery Fee:</span>
                    <span>${deliveryFee.toFixed(2)}</span>
                  </div>
                )}
                {tipAmount > 0 && (
                  <div className="flex justify-between">
                    <span>Barista Tip ({tipPercent}%):</span>
                    <span>${tipAmount.toFixed(2)}</span>
                  </div>
                )}
                <div className="flex justify-between font-extrabold text-stone-900 text-base pt-2 border-t border-stone-200">
                  <span>Total Amount:</span>
                  <span className="text-[#2E7D32]">${total.toFixed(2)}</span>
                </div>
              </div>

              {/* Proceed to Checkout CTA */}
              <button
                onClick={() => setIsCheckoutModalOpen(true)}
                className="w-full py-3.5 px-4 rounded-2xl bg-[#2E7D32] hover:bg-[#236328] text-white font-bold text-sm shadow-lg shadow-emerald-950/30 transition-all flex items-center justify-between"
              >
                <span>Proceed to Checkout</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Checkout Modal */}
      {isCheckoutModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-stone-950/70 backdrop-blur-sm animate-fadeIn">
          <div className="bg-white rounded-3xl max-w-lg w-full max-h-[90vh] overflow-y-auto p-6 shadow-2xl border border-stone-200 space-y-6 relative">
            <button
              onClick={() => setIsCheckoutModalOpen(false)}
              className="absolute top-4 right-4 p-2 text-stone-400 hover:text-stone-700 rounded-full hover:bg-stone-100 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            <div>
              <div className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-emerald-100 text-[#2E7D32] text-xs font-bold mb-2">
                <Sparkles className="w-3.5 h-3.5" /> Fast Checkout
              </div>
              <h3 className="font-bold text-2xl text-stone-900">Complete Your Order</h3>
              <p className="text-xs text-stone-500">
                {fulfillmentType === 'pickup'
                  ? 'Store Pickup at 125 Market Street, Downtown Springfield'
                  : 'Local Springfield Delivery'}
              </p>
            </div>

            <form onSubmit={handleCompleteOrder} className="space-y-4 text-xs">
              <div className="space-y-3">
                <div>
                  <label className="font-bold text-stone-800 block mb-1">Full Name *</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Sarah Johnson"
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-stone-200 text-stone-900 focus:outline-none focus:ring-1 focus:ring-[#2E7D32]"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="font-bold text-stone-800 block mb-1">Phone Number *</label>
                    <input
                      type="tel"
                      required
                      placeholder="+1 (415) 555-0100"
                      value={customerPhone}
                      onChange={(e) => setCustomerPhone(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-stone-200 text-stone-900 focus:outline-none focus:ring-1 focus:ring-[#2E7D32]"
                    />
                  </div>
                  <div>
                    <label className="font-bold text-stone-800 block mb-1">Email Address *</label>
                    <input
                      type="email"
                      required
                      placeholder="sarah@example.com"
                      value={customerEmail}
                      onChange={(e) => setCustomerEmail(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-stone-200 text-stone-900 focus:outline-none focus:ring-1 focus:ring-[#2E7D32]"
                    />
                  </div>
                </div>

                {fulfillmentType === 'delivery' && (
                  <div>
                    <label className="font-bold text-stone-800 block mb-1">Delivery Address *</label>
                    <input
                      type="text"
                      required
                      placeholder="Street address, Apt/Suite #, Springfield, CA"
                      value={deliveryAddress}
                      onChange={(e) => setDeliveryAddress(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-stone-200 text-stone-900 focus:outline-none focus:ring-1 focus:ring-[#2E7D32]"
                    />
                  </div>
                )}

                <div>
                  <label className="font-bold text-stone-800 block mb-1">Preferred Time:</label>
                  <select
                    value={pickupTime}
                    onChange={(e) => setPickupTime(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-stone-200 bg-stone-50 text-stone-900 focus:outline-none"
                  >
                    <option value="ASAP (15-20 mins)">ASAP (15-20 mins)</option>
                    <option value="In 30 Minutes">In 30 Minutes</option>
                    <option value="In 45 Minutes">In 45 Minutes</option>
                    <option value="In 1 Hour">In 1 Hour</option>
                  </select>
                </div>

                <div>
                  <label className="font-bold text-stone-800 block mb-1">Payment Method:</label>
                  <div className="grid grid-cols-3 gap-2">
                    <button
                      type="button"
                      onClick={() => setPaymentMethod('card')}
                      className={`p-2.5 rounded-xl border text-center font-bold transition-all ${
                        paymentMethod === 'card'
                          ? 'border-[#2E7D32] bg-emerald-50 text-[#2E7D32]'
                          : 'border-stone-200 text-stone-700'
                      }`}
                    >
                      Credit Card
                    </button>
                    <button
                      type="button"
                      onClick={() => setPaymentMethod('applepay')}
                      className={`p-2.5 rounded-xl border text-center font-bold transition-all ${
                        paymentMethod === 'applepay'
                          ? 'border-[#2E7D32] bg-emerald-50 text-[#2E7D32]'
                          : 'border-stone-200 text-stone-700'
                      }`}
                    >
                      Apple Pay
                    </button>
                    <button
                      type="button"
                      onClick={() => setPaymentMethod('counter')}
                      className={`p-2.5 rounded-xl border text-center font-bold transition-all ${
                        paymentMethod === 'counter'
                          ? 'border-[#2E7D32] bg-emerald-50 text-[#2E7D32]'
                          : 'border-stone-200 text-stone-700'
                      }`}
                    >
                      Pay In Store
                    </button>
                  </div>
                </div>
              </div>

              <div className="p-3 bg-stone-50 rounded-xl space-y-1 border border-stone-200">
                <div className="flex justify-between font-bold text-stone-900 text-sm">
                  <span>Total Due Now:</span>
                  <span className="text-[#2E7D32]">${total.toFixed(2)}</span>
                </div>
                <p className="text-[10px] text-stone-500">
                  Includes taxes, tips, and fees. Instant SMS updates sent to {customerPhone || 'your phone'}.
                </p>
              </div>

              <button
                type="submit"
                className="w-full py-4 rounded-2xl bg-[#2E7D32] hover:bg-[#236328] text-white font-bold text-sm shadow-xl shadow-emerald-950/40 transition-all flex items-center justify-center gap-2"
              >
                <CheckCircle className="w-5 h-5 text-amber-300" />
                <span>Place Order (${total.toFixed(2)})</span>
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
