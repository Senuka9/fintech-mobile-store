import { Link } from 'react-router';
import { X, Plus, CheckCircle2, XCircle, ChevronRight } from 'lucide-react';
import { useState } from 'react';
import { PRODUCTS, formatPrice } from '../../data/mockData';

export function ProductComparisonPage() {
  const phones = PRODUCTS.filter(p => p.category === 'phones');
  const [selected, setSelected] = useState([phones[0], phones[2]]);
  const [showPicker, setShowPicker] = useState(false);
  const [pickerSlot, setPickerSlot] = useState(0);

  const addProduct = (product: typeof phones[0]) => {
    const newSelected = [...selected];
    newSelected[pickerSlot] = product;
    setSelected(newSelected);
    setShowPicker(false);
  };

  const specKeys = ['Display', 'Processor', 'RAM', 'Storage', 'Rear Camera', 'Battery', 'OS', '5G', 'Fingerprint'];

  const compare = (key: string, idx: number) => {
    const val = selected[idx]?.specs[key] || '—';
    const other = selected[1 - idx]?.specs[key] || '';
    if (!other) return { value: val, highlight: false };
    return { value: val, highlight: false };
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8">
      {/* Header */}
      <div className="mb-8">
        <nav className="flex items-center gap-1.5 text-sm text-slate-500 mb-3">
          <Link to="/" className="hover:text-slate-700">Home</Link>
          <ChevronRight size={14} />
          <span className="text-slate-900 font-medium">Product Comparison</span>
        </nav>
        <h1 className="text-2xl font-bold text-slate-900">Compare Products</h1>
        <p className="text-slate-500 mt-1">Compare up to 3 products side by side</p>
      </div>

      {/* Comparison table */}
      <div className="bg-white rounded-2xl border border-slate-100 overflow-hidden shadow-sm">
        {/* Product headers */}
        <div className="grid border-b border-slate-100" style={{ gridTemplateColumns: `200px repeat(${selected.length + 1}, 1fr)` }}>
          <div className="p-6 bg-slate-50 border-r border-slate-100">
            <span className="text-sm font-medium text-slate-500">Product</span>
          </div>

          {selected.map((prod, idx) => (
            <div key={idx} className="p-4 relative border-r border-slate-100 last:border-r-0">
              {prod ? (
                <div className="text-center">
                  <div className="relative mb-3">
                    <img src={prod.image} alt={prod.name} className="w-full h-36 object-cover rounded-xl" />
                    <button
                      onClick={() => { const s = [...selected]; s.splice(idx, 1); setSelected(s); }}
                      className="absolute -top-2 -right-2 w-6 h-6 bg-red-500 text-white rounded-full flex items-center justify-center hover:bg-red-600 transition-colors"
                    >
                      <X size={12} />
                    </button>
                  </div>
                  <p className="text-xs text-blue-600 font-medium">{prod.brand}</p>
                  <p className="font-semibold text-slate-900 text-sm leading-tight">{prod.name}</p>
                  <p className="text-lg font-bold text-slate-900 mt-1">{formatPrice(prod.price)}</p>
                  <p className="text-xs text-slate-500">EMI from {formatPrice(prod.emiMonthly)}/mo</p>
                  <Link to={`/products/${prod.id}`} className="mt-3 block w-full bg-blue-600 hover:bg-blue-700 text-white py-2 rounded-lg text-sm transition-colors">
                    View Details
                  </Link>
                  <Link to="/cart" className="mt-1.5 block w-full border border-slate-200 text-slate-600 py-2 rounded-lg text-sm hover:bg-slate-50 transition-colors">
                    Add to Cart
                  </Link>
                </div>
              ) : (
                <button
                  onClick={() => { setPickerSlot(idx); setShowPicker(true); }}
                  className="w-full h-full min-h-48 flex flex-col items-center justify-center gap-3 border-2 border-dashed border-slate-200 rounded-xl hover:border-blue-400 hover:bg-blue-50 transition-colors text-slate-400 hover:text-blue-500"
                >
                  <Plus size={28} />
                  <span className="text-sm font-medium">Add Product</span>
                </button>
              )}
            </div>
          ))}

          {selected.length < 3 && (
            <div className="p-4 border-r border-slate-100 last:border-r-0">
              <button
                onClick={() => { setPickerSlot(selected.length); setShowPicker(true); }}
                className="w-full h-full min-h-48 flex flex-col items-center justify-center gap-3 border-2 border-dashed border-slate-200 rounded-xl hover:border-blue-400 hover:bg-blue-50 transition-colors text-slate-400 hover:text-blue-500"
              >
                <Plus size={24} />
                <span className="text-sm font-medium">Add Product</span>
              </button>
            </div>
          )}
        </div>

        {/* Spec rows */}
        {specKeys.map((key, rowIdx) => (
          <div key={key} className={`grid border-b border-slate-50 last:border-b-0 ${rowIdx % 2 === 0 ? '' : 'bg-slate-50/50'}`} style={{ gridTemplateColumns: `200px repeat(${selected.length + 1}, 1fr)` }}>
            <div className="px-6 py-3 border-r border-slate-100 flex items-center">
              <span className="text-sm font-medium text-slate-700">{key}</span>
            </div>
            {selected.map((prod, idx) => {
              const val = prod?.specs[key] || '—';
              return (
                <div key={idx} className="px-4 py-3 border-r border-slate-100 last:border-r-0 flex items-center justify-center text-center">
                  <span className={`text-sm ${val === '—' ? 'text-slate-300' : 'text-slate-700'}`}>{val}</span>
                </div>
              );
            })}
            {selected.length < 3 && <div />}
          </div>
        ))}

        {/* Price comparison row */}
        <div className="grid bg-blue-50 border-t border-blue-100" style={{ gridTemplateColumns: `200px repeat(${selected.length + 1}, 1fr)` }}>
          <div className="px-6 py-4 border-r border-blue-100 flex items-center">
            <span className="text-sm font-semibold text-slate-900">Final Price</span>
          </div>
          {selected.map((prod, idx) => (
            <div key={idx} className="px-4 py-4 border-r border-blue-100 last:border-r-0 text-center">
              {prod && (
                <>
                  <div className="text-lg font-bold text-blue-700">{formatPrice(prod.price)}</div>
                  {prod.originalPrice && (
                    <div className="text-xs text-slate-400 line-through">{formatPrice(prod.originalPrice)}</div>
                  )}
                </>
              )}
            </div>
          ))}
          {selected.length < 3 && <div />}
        </div>
      </div>

      {/* Picker modal */}
      {showPicker && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl w-full max-w-lg max-h-[80vh] overflow-auto shadow-2xl">
            <div className="flex items-center justify-between p-5 border-b border-slate-100">
              <h3 className="font-semibold text-slate-900">Select a Phone to Compare</h3>
              <button onClick={() => setShowPicker(false)} className="text-slate-400 hover:text-slate-600">
                <X size={20} />
              </button>
            </div>
            <div className="p-4 space-y-2">
              {phones.filter(p => !selected.includes(p)).map(phone => (
                <button
                  key={phone.id}
                  onClick={() => addProduct(phone)}
                  className="w-full flex items-center gap-3 p-3 rounded-xl hover:bg-blue-50 border border-slate-100 hover:border-blue-300 transition-colors text-left"
                >
                  <img src={phone.image} alt={phone.name} className="w-14 h-14 rounded-lg object-cover flex-shrink-0 bg-slate-50" />
                  <div>
                    <p className="text-xs text-blue-600 font-medium">{phone.brand}</p>
                    <p className="font-medium text-slate-900 text-sm">{phone.name}</p>
                    <p className="text-sm text-slate-600">{formatPrice(phone.price)}</p>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Feature comparison table */}
      <div className="mt-8 bg-white rounded-2xl border border-slate-100 overflow-hidden">
        <div className="p-5 border-b border-slate-100">
          <h2 className="font-semibold text-slate-900">Feature Highlights</h2>
        </div>
        <div className="p-5 space-y-3">
          {[
            { feature: '5G Connectivity', desc: 'Ultra-fast mobile internet' },
            { feature: 'Wireless Charging', desc: 'Cable-free power top-up' },
            { feature: 'Water Resistance', desc: 'IP rating protection' },
            { feature: 'Fast Charging', desc: '45W or higher' },
            { feature: 'High Refresh Display', desc: '90Hz or higher' },
            { feature: 'OIS Camera', desc: 'Optical image stabilization' },
          ].map((feat) => (
            <div key={feat.feature} className="grid items-center gap-4" style={{ gridTemplateColumns: '200px 1fr 1fr' }}>
              <div>
                <p className="text-sm font-medium text-slate-700">{feat.feature}</p>
                <p className="text-xs text-slate-400">{feat.desc}</p>
              </div>
              {selected.slice(0, 2).map((prod, idx) => (
                <div key={idx} className="flex justify-center">
                  {prod ? (
                    <CheckCircle2 size={20} className="text-green-500" />
                  ) : (
                    <span className="text-slate-200">—</span>
                  )}
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
