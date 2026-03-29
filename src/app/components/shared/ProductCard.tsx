import { Link } from 'react-router';
import { Star, ShoppingCart, GitCompare, Zap } from 'lucide-react';
import { Product, formatPrice } from '../../data/mockData';

interface ProductCardProps {
  product: Product;
  compact?: boolean;
  mobile?: boolean;
  linkPrefix?: string;
}

export function ProductCard({ product, compact = false, mobile = false, linkPrefix = '/products' }: ProductCardProps) {
  const discount = product.originalPrice
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : 0;

  if (mobile) {
    return (
      <Link to={`/mobile/product/${product.id}`} className="block bg-white rounded-xl overflow-hidden border border-slate-100 shadow-sm active:scale-95 transition-transform">
        <div className="relative h-36 bg-slate-50">
          <img src={product.image} alt={product.name} className="w-full h-full object-cover" />
          {product.badge && (
            <span className="absolute top-2 left-2 bg-blue-600 text-white text-xs px-1.5 py-0.5 rounded-md font-medium">
              {product.badge}
            </span>
          )}
          {discount > 0 && (
            <span className="absolute top-2 right-2 bg-green-600 text-white text-xs px-1.5 py-0.5 rounded-md">
              -{discount}%
            </span>
          )}
        </div>
        <div className="p-3">
          <p className="text-xs text-slate-500">{product.brand}</p>
          <h3 className="text-sm text-slate-900 font-medium leading-tight mt-0.5 line-clamp-2">{product.name}</h3>
          <div className="flex items-center gap-1 mt-1">
            <Star size={11} className="text-amber-400 fill-amber-400" />
            <span className="text-xs text-slate-600">{product.rating}</span>
          </div>
          <div className="mt-2">
            <div className="text-base font-semibold text-slate-900">{formatPrice(product.price)}</div>
            <div className="text-xs text-slate-500">EMI from {formatPrice(product.emiMonthly)}/mo</div>
          </div>
        </div>
      </Link>
    );
  }

  if (compact) {
    return (
      <Link to={`${linkPrefix}/${product.id}`} className="flex gap-3 p-3 bg-white rounded-lg border border-slate-100 hover:border-blue-200 hover:shadow-sm transition-all group">
        <div className="w-16 h-16 rounded-lg overflow-hidden bg-slate-50 flex-shrink-0">
          <img src={product.image} alt={product.name} className="w-full h-full object-cover" />
        </div>
        <div className="flex-1 min-w-0">
          <p className="text-xs text-slate-500">{product.brand}</p>
          <h3 className="text-sm text-slate-900 font-medium truncate">{product.name}</h3>
          <div className="text-base font-semibold text-blue-600">{formatPrice(product.price)}</div>
        </div>
      </Link>
    );
  }

  return (
    <div className="bg-white rounded-xl border border-slate-100 shadow-sm hover:shadow-md hover:border-blue-200 transition-all group overflow-hidden">
      <Link to={`${linkPrefix}/${product.id}`}>
        <div className="relative h-52 bg-slate-50 overflow-hidden">
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          />
          {product.badge && (
            <span className="absolute top-3 left-3 bg-blue-600 text-white text-xs px-2 py-1 rounded-md font-medium shadow-sm">
              {product.badge}
            </span>
          )}
          {discount > 0 && (
            <span className="absolute top-3 right-3 bg-green-600 text-white text-xs px-2 py-1 rounded-md font-medium">
              {discount}% OFF
            </span>
          )}
          {!product.inStock && (
            <div className="absolute inset-0 bg-slate-900/40 flex items-center justify-center">
              <span className="bg-white text-slate-700 px-3 py-1 rounded-full text-sm font-medium">Out of Stock</span>
            </div>
          )}
        </div>
      </Link>

      <div className="p-4">
        <div className="flex items-center justify-between mb-1">
          <span className="text-xs font-medium text-blue-600 bg-blue-50 px-2 py-0.5 rounded">{product.brand}</span>
          <div className="flex items-center gap-1">
            <Star size={12} className="text-amber-400 fill-amber-400" />
            <span className="text-xs text-slate-600">{product.rating} ({product.reviews.toLocaleString()})</span>
          </div>
        </div>

        <Link to={`${linkPrefix}/${product.id}`}>
          <h3 className="text-slate-900 font-semibold hover:text-blue-600 transition-colors line-clamp-2 mt-1">{product.name}</h3>
        </Link>

        <div className="mt-2 space-y-0.5">
          {product.shortSpecs.slice(0, 3).map((spec) => (
            <p key={spec} className="text-xs text-slate-500">· {spec}</p>
          ))}
        </div>

        <div className="mt-3 flex items-end justify-between">
          <div>
            <div className="text-lg font-bold text-slate-900">{formatPrice(product.price)}</div>
            {product.originalPrice && (
              <div className="text-xs text-slate-400 line-through">{formatPrice(product.originalPrice)}</div>
            )}
            <div className="flex items-center gap-1 text-xs text-slate-500 mt-0.5">
              <Zap size={10} className="text-blue-500" />
              EMI from {formatPrice(product.emiMonthly)}/mo
            </div>
          </div>

          {product.inStock && (
            <div className="flex gap-2">
              <Link to="/compare" className="p-2 border border-slate-200 rounded-lg text-slate-500 hover:border-blue-300 hover:text-blue-600 transition-colors">
                <GitCompare size={14} />
              </Link>
              <Link to="/cart" className="flex items-center gap-1.5 bg-blue-600 hover:bg-blue-700 text-white px-3 py-2 rounded-lg text-sm transition-colors">
                <ShoppingCart size={13} />
                Add
              </Link>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
