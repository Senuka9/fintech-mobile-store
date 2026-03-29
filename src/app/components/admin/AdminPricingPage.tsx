import { useState } from 'react';
import { Tag, Edit3, Save, X, TrendingDown, TrendingUp } from 'lucide-react';
import { ADMIN_INVENTORY, formatPrice } from '../../data/mockData';

export function AdminPricingPage() {
  const [editing, setEditing] = useState<string | null>(null);
  const [editValues, setEditValues] = useState<Record<string, { price: number; discount: number }>>({});

  const startEdit = (id: string, price: number) => {
    setEditing(id);
    setEditValues(prev => ({ ...prev, [id]: { price, discount: 0 } }));
  };

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-bold text-slate-900">Price Management</h1>
          <p className="text-slate-500 text-sm mt-0.5">Update product prices and apply discounts</p>
        </div>
        <div className="flex gap-2">
          <button className="flex items-center gap-1.5 px-3 py-2 border border-slate-200 rounded-lg text-sm text-slate-600 hover:bg-slate-50 transition-colors bg-white">
            <TrendingDown size={14} /> Bulk Discount
          </button>
          <button className="flex items-center gap-1.5 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-sm transition-colors">
            <Save size={14} /> Save All Changes
          </button>
        </div>
      </div>

      {/* Price change banner */}
      <div className="bg-blue-50 border border-blue-200 rounded-xl p-4">
        <p className="text-sm font-medium text-blue-800 mb-2 flex items-center gap-2"><Tag size={15} /> Pricing Guidelines</p>
        <div className="grid grid-cols-3 gap-4 text-xs text-blue-700">
          <div>· Maximum discount: 40% off MRP</div>
          <div>· Price changes take effect within 30 minutes</div>
          <div>· Customers with active carts will be notified</div>
        </div>
      </div>

      {/* Table */}
      <div className="bg-white rounded-xl border border-slate-100 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-slate-50 border-b border-slate-100">
              <tr>
                {['Product', 'Category', 'Current Price', 'New Price', 'Discount', 'MRP Impact', 'Action'].map(h => (
                  <th key={h} className="px-4 py-3 text-left text-xs font-semibold text-slate-500">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {ADMIN_INVENTORY.map((item) => {
                const isEditing = editing === item.id;
                const vals = editValues[item.id];
                const newPrice = vals?.price || item.price;
                const discountPct = vals?.discount || 0;
                const finalPrice = Math.round(newPrice * (1 - discountPct / 100));
                const priceChange = finalPrice - item.price;

                return (
                  <tr key={item.id} className={`border-b border-slate-50 last:border-b-0 transition-colors ${isEditing ? 'bg-blue-50' : 'hover:bg-slate-50/50'}`}>
                    <td className="px-4 py-3.5">
                      <p className="font-medium text-slate-900">{item.name}</p>
                      <p className="text-xs text-slate-400 font-mono">{item.sku}</p>
                    </td>
                    <td className="px-4 py-3.5">
                      <span className="text-xs bg-slate-100 px-2 py-0.5 rounded text-slate-600">{item.category}</span>
                    </td>
                    <td className="px-4 py-3.5 font-semibold text-slate-900">{formatPrice(item.price)}</td>
                    <td className="px-4 py-3.5">
                      {isEditing ? (
                        <input
                          type="number"
                          value={vals?.price || item.price}
                          onChange={e => setEditValues(prev => ({ ...prev, [item.id]: { ...prev[item.id], price: Number(e.target.value) } }))}
                          className="w-28 px-2 py-1.5 border border-blue-400 rounded-lg text-sm focus:outline-none focus:ring-1 focus:ring-blue-500"
                        />
                      ) : (
                        <span className="text-slate-600">{formatPrice(item.price)}</span>
                      )}
                    </td>
                    <td className="px-4 py-3.5">
                      {isEditing ? (
                        <div className="flex items-center gap-1">
                          <input
                            type="number"
                            min={0}
                            max={40}
                            value={vals?.discount || 0}
                            onChange={e => setEditValues(prev => ({ ...prev, [item.id]: { ...prev[item.id], discount: Number(e.target.value) } }))}
                            className="w-16 px-2 py-1.5 border border-blue-400 rounded-lg text-sm focus:outline-none focus:ring-1 focus:ring-blue-500"
                          />
                          <span className="text-slate-500 text-xs">%</span>
                        </div>
                      ) : (
                        <span className="text-slate-400">0%</span>
                      )}
                    </td>
                    <td className="px-4 py-3.5">
                      {isEditing && discountPct > 0 ? (
                        <div className="flex items-center gap-1">
                          {priceChange < 0 ? (
                            <TrendingDown size={14} className="text-green-500" />
                          ) : (
                            <TrendingUp size={14} className="text-red-500" />
                          )}
                          <span className={`text-sm font-medium ${priceChange < 0 ? 'text-green-600' : 'text-red-600'}`}>
                            {priceChange < 0 ? '' : '+'}{formatPrice(Math.abs(priceChange))}
                          </span>
                        </div>
                      ) : (
                        <span className="text-slate-300">—</span>
                      )}
                    </td>
                    <td className="px-4 py-3.5">
                      {isEditing ? (
                        <div className="flex gap-1">
                          <button
                            onClick={() => setEditing(null)}
                            className="p-1.5 rounded-lg bg-green-100 text-green-600 hover:bg-green-200 transition-colors"
                          >
                            <Save size={13} />
                          </button>
                          <button
                            onClick={() => { setEditing(null); setEditValues(prev => { const n = { ...prev }; delete n[item.id]; return n; }); }}
                            className="p-1.5 rounded-lg bg-red-100 text-red-600 hover:bg-red-200 transition-colors"
                          >
                            <X size={13} />
                          </button>
                        </div>
                      ) : (
                        <button
                          onClick={() => startEdit(item.id, item.price)}
                          className="flex items-center gap-1 text-xs text-blue-600 hover:text-blue-700 px-2 py-1 rounded-lg hover:bg-blue-50 transition-colors"
                        >
                          <Edit3 size={12} /> Edit
                        </button>
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Pricing rules */}
      <div className="bg-white rounded-xl border border-slate-100 p-5">
        <h3 className="font-semibold text-slate-900 mb-4">Automated Pricing Rules</h3>
        <div className="space-y-3">
          {[
            { rule: 'Flash Sale — Accessories', condition: 'Every Saturday 10am-6pm', discount: '15% off all accessories', status: 'Active' },
            { rule: 'Low Stock Pricing', condition: 'Stock < 10 units', discount: 'Increase price by 5%', status: 'Active' },
            { rule: 'EMI Festival Campaign', condition: 'Code: EMIFAST', discount: '5% off + zero-cost EMI', status: 'Active' },
            { rule: 'Clearance Mode', condition: 'Stock = 0 reorder', discount: 'Not applicable', status: 'Inactive' },
          ].map((rule, i) => (
            <div key={i} className="flex items-center justify-between p-4 border border-slate-100 rounded-xl">
              <div>
                <p className="text-sm font-medium text-slate-900">{rule.rule}</p>
                <p className="text-xs text-slate-500 mt-0.5">Condition: {rule.condition} · Effect: {rule.discount}</p>
              </div>
              <span className={`text-xs font-medium px-2 py-0.5 rounded-full ${rule.status === 'Active' ? 'bg-green-50 text-green-700 border border-green-200' : 'bg-slate-50 text-slate-500 border border-slate-200'}`}>
                {rule.status}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
