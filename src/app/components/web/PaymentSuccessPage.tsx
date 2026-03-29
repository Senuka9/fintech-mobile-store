import { Link } from 'react-router';
import { CheckCircle2, Download, Package, Bell, Home, BarChart2 } from 'lucide-react';
import { PRODUCTS, formatPrice } from '../../data/mockData';

export function PaymentSuccessPage() {
  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center p-4">
      <div className="w-full max-w-lg">
        <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden">
          {/* Success header */}
          <div className="bg-gradient-to-br from-green-600 to-green-700 p-8 text-center">
            <div className="w-18 h-18 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-4" style={{ width: 72, height: 72 }}>
              <CheckCircle2 size={40} className="text-white" />
            </div>
            <h1 className="text-2xl font-bold text-white mb-1">Payment Successful!</h1>
            <p className="text-green-100 text-sm">Your order has been placed and payment confirmed.</p>
          </div>

          {/* Order details */}
          <div className="p-6 space-y-4">
            <div className="bg-slate-50 rounded-xl p-4 space-y-3">
              <div className="flex justify-between text-sm">
                <span className="text-slate-500">Order ID</span>
                <span className="font-semibold text-slate-900 font-mono">ORD-2026-0893</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-slate-500">Transaction ID</span>
                <span className="font-semibold text-slate-900 font-mono">TXN-2026-0893</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-slate-500">Amount Paid</span>
                <span className="font-bold text-green-600">₹98,998</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-slate-500">Payment Method</span>
                <span className="font-medium text-slate-900">UPI · Google Pay</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-slate-500">OTP Verified</span>
                <span className="font-medium text-green-600 flex items-center gap-1">
                  <CheckCircle2 size={12} /> Confirmed
                </span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-slate-500">Date & Time</span>
                <span className="text-slate-700">Mar 26, 2026 · 14:22 IST</span>
              </div>
            </div>

            {/* Items */}
            <div>
              <h3 className="text-sm font-semibold text-slate-900 mb-3">Items Ordered</h3>
              <div className="space-y-2">
                {[PRODUCTS[0], PRODUCTS[9]].map(product => (
                  <div key={product.id} className="flex gap-3 bg-slate-50 rounded-xl p-3">
                    <img src={product.image} alt={product.name} className="w-12 h-12 rounded-lg object-cover bg-slate-100 flex-shrink-0" />
                    <div className="flex-1 min-w-0">
                      <p className="text-xs text-slate-500">{product.brand}</p>
                      <p className="text-sm font-medium text-slate-900 truncate">{product.name}</p>
                    </div>
                    <p className="text-sm font-semibold text-slate-900">{formatPrice(product.price)}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Delivery */}
            <div className="bg-blue-50 border border-blue-100 rounded-xl p-4">
              <div className="flex items-center gap-2 mb-2">
                <Package size={16} className="text-blue-600" />
                <span className="text-sm font-semibold text-blue-800">Estimated Delivery</span>
              </div>
              <p className="text-sm text-blue-700">March 29 – April 1, 2026</p>
              <p className="text-xs text-blue-500 mt-0.5">To: 14B, Pratap Nagar, Mumbai 400008</p>
            </div>

            {/* Push notifications */}
            <div className="bg-amber-50 border border-amber-100 rounded-xl p-4">
              <div className="flex items-center gap-2 mb-1">
                <Bell size={15} className="text-amber-600" />
                <span className="text-sm font-medium text-amber-800">You'll be notified for</span>
              </div>
              <div className="text-xs text-amber-700 space-y-0.5 mt-1">
                <p>· Order packed & dispatched</p>
                <p>· Out for delivery</p>
                <p>· Delivered confirmation</p>
              </div>
            </div>

            {/* Actions */}
            <div className="grid grid-cols-2 gap-3">
              <button className="flex items-center justify-center gap-2 py-3 border border-slate-200 rounded-xl text-sm font-medium text-slate-700 hover:bg-slate-50 transition-colors">
                <Download size={15} /> Invoice PDF
              </button>
              <Link to="/transactions" className="flex items-center justify-center gap-2 py-3 border border-slate-200 rounded-xl text-sm font-medium text-slate-700 hover:bg-slate-50 transition-colors">
                <BarChart2 size={15} /> Track Order
              </Link>
            </div>

            <Link to="/" className="flex items-center justify-center gap-2 w-full py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-xl font-medium transition-colors">
              <Home size={16} /> Continue Shopping
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
