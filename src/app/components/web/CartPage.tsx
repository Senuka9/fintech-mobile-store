import { Link } from 'react-router';
import { Trash2, ShoppingCart, Zap, Shield, ChevronRight, Plus, Minus, Tag } from 'lucide-react';
import { useState } from 'react';
import { SAMPLE_CART, formatPrice, Product } from '../../data/mockData';

interface CartItemState { product: Product; quantity: number }

export function CartPage() {
  const [items, setItems] = useState<CartItemState[]>(SAMPLE_CART);
  const [coupon, setCoupon] = useState('');
  const [couponApplied, setCouponApplied] = useState(false);

  const subtotal = items.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
  const discount = couponApplied ? Math.round(subtotal * 0.05) : 0;
  const shipping = subtotal > 50000 ? 0 : 199;
  const total = subtotal - discount + shipping;
  const emiMonthly = Math.round(total / 12);

  const updateQty = (id: string, delta: number) => {
    setItems(prev => prev.map(i => i.product.id === id ? { ...i, quantity: Math.max(1, i.quantity + delta) } : i));
  };

  const removeItem = (id: string) => {
    setItems(prev => prev.filter(i => i.product.id !== id));
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
      {/* Breadcrumb */}
      <nav className="flex items-center gap-1.5 text-sm text-slate-500 mb-6">
        <Link to="/" className="hover:text-slate-700">Home</Link>
        <ChevronRight size={14} />
        <span className="text-slate-900 font-medium">Shopping Cart</span>
      </nav>

      <div className="flex items-center gap-2 mb-8">
        <ShoppingCart size={22} className="text-slate-900" />
        <h1 className="text-2xl font-bold text-slate-900">Shopping Cart</h1>
        <span className="ml-2 bg-blue-100 text-blue-700 text-sm px-2 py-0.5 rounded-full">{items.length} items</span>
      </div>

      {items.length === 0 ? (
        <div className="text-center py-20 bg-white rounded-2xl border border-slate-100">
          <ShoppingCart size={48} className="text-slate-300 mx-auto mb-4" />
          <h3 className="font-semibold text-slate-900 mb-2">Your cart is empty</h3>
          <p className="text-slate-500 mb-6">Add some products to continue</p>
          <Link to="/products" className="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-xl transition-colors">
            Browse Products
          </Link>
        </div>
      ) : (
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Cart items */}
          <div className="lg:col-span-2 space-y-4">
            {items.map((item) => (
              <div key={item.product.id} className="bg-white rounded-xl border border-slate-100 p-5 flex gap-4">
                <div className="w-24 h-24 rounded-xl overflow-hidden bg-slate-50 flex-shrink-0">
                  <img src={item.product.image} alt={item.product.name} className="w-full h-full object-cover" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <p className="text-xs text-blue-600 font-medium">{item.product.brand}</p>
                      <h3 className="font-semibold text-slate-900 mt-0.5">{item.product.name}</h3>
                      <p className="text-xs text-slate-500 mt-1">{item.product.shortSpecs[0]} · {item.product.shortSpecs[1]}</p>
                    </div>
                    <button onClick={() => removeItem(item.product.id)} className="text-slate-400 hover:text-red-500 transition-colors p-1">
                      <Trash2 size={16} />
                    </button>
                  </div>

                  <div className="flex items-center justify-between mt-3">
                    <div className="flex items-center gap-2">
                      <button onClick={() => updateQty(item.product.id, -1)} className="w-7 h-7 border border-slate-200 rounded-lg flex items-center justify-center hover:border-blue-400 hover:text-blue-600 transition-colors">
                        <Minus size={13} />
                      </button>
                      <span className="w-8 text-center text-sm font-medium text-slate-900">{item.quantity}</span>
                      <button onClick={() => updateQty(item.product.id, 1)} className="w-7 h-7 border border-slate-200 rounded-lg flex items-center justify-center hover:border-blue-400 hover:text-blue-600 transition-colors">
                        <Plus size={13} />
                      </button>
                    </div>
                    <div className="text-right">
                      <div className="font-bold text-slate-900">{formatPrice(item.product.price * item.quantity)}</div>
                      {item.product.originalPrice && (
                        <div className="text-xs text-slate-400 line-through">{formatPrice(item.product.originalPrice * item.quantity)}</div>
                      )}
                    </div>
                  </div>

                  <div className="flex items-center gap-1 mt-2 text-xs text-slate-500">
                    <Zap size={11} className="text-blue-500" />
                    EMI from {formatPrice(item.product.emiMonthly * item.quantity)}/month
                  </div>
                </div>
              </div>
            ))}

            {/* Coupon */}
            <div className="bg-white rounded-xl border border-slate-100 p-5">
              <h3 className="font-medium text-slate-900 mb-3 flex items-center gap-2">
                <Tag size={16} className="text-blue-600" /> Apply Coupon
              </h3>
              <div className="flex gap-2">
                <input
                  value={coupon}
                  onChange={e => setCoupon(e.target.value.toUpperCase())}
                  placeholder="Enter coupon code (try EMIFAST)"
                  className="flex-1 px-4 py-2.5 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 placeholder-slate-400"
                />
                <button
                  onClick={() => { if (coupon === 'EMIFAST') setCouponApplied(true); }}
                  className="px-4 py-2.5 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-sm font-medium transition-colors"
                >
                  Apply
                </button>
              </div>
              {couponApplied && (
                <p className="text-green-600 text-xs mt-2 flex items-center gap-1">
                  ✓ Coupon EMIFAST applied — 5% discount on order total
                </p>
              )}
            </div>
          </div>

          {/* Order summary */}
          <div className="space-y-4">
            <div className="bg-white rounded-xl border border-slate-100 p-5">
              <h3 className="font-semibold text-slate-900 mb-4">Order Summary</h3>
              <div className="space-y-3 text-sm">
                <div className="flex justify-between text-slate-600">
                  <span>Subtotal ({items.length} items)</span>
                  <span>{formatPrice(subtotal)}</span>
                </div>
                {discount > 0 && (
                  <div className="flex justify-between text-green-600">
                    <span>Coupon Discount (5%)</span>
                    <span>−{formatPrice(discount)}</span>
                  </div>
                )}
                <div className="flex justify-between text-slate-600">
                  <span>Shipping</span>
                  <span className={shipping === 0 ? 'text-green-600' : ''}>{shipping === 0 ? 'FREE' : formatPrice(shipping)}</span>
                </div>
                <div className="border-t border-slate-100 pt-3 flex justify-between">
                  <span className="font-semibold text-slate-900">Total</span>
                  <span className="font-bold text-lg text-slate-900">{formatPrice(total)}</span>
                </div>
              </div>

              {/* EMI preview */}
              <div className="mt-4 bg-blue-50 border border-blue-100 rounded-lg p-3">
                <p className="text-xs font-medium text-blue-800 flex items-center gap-1">
                  <Zap size={11} /> EMI Option Available
                </p>
                <p className="text-sm text-blue-700 mt-1 font-semibold">
                  Pay {formatPrice(emiMonthly)}/month × 12 months
                </p>
                <p className="text-xs text-blue-500 mt-0.5">No-cost EMI on select bank cards</p>
              </div>

              <Link to="/checkout" className="mt-4 block w-full bg-blue-600 hover:bg-blue-700 text-white py-3.5 rounded-xl font-medium text-center transition-colors shadow-sm">
                Proceed to Checkout
              </Link>

              <div className="mt-3 flex items-center justify-center gap-1.5 text-xs text-slate-400">
                <Shield size={11} />
                OTP-Secured · SSL Encrypted
              </div>
            </div>

            {/* Saved */}
            {(discount > 0 || subtotal > 50000) && (
              <div className="bg-green-50 border border-green-200 rounded-xl p-4 text-sm text-green-700">
                <p className="font-medium mb-1">🎉 You're saving</p>
                <p className="text-lg font-bold">{formatPrice(discount + (shipping === 0 ? 199 : 0))}</p>
                <p className="text-xs text-green-600 mt-0.5">Through discount + free shipping</p>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
