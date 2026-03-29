import { Link } from 'react-router';
import { Trash2, Plus, Minus, Zap, Shield, ChevronLeft } from 'lucide-react';
import { useState } from 'react';
import { SAMPLE_CART, formatPrice, Product } from '../../data/mockData';

export function MobileCartPage() {
  const [items, setItems] = useState(SAMPLE_CART);

  const total = items.reduce((s, i) => s + i.product.price * i.quantity, 0);

  const updateQty = (id: string, delta: number) => {
    setItems(prev => prev.map(i => i.product.id === id ? { ...i, quantity: Math.max(1, i.quantity + delta) } : i));
  };

  return (
    <div className="bg-slate-50 min-h-full">
      {/* Header */}
      <div className="bg-white border-b border-slate-100 px-4 py-3 flex items-center gap-3">
        <Link to="/mobile/browse" className="w-8 h-8 bg-slate-100 rounded-xl flex items-center justify-center">
          <ChevronLeft size={16} className="text-slate-700" />
        </Link>
        <h2 className="font-bold text-slate-900">Cart ({items.length})</h2>
      </div>

      <div className="p-4 space-y-3 pb-40">
        {items.map(item => (
          <div key={item.product.id} className="bg-white rounded-2xl border border-slate-100 p-3 flex gap-3">
            <img src={item.product.image} alt={item.product.name} className="w-16 h-16 rounded-xl object-cover bg-slate-50 flex-shrink-0" />
            <div className="flex-1 min-w-0">
              <p className="text-xs text-blue-600 font-medium">{item.product.brand}</p>
              <p className="text-sm font-semibold text-slate-900 line-clamp-2 leading-tight">{item.product.name}</p>
              <p className="text-base font-bold text-slate-900 mt-1">{formatPrice(item.product.price)}</p>
              <p className="text-xs text-slate-500 flex items-center gap-0.5">
                <Zap size={9} className="text-blue-500" /> EMI {formatPrice(item.product.emiMonthly)}/mo
              </p>
            </div>
            <div className="flex flex-col items-end justify-between">
              <button className="text-slate-300 hover:text-red-400 transition-colors" onClick={() => setItems(prev => prev.filter(i => i.product.id !== item.product.id))}>
                <Trash2 size={14} />
              </button>
              <div className="flex items-center gap-1.5">
                <button onClick={() => updateQty(item.product.id, -1)} className="w-6 h-6 border border-slate-200 rounded-lg flex items-center justify-center">
                  <Minus size={11} />
                </button>
                <span className="text-sm font-medium w-5 text-center">{item.quantity}</span>
                <button onClick={() => updateQty(item.product.id, 1)} className="w-6 h-6 border border-slate-200 rounded-lg flex items-center justify-center">
                  <Plus size={11} />
                </button>
              </div>
            </div>
          </div>
        ))}

        {/* Coupon */}
        <div className="bg-white rounded-2xl border border-slate-100 p-3">
          <div className="flex gap-2">
            <input placeholder="Coupon code" className="flex-1 px-3 py-2 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-1 focus:ring-blue-500" />
            <button className="px-3 py-2 bg-blue-600 text-white rounded-xl text-sm font-medium">Apply</button>
          </div>
        </div>

        {/* Summary */}
        <div className="bg-white rounded-2xl border border-slate-100 p-4 space-y-2">
          <h3 className="font-semibold text-slate-900 text-sm mb-3">Order Summary</h3>
          <div className="flex justify-between text-sm text-slate-600">
            <span>Subtotal</span>
            <span>{formatPrice(total)}</span>
          </div>
          <div className="flex justify-between text-sm text-green-600">
            <span>Shipping</span>
            <span>FREE</span>
          </div>
          <div className="border-t border-slate-100 pt-2 flex justify-between">
            <span className="font-bold text-slate-900">Total</span>
            <span className="font-bold text-slate-900">{formatPrice(total)}</span>
          </div>
          <div className="bg-blue-50 rounded-xl p-2 mt-1">
            <p className="text-xs text-blue-700 flex items-center gap-1">
              <Zap size={10} /> EMI option: {formatPrice(Math.round(total / 12))}/mo × 12 months
            </p>
          </div>
        </div>
      </div>

      {/* Bottom CTA */}
      <div className="fixed bottom-16 left-0 right-0 bg-white border-t border-slate-100 p-4">
        <Link to="/mobile/checkout" className="block w-full bg-blue-600 text-white py-4 rounded-2xl font-bold text-center text-sm">
          Checkout · {formatPrice(total)}
        </Link>
        <div className="flex items-center justify-center gap-1.5 mt-2 text-xs text-slate-400">
          <Shield size={10} className="text-green-500" /> OTP-secured checkout
        </div>
      </div>
    </div>
  );
}
