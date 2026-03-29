import { useState } from 'react';
import { Search, SlidersHorizontal, ChevronDown } from 'lucide-react';
import { PRODUCTS } from '../../data/mockData';
import { ProductCard } from '../shared/ProductCard';

export function MobileBrowsePage() {
  const [category, setCategory] = useState('all');
  const [search, setSearch] = useState('');

  const filtered = PRODUCTS
    .filter(p => category === 'all' || p.category === category)
    .filter(p => !search || p.name.toLowerCase().includes(search.toLowerCase()));

  return (
    <div className="bg-slate-50 min-h-full">
      <div className="bg-white border-b border-slate-100 px-4 pt-2 pb-3 sticky top-0 z-10">
        <h2 className="font-bold text-slate-900 mb-3">Browse</h2>
        <div className="flex items-center gap-2 bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 mb-3">
          <Search size={14} className="text-slate-400" />
          <input
            value={search}
            onChange={e => setSearch(e.target.value)}
            placeholder="Search..."
            className="flex-1 text-sm bg-transparent text-slate-900 placeholder-slate-400 focus:outline-none"
          />
        </div>
        <div className="flex gap-2 overflow-x-auto pb-0.5">
          {[
            { key: 'all', label: 'All' },
            { key: 'phones', label: '📱 Phones' },
            { key: 'tablets', label: '💻 Tablets' },
            { key: 'accessories', label: '🎧 Acc.' },
          ].map(cat => (
            <button
              key={cat.key}
              onClick={() => setCategory(cat.key)}
              className={`flex-shrink-0 px-3.5 py-1.5 rounded-full text-xs font-medium transition-colors ${category === cat.key ? 'bg-blue-600 text-white' : 'bg-slate-100 text-slate-600'}`}
            >
              {cat.label}
            </button>
          ))}
        </div>
      </div>

      <div className="p-3 grid grid-cols-2 gap-3">
        {filtered.map(p => (
          <ProductCard key={p.id} product={p} mobile />
        ))}
      </div>
    </div>
  );
}
