import { useState } from 'react';
import { useSearchParams } from 'react-router';
import { SlidersHorizontal, Search, ChevronDown, X, Grid2X2, List } from 'lucide-react';
import { PRODUCTS, formatPrice } from '../../data/mockData';
import { ProductCard } from '../shared/ProductCard';

const BRANDS = ['NovaTech', 'Horizon', 'Sigma', 'Vega', 'Pulse', 'VoltMax', 'ShieldTech'];
const PRICE_RANGES = [
  { label: 'Under ₹10,000', min: 0, max: 10000 },
  { label: '₹10,000 – ₹30,000', min: 10000, max: 30000 },
  { label: '₹30,000 – ₹60,000', min: 30000, max: 60000 },
  { label: '₹60,000 – ₹1,00,000', min: 60000, max: 100000 },
  { label: 'Above ₹1,00,000', min: 100000, max: Infinity },
];
const SORT_OPTIONS = ['Relevance', 'Price: Low to High', 'Price: High to Low', 'Rating', 'Newest First'];

export function ProductListingPage() {
  const [searchParams] = useSearchParams();
  const catParam = searchParams.get('cat') || 'all';
  const [activeCategory, setActiveCategory] = useState(catParam);
  const [selectedBrands, setSelectedBrands] = useState<string[]>([]);
  const [selectedPriceRange, setSelectedPriceRange] = useState<number | null>(null);
  const [sortBy, setSortBy] = useState(0);
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [showFilters, setShowFilters] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [onlyInStock, setOnlyInStock] = useState(false);
  const [onlyEMI, setOnlyEMI] = useState(false);

  const categories = [
    { key: 'all', label: 'All Products' },
    { key: 'phones', label: 'Phones' },
    { key: 'tablets', label: 'Tablets' },
    { key: 'accessories', label: 'Accessories' },
  ];

  let filtered = PRODUCTS;
  if (activeCategory !== 'all') filtered = filtered.filter(p => p.category === activeCategory);
  if (selectedBrands.length > 0) filtered = filtered.filter(p => selectedBrands.includes(p.brand));
  if (selectedPriceRange !== null) {
    const range = PRICE_RANGES[selectedPriceRange];
    filtered = filtered.filter(p => p.price >= range.min && p.price <= range.max);
  }
  if (onlyInStock) filtered = filtered.filter(p => p.inStock);
  if (onlyEMI) filtered = filtered.filter(p => p.emiMonthly > 0);
  if (searchQuery) filtered = filtered.filter(p => p.name.toLowerCase().includes(searchQuery.toLowerCase()) || p.brand.toLowerCase().includes(searchQuery.toLowerCase()));

  const sortedProducts = [...filtered].sort((a, b) => {
    if (sortBy === 1) return a.price - b.price;
    if (sortBy === 2) return b.price - a.price;
    if (sortBy === 3) return b.rating - a.rating;
    return 0;
  });

  const toggleBrand = (brand: string) => {
    setSelectedBrands(prev => prev.includes(brand) ? prev.filter(b => b !== brand) : [...prev, brand]);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-8">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">
            {activeCategory === 'all' ? 'All Products' : categories.find(c => c.key === activeCategory)?.label}
          </h1>
          <p className="text-slate-500 text-sm mt-1">{sortedProducts.length} products found</p>
        </div>

        <div className="flex items-center gap-3">
          {/* Search */}
          <div className="relative">
            <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
              type="text"
              placeholder="Search..."
              className="pl-9 pr-4 py-2 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white w-48"
            />
          </div>

          {/* Sort */}
          <div className="relative">
            <select
              value={sortBy}
              onChange={e => setSortBy(Number(e.target.value))}
              className="appearance-none pl-3 pr-8 py-2 border border-slate-200 rounded-lg text-sm text-slate-700 bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 cursor-pointer"
            >
              {SORT_OPTIONS.map((opt, i) => <option key={i} value={i}>{opt}</option>)}
            </select>
            <ChevronDown size={14} className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" />
          </div>

          <div className="flex border border-slate-200 rounded-lg overflow-hidden">
            <button onClick={() => setViewMode('grid')} className={`p-2 transition-colors ${viewMode === 'grid' ? 'bg-blue-600 text-white' : 'bg-white text-slate-500 hover:bg-slate-50'}`}>
              <Grid2X2 size={15} />
            </button>
            <button onClick={() => setViewMode('list')} className={`p-2 transition-colors ${viewMode === 'list' ? 'bg-blue-600 text-white' : 'bg-white text-slate-500 hover:bg-slate-50'}`}>
              <List size={15} />
            </button>
          </div>

          <button onClick={() => setShowFilters(!showFilters)} className="flex items-center gap-1.5 px-3 py-2 border border-slate-200 rounded-lg text-sm text-slate-600 hover:bg-slate-50 transition-colors bg-white">
            <SlidersHorizontal size={14} />
            Filters
          </button>
        </div>
      </div>

      {/* Category tabs */}
      <div className="flex gap-2 mb-6 overflow-x-auto pb-1">
        {categories.map(cat => (
          <button
            key={cat.key}
            onClick={() => setActiveCategory(cat.key)}
            className={`flex-shrink-0 px-4 py-1.5 rounded-full text-sm font-medium transition-colors ${activeCategory === cat.key ? 'bg-blue-600 text-white' : 'bg-white border border-slate-200 text-slate-600 hover:border-blue-400'}`}
          >
            {cat.label}
          </button>
        ))}
      </div>

      <div className="flex gap-6">
        {/* Sidebar filters */}
        {showFilters && (
          <div className="w-56 flex-shrink-0 space-y-6">
            {/* Brand filter */}
            <div className="bg-white rounded-xl border border-slate-100 p-4">
              <h3 className="font-semibold text-slate-900 mb-3 text-sm">Brand</h3>
              <div className="space-y-2">
                {BRANDS.map(brand => (
                  <label key={brand} className="flex items-center gap-2 cursor-pointer group">
                    <input
                      type="checkbox"
                      checked={selectedBrands.includes(brand)}
                      onChange={() => toggleBrand(brand)}
                      className="w-4 h-4 rounded border-slate-300 text-blue-600"
                    />
                    <span className="text-sm text-slate-600 group-hover:text-slate-900">{brand}</span>
                  </label>
                ))}
              </div>
            </div>

            {/* Price range */}
            <div className="bg-white rounded-xl border border-slate-100 p-4">
              <h3 className="font-semibold text-slate-900 mb-3 text-sm">Price Range</h3>
              <div className="space-y-2">
                {PRICE_RANGES.map((range, i) => (
                  <label key={i} className="flex items-center gap-2 cursor-pointer group">
                    <input
                      type="radio"
                      name="price"
                      checked={selectedPriceRange === i}
                      onChange={() => setSelectedPriceRange(selectedPriceRange === i ? null : i)}
                      className="w-4 h-4 border-slate-300 text-blue-600"
                    />
                    <span className="text-sm text-slate-600 group-hover:text-slate-900">{range.label}</span>
                  </label>
                ))}
              </div>
            </div>

            {/* Additional filters */}
            <div className="bg-white rounded-xl border border-slate-100 p-4">
              <h3 className="font-semibold text-slate-900 mb-3 text-sm">Availability</h3>
              <div className="space-y-2">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input type="checkbox" checked={onlyInStock} onChange={e => setOnlyInStock(e.target.checked)} className="w-4 h-4 rounded border-slate-300 text-blue-600" />
                  <span className="text-sm text-slate-600">In Stock Only</span>
                </label>
                <label className="flex items-center gap-2 cursor-pointer">
                  <input type="checkbox" checked={onlyEMI} onChange={e => setOnlyEMI(e.target.checked)} className="w-4 h-4 rounded border-slate-300 text-blue-600" />
                  <span className="text-sm text-slate-600">EMI Available</span>
                </label>
              </div>
            </div>

            {/* Clear */}
            {(selectedBrands.length > 0 || selectedPriceRange !== null) && (
              <button
                onClick={() => { setSelectedBrands([]); setSelectedPriceRange(null); }}
                className="w-full flex items-center justify-center gap-1.5 text-sm text-red-600 hover:text-red-700 py-2 border border-red-200 rounded-lg hover:bg-red-50 transition-colors"
              >
                <X size={14} /> Clear Filters
              </button>
            )}
          </div>
        )}

        {/* Product grid */}
        <div className="flex-1">
          {sortedProducts.length === 0 ? (
            <div className="text-center py-20 bg-white rounded-xl border border-slate-100">
              <div className="text-4xl mb-4">📦</div>
              <h3 className="font-semibold text-slate-900 mb-2">No products found</h3>
              <p className="text-slate-500 text-sm">Try adjusting your filters</p>
            </div>
          ) : (
            <div className={`grid gap-5 ${viewMode === 'grid' ? 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3' : 'grid-cols-1'}`}>
              {sortedProducts.map(p => (
                viewMode === 'list' ? (
                  <div key={p.id} className="bg-white rounded-xl border border-slate-100 hover:shadow-md transition-all p-4 flex gap-4">
                    <img src={p.image} alt={p.name} className="w-28 h-28 object-cover rounded-lg flex-shrink-0 bg-slate-50" />
                    <div className="flex-1">
                      <div className="flex items-start justify-between">
                        <div>
                          <span className="text-xs text-blue-600 font-medium">{p.brand}</span>
                          <h3 className="font-semibold text-slate-900 mt-0.5">{p.name}</h3>
                          <div className="flex gap-2 mt-1">
                            {p.shortSpecs.slice(0, 3).map(s => (
                              <span key={s} className="text-xs bg-slate-50 border border-slate-200 px-2 py-0.5 rounded text-slate-600">{s}</span>
                            ))}
                          </div>
                        </div>
                        <div className="text-right">
                          <div className="text-lg font-bold text-slate-900">{formatPrice(p.price)}</div>
                          {p.originalPrice && <div className="text-xs text-slate-400 line-through">{formatPrice(p.originalPrice)}</div>}
                          <div className="text-xs text-slate-500 mt-0.5">EMI from {formatPrice(p.emiMonthly)}/mo</div>
                        </div>
                      </div>
                    </div>
                  </div>
                ) : (
                  <ProductCard key={p.id} product={p} />
                )
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
