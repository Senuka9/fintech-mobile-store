import { Link } from 'react-router';
import { Shield, Zap, CreditCard, ChevronRight, Star, TrendingDown, ArrowRight, CheckCircle2 } from 'lucide-react';
import { PRODUCTS, formatPrice } from '../../data/mockData';
import { ProductCard } from '../shared/ProductCard';

export function HomePage() {
  const featured = PRODUCTS.filter(p => p.category === 'phones').slice(0, 4);
  const tablets = PRODUCTS.filter(p => p.category === 'tablets').slice(0, 3);
  const accessories = PRODUCTS.filter(p => p.category === 'accessories').slice(0, 4);

  return (
    <div>
      {/* Hero */}
      <section className="bg-gradient-to-br from-slate-900 via-slate-800 to-blue-900 text-white">
        <div className="max-w-7xl mx-auto px-6 py-16 grid md:grid-cols-2 gap-12 items-center">
          <div>
            <div className="inline-flex items-center gap-2 bg-blue-600/20 border border-blue-500/30 text-blue-300 text-sm px-3 py-1.5 rounded-full mb-6">
              <Shield size={13} />
              Secured Fintech-Grade Checkout
            </div>
            <h1 className="text-4xl md:text-5xl font-bold text-white leading-tight mb-4">
              Shop Smarter.<br />
              <span className="text-blue-400">Pay Securely.</span>
            </h1>
            <p className="text-slate-300 text-lg mb-8 leading-relaxed">
              Premium mobile phones, tablets & accessories with OTP-verified payments, zero-cost EMI, and real-time fraud protection.
            </p>
            <div className="flex flex-wrap gap-3 mb-8">
              <Link to="/products" className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-xl font-medium transition-colors shadow-lg shadow-blue-600/30">
                Browse Phones <ArrowRight size={16} />
              </Link>
              <Link to="/emi-calculator" className="flex items-center gap-2 bg-white/10 hover:bg-white/20 border border-white/20 text-white px-6 py-3 rounded-xl font-medium transition-colors">
                <Zap size={16} /> EMI Calculator
              </Link>
            </div>
            <div className="flex items-center gap-6">
              {[
                { icon: <Shield size={14} />, text: 'SSL Secured' },
                { icon: <CheckCircle2 size={14} />, text: 'OTP Verified' },
                { icon: <CreditCard size={14} />, text: 'Zero-Cost EMI' },
              ].map(({ icon, text }) => (
                <div key={text} className="flex items-center gap-1.5 text-sm text-slate-400">
                  <span className="text-blue-400">{icon}</span>
                  {text}
                </div>
              ))}
            </div>
          </div>

          <div className="relative hidden md:block">
            <div className="relative z-10">
              <div className="bg-slate-800/50 border border-slate-700 backdrop-blur rounded-2xl p-6">
                <img
                  src={PRODUCTS[0].image}
                  alt="Featured phone"
                  className="w-full h-72 object-cover rounded-xl"
                />
                <div className="mt-4 flex items-center justify-between">
                  <div>
                    <p className="text-slate-400 text-sm">NovaTech Pro X 5G</p>
                    <p className="text-white text-xl font-bold">{formatPrice(89999)}</p>
                    <p className="text-blue-400 text-sm flex items-center gap-1"><Zap size={12} /> EMI from ₹4,166/mo</p>
                  </div>
                  <Link to="/products/p1" className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg text-sm transition-colors">
                    View Deal
                  </Link>
                </div>
              </div>
            </div>
            {/* Floating security badge */}
            <div className="absolute -top-4 -right-4 z-20 bg-green-600 text-white rounded-xl px-3 py-2 shadow-lg text-sm flex items-center gap-2">
              <Shield size={14} />
              Verified Secure
            </div>
          </div>
        </div>
      </section>

      {/* Category nav */}
      <section className="bg-white border-b border-slate-100 sticky top-16 z-40">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex items-center gap-2 overflow-x-auto py-3 scrollbar-none">
            {[
              { label: 'All Products', href: '/products', count: 13 },
              { label: 'Mobile Phones', href: '/products?cat=phones', count: 6 },
              { label: 'Tablets', href: '/products?cat=tablets', count: 3 },
              { label: 'Accessories', href: '/products?cat=accessories', count: 4 },
              { label: '5G Phones', href: '/products?filter=5g', count: 5 },
              { label: 'EMI Available', href: '/products?filter=emi', count: 12 },
              { label: 'Best Sellers', href: '/products?filter=bestseller', count: 4 },
            ].map((cat) => (
              <Link
                key={cat.label}
                to={cat.href}
                className="flex-shrink-0 flex items-center gap-1.5 px-4 py-1.5 rounded-full text-sm border border-slate-200 hover:border-blue-400 hover:text-blue-600 text-slate-600 transition-colors bg-slate-50 hover:bg-blue-50"
              >
                {cat.label}
                <span className="text-xs text-slate-400">({cat.count})</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-6 py-10 space-y-14">
        {/* Featured phones */}
        <section>
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="text-2xl font-bold text-slate-900">Featured Phones</h2>
              <p className="text-slate-500 text-sm mt-1">Top picks with secure EMI & OTP payment</p>
            </div>
            <Link to="/products?cat=phones" className="flex items-center gap-1 text-blue-600 hover:text-blue-700 text-sm font-medium">
              View All <ChevronRight size={16} />
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {featured.map(p => <ProductCard key={p.id} product={p} />)}
          </div>
        </section>

        {/* EMI Banner */}
        <section className="rounded-2xl bg-gradient-to-r from-blue-600 to-blue-800 text-white overflow-hidden">
          <div className="p-8 grid md:grid-cols-2 gap-8 items-center">
            <div>
              <div className="flex items-center gap-2 bg-white/20 rounded-full px-3 py-1 text-sm w-fit mb-4">
                <Zap size={13} /> Limited Offer
              </div>
              <h2 className="text-2xl font-bold mb-3">Zero-Cost EMI on Premium Phones</h2>
              <p className="text-blue-100 mb-6">Get the latest phones with 0% interest EMI plans. No hidden fees. OTP-secured transactions.</p>
              <Link to="/emi-calculator" className="inline-flex items-center gap-2 bg-white text-blue-700 hover:bg-blue-50 px-6 py-3 rounded-xl font-medium transition-colors">
                <CreditCard size={16} /> Calculate Your EMI
              </Link>
            </div>
            <div className="grid grid-cols-3 gap-4 text-center">
              {[
                { value: '₹0', label: 'Processing Fee' },
                { value: '24mo', label: 'Max Tenure' },
                { value: 'OTP', label: 'Verified Secure' },
              ].map(item => (
                <div key={item.label} className="bg-white/10 border border-white/20 rounded-xl p-4">
                  <div className="text-2xl font-bold">{item.value}</div>
                  <div className="text-sm text-blue-200 mt-1">{item.label}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Tablets */}
        <section>
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="text-2xl font-bold text-slate-900">Tablets</h2>
              <p className="text-slate-500 text-sm mt-1">Power and portability in one device</p>
            </div>
            <Link to="/products?cat=tablets" className="flex items-center gap-1 text-blue-600 hover:text-blue-700 text-sm font-medium">
              View All <ChevronRight size={16} />
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
            {tablets.map(p => <ProductCard key={p.id} product={p} />)}
          </div>
        </section>

        {/* Security trust section */}
        <section className="bg-white rounded-2xl border border-slate-100 p-8">
          <div className="text-center mb-8">
            <h2 className="text-2xl font-bold text-slate-900">Built on Fintech-Grade Security</h2>
            <p className="text-slate-500 mt-2">Every transaction is protected by multiple security layers</p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {[
              { icon: '🔒', title: 'OTP Verification', desc: 'Every payment requires OTP confirmation' },
              { icon: '🛡️', title: 'Fraud Detection', desc: 'Real-time AI-powered anomaly detection' },
              { icon: '📱', title: 'Biometric Login', desc: 'Fingerprint & Face ID on mobile app' },
              { icon: '💳', title: 'PCI-DSS Compliant', desc: 'Highest payment security standard' },
            ].map((item) => (
              <div key={item.title} className="text-center p-4 rounded-xl border border-slate-100 hover:border-blue-200 transition-colors">
                <div className="text-3xl mb-3">{item.icon}</div>
                <h3 className="font-semibold text-slate-900 text-sm mb-1">{item.title}</h3>
                <p className="text-xs text-slate-500 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Price drops */}
        <section>
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-2">
              <TrendingDown size={20} className="text-green-600" />
              <h2 className="text-2xl font-bold text-slate-900">Price Drops Today</h2>
            </div>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[PRODUCTS[1], PRODUCTS[5], PRODUCTS[9], PRODUCTS[11]].map(p => (
              <ProductCard key={p.id} product={p} compact />
            ))}
          </div>
        </section>

        {/* Accessories */}
        <section>
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="text-2xl font-bold text-slate-900">Accessories</h2>
              <p className="text-slate-500 text-sm mt-1">Complete your device setup</p>
            </div>
            <Link to="/products?cat=accessories" className="flex items-center gap-1 text-blue-600 hover:text-blue-700 text-sm font-medium">
              View All <ChevronRight size={16} />
            </Link>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-5">
            {accessories.map(p => <ProductCard key={p.id} product={p} />)}
          </div>
        </section>

        {/* CTA for ratings */}
        <section className="bg-slate-900 rounded-2xl p-8 text-white text-center">
          <div className="flex items-center justify-center gap-1 mb-2">
            {[...Array(5)].map((_, i) => <Star key={i} size={20} className="text-amber-400 fill-amber-400" />)}
          </div>
          <p className="text-2xl font-bold mb-2">Trusted by 50,000+ customers</p>
          <p className="text-slate-400 mb-6">Average rating of 4.8/5 across 85,000+ verified reviews</p>
          <div className="flex justify-center gap-4">
            <Link to="/register" className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-xl font-medium transition-colors">
              Create Account
            </Link>
            <Link to="/mobile" className="bg-white/10 border border-white/20 hover:bg-white/20 text-white px-6 py-3 rounded-xl font-medium transition-colors">
              Download App
            </Link>
          </div>
        </section>
      </div>
    </div>
  );
}
