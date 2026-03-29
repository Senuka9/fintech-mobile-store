import { Link } from 'react-router';
import { ChevronLeft, ChevronRight, Shield, Lock, MapPin, CreditCard } from 'lucide-react';
import { useState } from 'react';
import { SAMPLE_CART, formatPrice } from '../../data/mockData';

export function MobileCheckoutPage() {
  const [paymentMethod, setPaymentMethod] = useState('wallet');
  const total = SAMPLE_CART.reduce((s, i) => s + i.product.price, 0);

  return (
    <div className="bg-slate-50 min-h-full">
      {/* Header */}
      <div className="bg-white border-b border-slate-100 px-4 py-3 flex items-center gap-3">
        <Link to="/mobile/cart" className="w-8 h-8 bg-slate-100 rounded-xl flex items-center justify-center">
          <ChevronLeft size={16} className="text-slate-700" />
        </Link>
        <h2 className="font-bold text-slate-900">Checkout</h2>
        <div className="ml-auto flex items-center gap-1 text-xs text-slate-400">
          <Lock size={10} className="text-green-500" /> Secure
        </div>
      </div>

      <div className="p-4 space-y-4 pb-36">
        {/* Delivery */}
        <div className="bg-white rounded-2xl border border-slate-100 p-4">
          <div className="flex items-center justify-between mb-3">
            <h3 className="font-semibold text-slate-900 text-sm flex items-center gap-2">
              <MapPin size={15} className="text-blue-600" /> Delivery Address
            </h3>
            <button className="text-xs text-blue-600">Change</button>
          </div>
          <div className="bg-blue-50 border border-blue-200 rounded-xl p-3">
            <div className="flex items-center gap-2 mb-1">
              <p className="text-sm font-semibold text-slate-900">Aryan Mehta</p>
              <span className="text-xs bg-blue-600 text-white px-1.5 py-0.5 rounded-md">Home</span>
            </div>
            <p className="text-xs text-slate-600">14B, Pratap Nagar, Mumbai, MH 400008</p>
            <p className="text-xs text-slate-500 mt-0.5">+91 98765 43210</p>
          </div>
        </div>

        {/* Order items */}
        <div className="bg-white rounded-2xl border border-slate-100 p-4">
          <h3 className="font-semibold text-slate-900 text-sm mb-3">Order Items</h3>
          {SAMPLE_CART.map(item => (
            <div key={item.product.id} className="flex gap-3 mb-3 last:mb-0">
              <img src={item.product.image} alt={item.product.name} className="w-12 h-12 rounded-xl object-cover bg-slate-50 flex-shrink-0" />
              <div className="flex-1 min-w-0">
                <p className="text-xs font-semibold text-slate-900 line-clamp-1">{item.product.name}</p>
                <p className="text-sm font-bold text-slate-900">{formatPrice(item.product.price)}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Payment */}
        <div className="bg-white rounded-2xl border border-slate-100 p-4">
          <h3 className="font-semibold text-slate-900 text-sm flex items-center gap-2 mb-3">
            <CreditCard size={15} className="text-blue-600" /> Payment Method
          </h3>
          <div className="space-y-2">
            {[
              { id: 'wallet', label: 'FinTech Wallet', sub: 'Balance: ₹12,450', icon: '👜' },
              { id: 'upi', label: 'UPI', sub: 'Google Pay · PhonePe', icon: '📱' },
              { id: 'card', label: 'Credit Card', sub: 'HDFC •••• 4521', icon: '💳' },
              { id: 'emi', label: 'No-Cost EMI', sub: '3-24 months', icon: '📊' },
            ].map(m => (
              <label key={m.id} className={`flex items-center gap-3 p-3 rounded-xl border-2 cursor-pointer transition-all ${paymentMethod === m.id ? 'border-blue-500 bg-blue-50' : 'border-slate-100'}`}>
                <input type="radio" name="pm" value={m.id} checked={paymentMethod === m.id} onChange={() => setPaymentMethod(m.id)} className="w-4 h-4 text-blue-600" />
                <span className="text-lg">{m.icon}</span>
                <div>
                  <p className="text-sm font-medium text-slate-900">{m.label}</p>
                  <p className="text-xs text-slate-500">{m.sub}</p>
                </div>
              </label>
            ))}
          </div>
        </div>

        {/* Summary */}
        <div className="bg-white rounded-2xl border border-slate-100 p-4 space-y-2">
          <h3 className="font-semibold text-slate-900 text-sm mb-2">Price Summary</h3>
          <div className="flex justify-between text-sm text-slate-600">
            <span>Subtotal</span><span>{formatPrice(total)}</span>
          </div>
          <div className="flex justify-between text-sm text-green-600">
            <span>Shipping</span><span>FREE</span>
          </div>
          <div className="border-t border-slate-100 pt-2 flex justify-between font-bold text-slate-900">
            <span>Total</span><span>{formatPrice(total)}</span>
          </div>
        </div>
      </div>

      {/* Bottom */}
      <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-slate-100 p-4 pb-6">
        <div className="flex items-center justify-between mb-2">
          <span className="text-sm text-slate-600">Total</span>
          <span className="font-bold text-slate-900">{formatPrice(total)}</span>
        </div>
        <Link to="/mobile/otp" className="block w-full bg-blue-600 text-white py-4 rounded-2xl font-bold text-center text-sm">
          <span className="flex items-center justify-center gap-2">
            <Lock size={15} /> Confirm & Verify OTP
          </span>
        </Link>
        <div className="flex items-center justify-center gap-1.5 mt-2 text-xs text-slate-400">
          <Shield size={10} className="text-green-500" /> PCI-DSS · SSL · OTP verified
        </div>
      </div>
    </div>
  );
}
