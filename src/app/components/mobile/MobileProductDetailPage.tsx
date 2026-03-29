import { useParams, Link } from 'react-router';
import { ChevronLeft, Star, ShoppingCart, Zap, Shield, Share2, Heart } from 'lucide-react';
import { PRODUCTS, formatPrice } from '../../data/mockData';
import { useState } from 'react';

export function MobileProductDetailPage() {
  const { id } = useParams();
  const product = PRODUCTS.find(p => p.id === id) || PRODUCTS[0];
  const [activeTab, setActiveTab] = useState<'overview' | 'specs'>('overview');

  return (
    <div className="bg-white min-h-full">
      {/* Image + header */}
      <div className="relative">
        <div className="flex items-center justify-between px-4 py-3 absolute top-0 left-0 right-0 z-10">
          <Link to="/mobile/browse" className="w-8 h-8 bg-white/90 rounded-xl flex items-center justify-center shadow-sm">
            <ChevronLeft size={18} className="text-slate-900" />
          </Link>
          <div className="flex gap-2">
            <button className="w-8 h-8 bg-white/90 rounded-xl flex items-center justify-center shadow-sm">
              <Heart size={16} className="text-slate-600" />
            </button>
            <button className="w-8 h-8 bg-white/90 rounded-xl flex items-center justify-center shadow-sm">
              <Share2 size={16} className="text-slate-600" />
            </button>
          </div>
        </div>

        <div className="h-56 bg-slate-50">
          <img src={product.image} alt={product.name} className="w-full h-full object-cover" />
        </div>
      </div>

      {/* Info */}
      <div className="px-4 pt-4 pb-32">
        <div className="flex items-center justify-between mb-1">
          <span className="text-xs text-blue-600 font-medium">{product.brand}</span>
          {product.badge && <span className="text-xs bg-blue-600 text-white px-2 py-0.5 rounded-lg">{product.badge}</span>}
        </div>

        <h1 className="font-bold text-slate-900 text-base mb-2">{product.name}</h1>

        <div className="flex items-center gap-2 mb-3">
          <div className="flex gap-0.5">
            {[...Array(5)].map((_, i) => (
              <Star key={i} size={12} className={i < Math.floor(product.rating) ? 'text-amber-400 fill-amber-400' : 'text-slate-200'} />
            ))}
          </div>
          <span className="text-xs text-slate-500">{product.rating} · {product.reviews.toLocaleString()} reviews</span>
        </div>

        {/* Price */}
        <div className="bg-slate-50 rounded-2xl p-4 mb-4">
          <div className="flex items-baseline gap-2 mb-1">
            <span className="text-2xl font-bold text-slate-900">{formatPrice(product.price)}</span>
            {product.originalPrice && (
              <span className="text-sm text-slate-400 line-through">{formatPrice(product.originalPrice)}</span>
            )}
          </div>
          <div className="flex items-center gap-1 text-xs text-slate-500">
            <Zap size={11} className="text-blue-600" />
            EMI from <span className="text-blue-600 font-semibold">{formatPrice(product.emiMonthly)}/mo</span>
          </div>
        </div>

        {/* Key specs */}
        <div className="grid grid-cols-2 gap-2 mb-4">
          {product.shortSpecs.map(spec => (
            <div key={spec} className="flex items-center gap-1.5 bg-slate-50 rounded-xl px-3 py-2">
              <span className="text-xs text-slate-600">{spec}</span>
            </div>
          ))}
        </div>

        {/* Tabs */}
        <div className="flex border border-slate-100 rounded-xl overflow-hidden mb-4">
          {(['overview', 'specs'] as const).map(tab => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`flex-1 py-2.5 text-xs font-medium capitalize transition-colors ${activeTab === tab ? 'bg-blue-600 text-white' : 'text-slate-500'}`}
            >
              {tab === 'overview' ? 'Overview' : 'Full Specs'}
            </button>
          ))}
        </div>

        {activeTab === 'overview' && (
          <div className="space-y-3">
            {Object.entries(product.specs).slice(0, 5).map(([k, v]) => (
              <div key={k} className="flex justify-between border-b border-slate-50 pb-2">
                <span className="text-xs text-slate-500">{k}</span>
                <span className="text-xs font-medium text-slate-900 text-right max-w-40">{v}</span>
              </div>
            ))}
          </div>
        )}

        {activeTab === 'specs' && (
          <div className="space-y-2">
            {Object.entries(product.specs).map(([k, v]) => (
              <div key={k} className="flex justify-between border-b border-slate-50 pb-2">
                <span className="text-xs text-slate-500">{k}</span>
                <span className="text-xs font-medium text-slate-900 text-right max-w-40">{v}</span>
              </div>
            ))}
          </div>
        )}

        {/* Trust */}
        <div className="mt-4 flex items-center gap-1.5 text-xs text-slate-400">
          <Shield size={11} className="text-green-500" />
          OTP-verified purchase · 10-day return
        </div>
      </div>

      {/* Fixed bottom CTAs */}
      <div className="fixed bottom-16 left-0 right-0 bg-white border-t border-slate-100 p-4 flex gap-3">
        <Link to="/mobile/cart" className="flex-1 flex items-center justify-center gap-2 border-2 border-blue-600 text-blue-600 py-3 rounded-2xl font-semibold text-sm">
          <ShoppingCart size={16} /> Cart
        </Link>
        <Link to="/mobile/checkout" className="flex-1 flex items-center justify-center gap-2 bg-blue-600 text-white py-3 rounded-2xl font-semibold text-sm">
          <Zap size={16} /> Buy Now
        </Link>
      </div>
    </div>
  );
}
