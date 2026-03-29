import { useParams, Link } from 'react-router';
import { Star, ShoppingCart, Zap, Shield, ChevronRight, GitCompare, CheckCircle2, Truck, RotateCcw } from 'lucide-react';
import { PRODUCTS, formatPrice, calculateEMI } from '../../data/mockData';
import { ProductCard } from '../shared/ProductCard';
import { useState } from 'react';

export function ProductDetailPage() {
  const { id } = useParams();
  const product = PRODUCTS.find(p => p.id === id) || PRODUCTS[0];
  const [activeTab, setActiveTab] = useState<'specs' | 'emi' | 'reviews'>('specs');
  const [selectedTenure, setSelectedTenure] = useState(12);
  const tenures = [3, 6, 9, 12, 18, 24];
  const related = PRODUCTS.filter(p => p.category === product.category && p.id !== product.id).slice(0, 4);

  const emiAmount = calculateEMI(product.price, 14, selectedTenure);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
      {/* Breadcrumb */}
      <nav className="flex items-center gap-1.5 text-sm text-slate-500 mb-6">
        <Link to="/" className="hover:text-slate-700">Home</Link>
        <ChevronRight size={14} />
        <Link to="/products" className="hover:text-slate-700">Products</Link>
        <ChevronRight size={14} />
        <Link to={`/products?cat=${product.category}`} className="hover:text-slate-700 capitalize">{product.category}</Link>
        <ChevronRight size={14} />
        <span className="text-slate-900 font-medium truncate max-w-xs">{product.name}</span>
      </nav>

      {/* Main product section */}
      <div className="grid lg:grid-cols-2 gap-10 mb-12">
        {/* Image */}
        <div>
          <div className="bg-white rounded-2xl border border-slate-100 overflow-hidden aspect-square flex items-center justify-center">
            <img src={product.image} alt={product.name} className="w-full h-full object-cover" />
          </div>
          <div className="grid grid-cols-4 gap-2 mt-3">
            {[product.image, product.image, product.image, product.image].map((img, i) => (
              <div key={i} className={`rounded-lg overflow-hidden border-2 cursor-pointer transition-colors ${i === 0 ? 'border-blue-500' : 'border-slate-200 hover:border-blue-300'}`}>
                <img src={img} alt="" className="w-full h-16 object-cover" />
              </div>
            ))}
          </div>
        </div>

        {/* Info */}
        <div>
          <div className="flex items-center gap-2 mb-2">
            <span className="bg-blue-50 text-blue-700 border border-blue-200 text-xs px-2 py-0.5 rounded-md font-medium">{product.brand}</span>
            {product.badge && <span className="bg-green-50 text-green-700 border border-green-200 text-xs px-2 py-0.5 rounded-md font-medium">{product.badge}</span>}
          </div>

          <h1 className="text-2xl font-bold text-slate-900 mb-2">{product.name}</h1>

          <div className="flex items-center gap-3 mb-4">
            <div className="flex items-center gap-1">
              {[...Array(5)].map((_, i) => (
                <Star key={i} size={14} className={i < Math.floor(product.rating) ? 'text-amber-400 fill-amber-400' : 'text-slate-300'} />
              ))}
            </div>
            <span className="text-sm font-medium text-slate-700">{product.rating}</span>
            <span className="text-sm text-slate-500">({product.reviews.toLocaleString()} reviews)</span>
          </div>

          {/* Price */}
          <div className="bg-slate-50 rounded-xl p-4 mb-5">
            <div className="flex items-baseline gap-3 mb-1">
              <span className="text-3xl font-bold text-slate-900">{formatPrice(product.price)}</span>
              {product.originalPrice && (
                <>
                  <span className="text-lg text-slate-400 line-through">{formatPrice(product.originalPrice)}</span>
                  <span className="bg-green-100 text-green-700 text-sm px-2 py-0.5 rounded-md font-medium">
                    {Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)}% OFF
                  </span>
                </>
              )}
            </div>
            <div className="flex items-center gap-1.5 text-sm text-slate-600">
              <Zap size={14} className="text-blue-600" />
              EMI starting from <span className="font-semibold text-blue-600">{formatPrice(product.emiMonthly)}/month</span> for 12 months
            </div>
          </div>

          {/* Short specs */}
          <div className="grid grid-cols-2 gap-2 mb-5">
            {product.shortSpecs.map((spec) => (
              <div key={spec} className="flex items-center gap-2 text-sm text-slate-600 bg-white border border-slate-100 rounded-lg px-3 py-2">
                <CheckCircle2 size={13} className="text-blue-500 flex-shrink-0" />
                {spec}
              </div>
            ))}
          </div>

          {/* Stock */}
          <div className={`flex items-center gap-2 text-sm mb-5 ${product.inStock ? 'text-green-600' : 'text-red-600'}`}>
            <span className={`w-2 h-2 rounded-full ${product.inStock ? 'bg-green-500' : 'bg-red-500'}`} />
            {product.inStock ? 'In Stock — Ready to ship' : 'Out of Stock'}
          </div>

          {/* Actions */}
          {product.inStock ? (
            <div className="flex gap-3 mb-5">
              <Link to="/cart" className="flex-1 flex items-center justify-center gap-2 bg-white border-2 border-blue-600 text-blue-600 hover:bg-blue-50 py-3 rounded-xl font-medium transition-colors">
                <ShoppingCart size={18} />
                Add to Cart
              </Link>
              <Link to="/checkout" className="flex-1 flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-xl font-medium transition-colors shadow-sm">
                Buy Now
              </Link>
            </div>
          ) : (
            <button className="w-full border border-slate-200 text-slate-400 py-3 rounded-xl cursor-not-allowed mb-5">
              Out of Stock
            </button>
          )}

          <Link to="/compare" className="flex items-center gap-2 text-sm text-slate-600 hover:text-blue-600 transition-colors mb-5">
            <GitCompare size={15} />
            Add to Compare
          </Link>

          {/* Delivery info */}
          <div className="grid grid-cols-3 gap-3">
            {[
              { icon: <Truck size={16} className="text-blue-500" />, label: 'Free Delivery', sub: '3-5 business days' },
              { icon: <RotateCcw size={16} className="text-green-500" />, label: '10-Day Returns', sub: 'Hassle-free refunds' },
              { icon: <Shield size={16} className="text-purple-500" />, label: '1-Year Warranty', sub: 'Brand warranty' },
            ].map((item) => (
              <div key={item.label} className="text-center bg-slate-50 border border-slate-100 rounded-xl p-3">
                <div className="flex justify-center mb-1">{item.icon}</div>
                <p className="text-xs font-medium text-slate-900">{item.label}</p>
                <p className="text-xs text-slate-500 mt-0.5">{item.sub}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="bg-white rounded-2xl border border-slate-100 mb-10">
        <div className="flex border-b border-slate-100">
          {(['specs', 'emi', 'reviews'] as const).map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-6 py-4 text-sm font-medium capitalize transition-colors ${activeTab === tab ? 'text-blue-600 border-b-2 border-blue-600' : 'text-slate-500 hover:text-slate-900'}`}
            >
              {tab === 'emi' ? 'EMI Options' : tab === 'specs' ? 'Specifications' : 'Reviews'}
            </button>
          ))}
        </div>

        <div className="p-6">
          {activeTab === 'specs' && (
            <div className="grid md:grid-cols-2 gap-4">
              {Object.entries(product.specs).map(([key, value]) => (
                <div key={key} className="flex justify-between py-2.5 border-b border-slate-50">
                  <span className="text-sm text-slate-500">{key}</span>
                  <span className="text-sm font-medium text-slate-900 text-right max-w-48">{value}</span>
                </div>
              ))}
            </div>
          )}

          {activeTab === 'emi' && (
            <div className="max-w-lg">
              <h3 className="font-semibold text-slate-900 mb-4">Select EMI Tenure</h3>
              <div className="grid grid-cols-3 md:grid-cols-6 gap-2 mb-6">
                {tenures.map(t => (
                  <button
                    key={t}
                    onClick={() => setSelectedTenure(t)}
                    className={`py-2 rounded-lg text-sm font-medium transition-colors ${selectedTenure === t ? 'bg-blue-600 text-white' : 'border border-slate-200 text-slate-600 hover:border-blue-400'}`}
                  >
                    {t}mo
                  </button>
                ))}
              </div>
              <div className="bg-blue-50 border border-blue-200 rounded-xl p-5">
                <div className="grid grid-cols-3 gap-4 text-center">
                  <div>
                    <p className="text-xs text-slate-500 mb-1">Product Price</p>
                    <p className="font-bold text-slate-900">{formatPrice(product.price)}</p>
                  </div>
                  <div>
                    <p className="text-xs text-slate-500 mb-1">Tenure</p>
                    <p className="font-bold text-slate-900">{selectedTenure} months</p>
                  </div>
                  <div>
                    <p className="text-xs text-slate-500 mb-1">Monthly EMI</p>
                    <p className="font-bold text-blue-700 text-lg">{formatPrice(emiAmount)}</p>
                  </div>
                </div>
              </div>
              <p className="text-xs text-slate-400 mt-2">* 14% p.a. interest rate. Zero-cost EMI available on select bank cards.</p>
              <Link to="/emi-calculator" className="inline-flex items-center gap-1.5 text-blue-600 text-sm mt-3 hover:text-blue-700">
                <Zap size={13} /> Full EMI Calculator & Amortization
              </Link>
            </div>
          )}

          {activeTab === 'reviews' && (
            <div className="space-y-4">
              {[
                { user: 'Aryan M.', rating: 5, date: 'Mar 15, 2026', review: 'Exceptional phone! Camera quality is outstanding, and the 5G speeds are blazing. OTP checkout made payment super secure and simple.' },
                { user: 'Priya S.', rating: 5, date: 'Mar 10, 2026', review: 'Build quality is premium. EMI process was transparent — no hidden fees. Highly recommend for both phone and payment experience.' },
                { user: 'Ravi K.', rating: 4, date: 'Feb 28, 2026', review: 'Great performance overall. Battery lasts the whole day. Refund process was also smooth when I returned an accessory.' },
              ].map((review, i) => (
                <div key={i} className="border border-slate-100 rounded-xl p-4">
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-2">
                      <div className="w-8 h-8 bg-blue-100 text-blue-700 rounded-full flex items-center justify-center text-sm font-semibold">
                        {review.user[0]}
                      </div>
                      <span className="font-medium text-slate-900 text-sm">{review.user}</span>
                      <span className="text-xs bg-green-50 text-green-700 border border-green-200 px-1.5 py-0.5 rounded">Verified Purchase</span>
                    </div>
                    <div className="flex items-center gap-1">
                      {[...Array(review.rating)].map((_, j) => <Star key={j} size={12} className="text-amber-400 fill-amber-400" />)}
                    </div>
                  </div>
                  <p className="text-sm text-slate-600 leading-relaxed">{review.review}</p>
                  <p className="text-xs text-slate-400 mt-2">{review.date}</p>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Related products */}
      <div>
        <h2 className="text-xl font-bold text-slate-900 mb-5">Related Products</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {related.map(p => <ProductCard key={p.id} product={p} />)}
        </div>
      </div>
    </div>
  );
}
