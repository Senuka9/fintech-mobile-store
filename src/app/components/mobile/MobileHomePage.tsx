import { Link } from 'react-router';
import { Bell, Search, ChevronRight, Zap, Shield, TrendingDown } from 'lucide-react';
import { PRODUCTS, formatPrice } from '../../data/mockData';

export function MobileHomePage() {
  const featuredPhones = PRODUCTS.filter(p => p.category === 'phones').slice(0, 4);
  const accessories = PRODUCTS.filter(p => p.category === 'accessories').slice(0, 3);

  return (
    <div className="bg-slate-50 min-h-full">
      {/* Header */}
      <div className="bg-gradient-to-br from-slate-900 to-blue-900 px-4 pb-6 pt-2">
        <div className="flex items-center justify-between mb-4">
          <div>
            <p className="text-slate-400 text-xs">Good morning</p>
            <h2 className="text-white font-bold">Aryan Mehta 👋</h2>
          </div>
          <Link to="/mobile/notifications" className="relative w-9 h-9 bg-white/10 rounded-xl flex items-center justify-center">
            <Bell size={18} className="text-white" />
            <span className="absolute -top-0.5 -right-0.5 w-4 h-4 bg-red-500 text-white text-xs rounded-full flex items-center justify-center" style={{ fontSize: 9 }}>3</span>
          </Link>
        </div>

        {/* Search */}
        <div className="flex items-center gap-2 bg-white/10 border border-white/20 rounded-2xl px-4 py-2.5">
          <Search size={15} className="text-slate-400" />
          <span className="text-slate-400 text-sm">Search phones, tablets...</span>
        </div>

        {/* Wallet preview */}
        <div className="mt-4 bg-white/10 border border-white/20 rounded-2xl p-3 flex items-center justify-between">
          <div>
            <p className="text-slate-400 text-xs">Wallet Balance</p>
            <p className="text-white font-bold">₹12,450</p>
          </div>
          <div className="flex items-center gap-1">
            <Shield size={12} className="text-green-400" />
            <span className="text-green-400 text-xs font-medium">Verified</span>
          </div>
          <Link to="/mobile/wallet" className="bg-blue-600 text-white text-xs px-3 py-1.5 rounded-xl">
            Pay
          </Link>
        </div>
      </div>

      <div className="px-4 -mt-3">
        {/* Categories */}
        <div className="flex gap-3 mb-5 overflow-x-auto pb-1 pt-3">
          {[
            { label: 'Phones', emoji: '📱', href: '/mobile/browse?cat=phones' },
            { label: 'Tablets', emoji: '💻', href: '/mobile/browse?cat=tablets' },
            { label: 'Accessories', emoji: '🎧', href: '/mobile/browse?cat=accessories' },
            { label: 'EMI', emoji: '💳', href: '/mobile/emi' },
          ].map(cat => (
            <Link
              key={cat.label}
              to={cat.href}
              className="flex-shrink-0 flex flex-col items-center gap-1.5 bg-white border border-slate-100 rounded-2xl px-4 py-3 shadow-sm"
            >
              <span className="text-2xl">{cat.emoji}</span>
              <span className="text-xs font-medium text-slate-700">{cat.label}</span>
            </Link>
          ))}
        </div>

        {/* Featured banner */}
        <div className="bg-gradient-to-r from-blue-600 to-blue-800 rounded-2xl p-4 mb-5 overflow-hidden relative">
          <div className="relative z-10">
            <span className="bg-white/20 text-white text-xs px-2 py-0.5 rounded-full">New Launch</span>
            <h3 className="text-white font-bold mt-2 text-base">NovaTech Pro X 5G</h3>
            <p className="text-blue-200 text-xs mb-3">EMI from ₹4,166/mo</p>
            <Link to="/mobile/product/p1" className="inline-block bg-white text-blue-700 text-xs font-semibold px-4 py-2 rounded-xl">
              View Deal
            </Link>
          </div>
          <div className="absolute right-0 bottom-0 w-32 h-24 opacity-20">
            <img src={PRODUCTS[0].image} alt="" className="w-full h-full object-cover" />
          </div>
        </div>

        {/* Flash deals */}
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-1.5">
            <TrendingDown size={15} className="text-red-500" />
            <h3 className="font-bold text-slate-900 text-sm">Price Drops</h3>
          </div>
          <Link to="/mobile/browse" className="text-xs text-blue-600 flex items-center gap-0.5">
            All <ChevronRight size={12} />
          </Link>
        </div>
        <div className="grid grid-cols-2 gap-3 mb-5">
          {featuredPhones.slice(0, 2).map(p => (
            <Link key={p.id} to={`/mobile/product/${p.id}`} className="bg-white rounded-2xl border border-slate-100 overflow-hidden">
              <div className="h-28 bg-slate-50 relative">
                <img src={p.image} alt={p.name} className="w-full h-full object-cover" />
                {p.originalPrice && (
                  <span className="absolute top-2 right-2 bg-green-500 text-white text-xs px-1.5 py-0.5 rounded-lg">
                    -{Math.round(((p.originalPrice - p.price) / p.originalPrice) * 100)}%
                  </span>
                )}
              </div>
              <div className="p-3">
                <p className="text-xs text-slate-500">{p.brand}</p>
                <p className="text-xs font-semibold text-slate-900 line-clamp-2 leading-tight">{p.name}</p>
                <p className="text-sm font-bold text-slate-900 mt-1">{formatPrice(p.price)}</p>
                <p className="text-xs text-blue-600 flex items-center gap-0.5 mt-0.5">
                  <Zap size={9} /> EMI {formatPrice(p.emiMonthly)}/mo
                </p>
              </div>
            </Link>
          ))}
        </div>

        {/* EMI Quick access */}
        <Link to="/mobile/emi" className="flex items-center gap-3 bg-blue-50 border border-blue-100 rounded-2xl p-4 mb-5">
          <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center flex-shrink-0">
            <Zap size={18} className="text-white" />
          </div>
          <div>
            <p className="text-sm font-semibold text-blue-900">One-Tap EMI</p>
            <p className="text-xs text-blue-600">Calculate & apply instantly</p>
          </div>
          <ChevronRight size={16} className="text-blue-400 ml-auto" />
        </Link>

        {/* Security notice */}
        <Link to="/mobile/fraud-alert" className="flex items-center gap-3 bg-amber-50 border border-amber-200 rounded-2xl p-4 mb-5">
          <Shield size={18} className="text-amber-600 flex-shrink-0" />
          <div className="flex-1">
            <p className="text-xs font-semibold text-amber-800">Security Alert</p>
            <p className="text-xs text-amber-600">New login from unrecognised device</p>
          </div>
          <ChevronRight size={14} className="text-amber-400" />
        </Link>

        {/* Accessories */}
        <div className="flex items-center justify-between mb-3">
          <h3 className="font-bold text-slate-900 text-sm">Accessories</h3>
          <Link to="/mobile/browse?cat=accessories" className="text-xs text-blue-600 flex items-center gap-0.5">
            All <ChevronRight size={12} />
          </Link>
        </div>
        <div className="space-y-2 mb-6">
          {accessories.map(p => (
            <Link key={p.id} to={`/mobile/product/${p.id}`} className="flex gap-3 bg-white rounded-2xl border border-slate-100 p-3">
              <img src={p.image} alt={p.name} className="w-14 h-14 rounded-xl object-cover flex-shrink-0 bg-slate-50" />
              <div className="flex-1 min-w-0">
                <p className="text-xs text-slate-500">{p.brand}</p>
                <p className="text-sm font-semibold text-slate-900 line-clamp-1">{p.name}</p>
                <p className="text-sm font-bold text-slate-900">{formatPrice(p.price)}</p>
              </div>
              <ChevronRight size={16} className="text-slate-400 self-center" />
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
