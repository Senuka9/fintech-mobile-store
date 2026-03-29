import { useState } from 'react';
import { Search, Plus, AlertTriangle, Edit3, BarChart2, Download, Filter } from 'lucide-react';
import { ADMIN_INVENTORY, formatPrice } from '../../data/mockData';
import { StatusBadge } from '../shared/StatusBadge';

export function AdminInventoryPage() {
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('all');
  const [editing, setEditing] = useState<string | null>(null);

  const filtered = ADMIN_INVENTORY.filter(item => {
    if (category !== 'all' && item.category !== category) return false;
    if (search && !item.name.toLowerCase().includes(search.toLowerCase())) return false;
    return true;
  });

  const lowStock = ADMIN_INVENTORY.filter(i => i.status === 'low_stock').length;
  const outOfStock = ADMIN_INVENTORY.filter(i => i.status === 'out_of_stock').length;

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-bold text-slate-900">Inventory Management</h1>
          <p className="text-slate-500 text-sm mt-0.5">{ADMIN_INVENTORY.length} products · {lowStock} low stock · {outOfStock} out of stock</p>
        </div>
        <div className="flex gap-2">
          <button className="flex items-center gap-1.5 px-3 py-2 border border-slate-200 rounded-lg text-sm text-slate-600 hover:bg-slate-50 transition-colors bg-white">
            <Download size={14} /> Export
          </button>
          <button className="flex items-center gap-1.5 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-sm transition-colors">
            <Plus size={14} /> Add Product
          </button>
        </div>
      </div>

      {/* Alerts */}
      {(lowStock > 0 || outOfStock > 0) && (
        <div className="grid sm:grid-cols-2 gap-4">
          {lowStock > 0 && (
            <div className="bg-amber-50 border border-amber-200 rounded-xl p-4 flex items-center gap-3">
              <AlertTriangle size={18} className="text-amber-500 flex-shrink-0" />
              <div>
                <p className="text-sm font-medium text-amber-800">{lowStock} Products Low on Stock</p>
                <p className="text-xs text-amber-600">Reorder recommended immediately</p>
              </div>
            </div>
          )}
          {outOfStock > 0 && (
            <div className="bg-red-50 border border-red-200 rounded-xl p-4 flex items-center gap-3">
              <AlertTriangle size={18} className="text-red-500 flex-shrink-0" />
              <div>
                <p className="text-sm font-medium text-red-800">{outOfStock} Products Out of Stock</p>
                <p className="text-xs text-red-600">Sales blocked — restock required</p>
              </div>
            </div>
          )}
        </div>
      )}

      {/* Filters */}
      <div className="flex gap-3 bg-white p-3 rounded-xl border border-slate-100">
        <div className="relative flex-1">
          <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            value={search}
            onChange={e => setSearch(e.target.value)}
            placeholder="Search products..."
            className="w-full pl-9 pr-4 py-2 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
        <div className="flex gap-2">
          {['all', 'Phones', 'Tablets', 'Accessories'].map(cat => (
            <button
              key={cat}
              onClick={() => setCategory(cat)}
              className={`px-3 py-2 rounded-lg text-xs font-medium transition-colors ${category === cat ? 'bg-blue-600 text-white' : 'border border-slate-200 text-slate-600 hover:border-blue-400 bg-white'}`}
            >
              {cat === 'all' ? 'All' : cat}
            </button>
          ))}
        </div>
      </div>

      {/* Table */}
      <div className="bg-white rounded-xl border border-slate-100 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-slate-50 border-b border-slate-100">
              <tr>
                {['Product', 'SKU', 'Category', 'Stock', 'Min Stock', 'Price', 'Status', 'Actions'].map(h => (
                  <th key={h} className="px-4 py-3 text-left text-xs font-semibold text-slate-500">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {filtered.map((item, i) => (
                <tr key={item.id} className="border-b border-slate-50 last:border-b-0 hover:bg-slate-50/50 transition-colors">
                  <td className="px-4 py-3.5">
                    <p className="font-medium text-slate-900">{item.name}</p>
                  </td>
                  <td className="px-4 py-3.5 font-mono text-xs text-slate-500">{item.sku}</td>
                  <td className="px-4 py-3.5">
                    <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${
                      item.category === 'Phones' ? 'bg-blue-50 text-blue-700'
                      : item.category === 'Tablets' ? 'bg-cyan-50 text-cyan-700'
                      : 'bg-purple-50 text-purple-700'
                    }`}>{item.category}</span>
                  </td>
                  <td className="px-4 py-3.5">
                    {editing === item.id ? (
                      <input
                        type="number"
                        defaultValue={item.stock}
                        className="w-16 px-2 py-1 border border-blue-400 rounded text-sm text-center focus:outline-none focus:ring-1 focus:ring-blue-500"
                        onBlur={() => setEditing(null)}
                        autoFocus
                      />
                    ) : (
                      <span className={`font-semibold ${item.stock === 0 ? 'text-red-600' : item.stock < item.minStock ? 'text-amber-600' : 'text-slate-900'}`}>
                        {item.stock}
                      </span>
                    )}
                  </td>
                  <td className="px-4 py-3.5 text-slate-500">{item.minStock}</td>
                  <td className="px-4 py-3.5 font-semibold text-slate-900">{formatPrice(item.price)}</td>
                  <td className="px-4 py-3.5"><StatusBadge status={item.status} /></td>
                  <td className="px-4 py-3.5">
                    <div className="flex items-center gap-1">
                      <button
                        onClick={() => setEditing(item.id)}
                        className="p-1.5 rounded-lg hover:bg-blue-50 text-slate-500 hover:text-blue-600 transition-colors"
                        title="Edit stock"
                      >
                        <Edit3 size={13} />
                      </button>
                      <button className="p-1.5 rounded-lg hover:bg-slate-100 text-slate-500 transition-colors" title="View analytics">
                        <BarChart2 size={13} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Stock overview */}
      <div className="grid grid-cols-3 gap-4">
        {[
          { label: 'In Stock', count: ADMIN_INVENTORY.filter(i => i.status === 'in_stock').length, color: 'border-green-200 bg-green-50', textColor: 'text-green-700' },
          { label: 'Low Stock', count: lowStock, color: 'border-amber-200 bg-amber-50', textColor: 'text-amber-700' },
          { label: 'Out of Stock', count: outOfStock, color: 'border-red-200 bg-red-50', textColor: 'text-red-700' },
        ].map(s => (
          <div key={s.label} className={`border rounded-xl p-4 text-center ${s.color}`}>
            <p className={`text-2xl font-bold ${s.textColor}`}>{s.count}</p>
            <p className="text-xs text-slate-600 mt-1">{s.label}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
