import { Link } from 'react-router';
import { CheckCircle2, Download, Share2, Package, ChevronRight, Star, Truck } from 'lucide-react';
import { useState } from 'react';
import { SAMPLE_CART, formatPrice } from '../../data/mockData';

export function MobilePaymentResultPage() {
  const [rated, setRated] = useState(0);
  const total = SAMPLE_CART.reduce((s, i) => s + i.product.price, 0);
  const orderId = 'ORD-2026-0893';
  const txnId = 'TXN-893-26';

  return (
    <div className="bg-slate-50 min-h-full">
      {/* Success header */}
      <div className="bg-gradient-to-br from-green-600 to-green-800 px-4 pt-4 pb-10 text-center">
        <div className="w-20 h-20 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-4 border-4 border-white/30">
          <CheckCircle2 size={40} className="text-white" />
        </div>
        <h2 className="text-white text-xl font-bold">Order Confirmed!</h2>
        <p className="text-green-200 text-sm mt-1">Payment of {formatPrice(total)} received</p>
        <div className="flex items-center justify-center gap-2 mt-3">
          <span className="bg-white/20 text-white text-xs px-3 py-1 rounded-full">{orderId}</span>
          <span className="bg-white/20 text-white text-xs px-3 py-1 rounded-full">{txnId}</span>
        </div>
      </div>

      <div className="px-4 -mt-5 space-y-4 pb-8">
        {/* Status card */}
        <div className="bg-white rounded-2xl border border-slate-100 overflow-hidden">
          {/* Delivery timeline */}
          <div className="p-4 border-b border-slate-100">
            <h3 className="text-sm font-semibold text-slate-900 mb-4 flex items-center gap-2">
              <Truck size={15} className="text-blue-600" /> Delivery Timeline
            </h3>
            <div className="relative pl-5">
              {[
                { label: 'Order Confirmed', time: 'Just now', done: true },
                { label: 'Processing & QC Check', time: 'Today, by 6 PM', done: false },
                { label: 'Dispatched', time: 'Mar 28, 2026', done: false },
                { label: 'Out for Delivery', time: 'Mar 29, 2026', done: false },
                { label: 'Delivered', time: 'Mar 29, 2026', done: false },
              ].map((step, i) => (
                <div key={i} className="relative mb-4 last:mb-0">
                  <div className={`absolute -left-5 top-1 w-3.5 h-3.5 rounded-full border-2 z-10 ${step.done ? 'bg-green-500 border-green-500' : 'bg-white border-slate-300'}`} />
                  {i < 4 && <div className={`absolute -left-3.5 top-4 w-0.5 h-5 ${step.done ? 'bg-green-400' : 'bg-slate-200'}`} />}
                  <div className="ml-2">
                    <p className={`text-xs font-semibold ${step.done ? 'text-green-700' : 'text-slate-700'}`}>{step.label}</p>
                    <p className="text-xs text-slate-400">{step.time}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Items */}
          <div className="p-4 border-b border-slate-100">
            <h3 className="text-sm font-semibold text-slate-900 mb-3">Items Ordered</h3>
            {SAMPLE_CART.map(item => (
              <div key={item.product.id} className="flex gap-3 mb-3 last:mb-0">
                <img src={item.product.image} alt={item.product.name} className="w-12 h-12 rounded-xl object-cover bg-slate-50" />
                <div className="flex-1">
                  <p className="text-xs font-semibold text-slate-900 line-clamp-1">{item.product.name}</p>
                  <p className="text-xs text-slate-500">{item.product.brand} · Qty: {item.quantity}</p>
                  <p className="text-sm font-bold text-slate-900 mt-0.5">{formatPrice(item.product.price)}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Payment summary */}
          <div className="p-4 space-y-2">
            <h3 className="text-sm font-semibold text-slate-900 mb-2">Payment Summary</h3>
            {[
              { label: 'Subtotal', value: formatPrice(total) },
              { label: 'Delivery', value: 'FREE', green: true },
              { label: 'Payment Method', value: 'Wallet + EMI' },
            ].map(r => (
              <div key={r.label} className="flex justify-between text-sm">
                <span className="text-slate-500">{r.label}</span>
                <span className={`font-semibold ${r.green ? 'text-green-600' : 'text-slate-900'}`}>{r.value}</span>
              </div>
            ))}
            <div className="border-t border-slate-100 pt-2 flex justify-between font-bold text-slate-900">
              <span>Total Paid</span>
              <span className="text-blue-700">{formatPrice(total)}</span>
            </div>
          </div>
        </div>

        {/* Rate experience */}
        <div className="bg-white rounded-2xl border border-slate-100 p-4 text-center">
          <p className="text-sm font-semibold text-slate-900 mb-1">Rate your experience</p>
          <p className="text-xs text-slate-400 mb-3">How was your shopping experience?</p>
          <div className="flex justify-center gap-3">
            {[1, 2, 3, 4, 5].map(s => (
              <button key={s} onClick={() => setRated(s)}>
                <Star size={28} className={`transition-colors ${s <= rated ? 'text-amber-400 fill-amber-400' : 'text-slate-300'}`} />
              </button>
            ))}
          </div>
          {rated > 0 && (
            <p className="text-xs text-green-600 mt-2 font-medium">
              {rated === 5 ? '🎉 Excellent!' : rated >= 4 ? '😊 Great!' : rated >= 3 ? '👍 Good' : '😕 We\'ll do better!'}
            </p>
          )}
        </div>

        {/* Package info */}
        <div className="bg-blue-50 border border-blue-100 rounded-2xl p-4 flex items-start gap-3">
          <Package size={16} className="text-blue-600 flex-shrink-0 mt-0.5" />
          <div>
            <p className="text-xs font-semibold text-blue-900">Secure Packaging Guaranteed</p>
            <p className="text-xs text-blue-600 mt-0.5">All items ship in anti-static, tamper-evident boxes. Includes 1-year warranty card & invoice.</p>
          </div>
        </div>

        {/* Actions */}
        <div className="grid grid-cols-2 gap-3">
          <button className="flex items-center justify-center gap-2 py-3.5 bg-white border border-slate-200 rounded-2xl text-sm font-medium text-slate-700">
            <Download size={15} className="text-blue-600" /> Invoice
          </button>
          <button className="flex items-center justify-center gap-2 py-3.5 bg-white border border-slate-200 rounded-2xl text-sm font-medium text-slate-700">
            <Share2 size={15} className="text-blue-600" /> Share
          </button>
        </div>

        <Link to="/mobile/home" className="block w-full bg-blue-600 text-white py-4 rounded-2xl font-bold text-center text-sm">
          Continue Shopping
        </Link>

        <Link to="/mobile/refund-tracking" className="flex items-center justify-center gap-1 text-xs text-slate-500">
          Need to return? Track refund <ChevronRight size={12} />
        </Link>
      </div>
    </div>
  );
}
