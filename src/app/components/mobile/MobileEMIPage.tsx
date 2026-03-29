import { Link } from 'react-router';
import { ChevronLeft, Zap, Calculator } from 'lucide-react';
import { useState } from 'react';
import { formatPrice, calculateEMI } from '../../data/mockData';

export function MobileEMIPage() {
  const [price, setPrice] = useState(89999);
  const [down, setDown] = useState(10000);
  const [tenure, setTenure] = useState(12);
  const [rate, setRate] = useState(0);

  const principal = price - down;
  const emi = calculateEMI(principal, rate, tenure);
  const total = emi * tenure + down;
  const interest = total - price;

  return (
    <div className="bg-slate-50 min-h-full">
      {/* Header */}
      <div className="bg-white border-b border-slate-100 px-4 py-3 flex items-center gap-3">
        <Link to="/mobile/home" className="w-8 h-8 bg-slate-100 rounded-xl flex items-center justify-center">
          <ChevronLeft size={16} className="text-slate-700" />
        </Link>
        <div className="flex items-center gap-2">
          <Calculator size={16} className="text-blue-600" />
          <h2 className="font-bold text-slate-900">One-Tap EMI</h2>
        </div>
      </div>

      <div className="p-4 space-y-4">
        {/* Calculator */}
        <div className="bg-white rounded-2xl border border-slate-100 p-4 space-y-4">
          {/* Price */}
          <div>
            <div className="flex justify-between mb-1.5">
              <span className="text-xs font-medium text-slate-600">Product Price</span>
              <span className="text-xs font-bold text-blue-600">{formatPrice(price)}</span>
            </div>
            <input type="range" min={5000} max={200000} step={1000} value={price} onChange={e => setPrice(+e.target.value)} className="w-full h-2 rounded-full appearance-none accent-blue-600" />
          </div>

          {/* Down payment */}
          <div>
            <div className="flex justify-between mb-1.5">
              <span className="text-xs font-medium text-slate-600">Down Payment</span>
              <span className="text-xs font-bold text-green-600">{formatPrice(down)}</span>
            </div>
            <input type="range" min={0} max={price} step={1000} value={down} onChange={e => setDown(+e.target.value)} className="w-full h-2 rounded-full appearance-none accent-green-600" />
          </div>

          {/* Tenure */}
          <div>
            <span className="text-xs font-medium text-slate-600 block mb-2">Tenure</span>
            <div className="grid grid-cols-6 gap-1.5">
              {[3, 6, 9, 12, 18, 24].map(t => (
                <button
                  key={t}
                  onClick={() => setTenure(t)}
                  className={`py-2 rounded-xl text-xs font-semibold transition-colors ${tenure === t ? 'bg-blue-600 text-white' : 'border border-slate-200 text-slate-600'}`}
                >
                  {t}m
                </button>
              ))}
            </div>
          </div>

          {/* Interest toggle */}
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs font-medium text-slate-700">Zero-Cost EMI</p>
              <p className="text-xs text-slate-400">0% interest on select cards</p>
            </div>
            <label className="relative inline-flex items-center cursor-pointer">
              <input type="checkbox" checked={rate === 0} onChange={e => setRate(e.target.checked ? 0 : 14)} className="sr-only peer" />
              <div className="w-10 h-5 bg-slate-200 rounded-full peer peer-checked:bg-blue-600 after:content-[''] after:absolute after:top-0.5 after:left-0.5 after:bg-white after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:after:translate-x-5" />
            </label>
          </div>
        </div>

        {/* Result */}
        <div className="bg-gradient-to-br from-blue-600 to-blue-800 rounded-2xl p-5 text-center text-white">
          <p className="text-blue-200 text-xs mb-1">Monthly EMI</p>
          <p className="text-4xl font-bold">{formatPrice(emi)}</p>
          <p className="text-blue-200 text-xs mt-1">for {tenure} months</p>

          <div className="grid grid-cols-3 gap-3 mt-4">
            <div className="bg-white/10 rounded-xl p-2">
              <p className="text-xs text-blue-200">Loan</p>
              <p className="text-sm font-semibold">{formatPrice(principal)}</p>
            </div>
            <div className="bg-white/10 rounded-xl p-2">
              <p className="text-xs text-blue-200">Interest</p>
              <p className="text-sm font-semibold text-amber-300">{formatPrice(interest)}</p>
            </div>
            <div className="bg-white/10 rounded-xl p-2">
              <p className="text-xs text-blue-200">Total</p>
              <p className="text-sm font-semibold">{formatPrice(total)}</p>
            </div>
          </div>
        </div>

        {/* Quick tenure comparison */}
        <div className="bg-white rounded-2xl border border-slate-100 p-4">
          <h3 className="text-sm font-semibold text-slate-900 mb-3">Compare Plans</h3>
          <div className="space-y-2">
            {[3, 6, 12, 18, 24].map(t => {
              const e = calculateEMI(principal, rate, t);
              return (
                <button
                  key={t}
                  onClick={() => setTenure(t)}
                  className={`w-full flex items-center justify-between p-3 rounded-xl border transition-all ${tenure === t ? 'border-blue-500 bg-blue-50' : 'border-slate-100 hover:border-slate-200'}`}
                >
                  <span className="text-sm font-medium text-slate-700">{t} months</span>
                  <div className="text-right">
                    <span className="text-sm font-bold text-slate-900">{formatPrice(e)}/mo</span>
                    <span className="text-xs text-slate-400 block">Total: {formatPrice(e * t + down)}</span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        <Link to="/mobile/checkout" className="block w-full bg-blue-600 text-white py-4 rounded-2xl font-bold text-center text-sm">
          <span className="flex items-center justify-center gap-2">
            <Zap size={16} /> Apply This EMI Plan
          </span>
        </Link>
      </div>
    </div>
  );
}
