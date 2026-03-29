import { useState } from 'react';
import { Search, Download, Eye, AlertTriangle } from 'lucide-react';
import { ADMIN_TRANSACTIONS, formatPrice } from '../../data/mockData';
import { StatusBadge } from '../shared/StatusBadge';

export function AdminTransactionsPage() {
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [riskFilter, setRiskFilter] = useState('all');

  const filtered = ADMIN_TRANSACTIONS.filter(tx => {
    if (statusFilter !== 'all' && tx.status !== statusFilter) return false;
    if (riskFilter !== 'all' && tx.risk !== riskFilter) return false;
    if (search && !tx.customer.toLowerCase().includes(search.toLowerCase()) && !tx.txId.toLowerCase().includes(search.toLowerCase())) return false;
    return true;
  });

  const totalVolume = ADMIN_TRANSACTIONS.reduce((s, t) => s + t.amount, 0);
  const highRisk = ADMIN_TRANSACTIONS.filter(t => t.risk === 'high').length;

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-bold text-slate-900">Transaction Monitoring</h1>
          <p className="text-slate-500 text-sm mt-0.5">Real-time transaction oversight and risk management</p>
        </div>
        <button className="flex items-center gap-1.5 px-3 py-2 border border-slate-200 rounded-lg text-sm text-slate-600 hover:bg-slate-50 transition-colors bg-white">
          <Download size={14} /> Export Report
        </button>
      </div>

      {/* Stats row */}
      <div className="grid grid-cols-4 gap-4">
        {[
          { label: 'Total Volume (Today)', value: formatPrice(totalVolume), color: 'text-blue-600', bg: 'bg-blue-50' },
          { label: 'Completed', value: ADMIN_TRANSACTIONS.filter(t => t.status === 'completed').length, color: 'text-green-600', bg: 'bg-green-50' },
          { label: 'Under Review', value: ADMIN_TRANSACTIONS.filter(t => t.status === 'under_review').length, color: 'text-amber-600', bg: 'bg-amber-50' },
          { label: 'High Risk Flagged', value: highRisk, color: 'text-red-600', bg: 'bg-red-50' },
        ].map(s => (
          <div key={s.label} className={`${s.bg} rounded-xl border border-slate-100 p-4`}>
            <p className={`text-xl font-bold ${s.color}`}>{s.value}</p>
            <p className="text-xs text-slate-600 mt-1">{s.label}</p>
          </div>
        ))}
      </div>

      {/* High risk alert */}
      {highRisk > 0 && (
        <div className="bg-red-50 border border-red-200 rounded-xl p-4 flex items-start gap-3">
          <AlertTriangle size={18} className="text-red-500 flex-shrink-0 mt-0.5" />
          <div>
            <p className="text-sm font-medium text-red-800">{highRisk} High-Risk Transaction{highRisk > 1 ? 's' : ''} Detected</p>
            <p className="text-xs text-red-600 mt-0.5">Immediate review required. Transactions have been automatically placed under review.</p>
          </div>
        </div>
      )}

      {/* Filters */}
      <div className="flex flex-wrap gap-3 bg-white p-3 rounded-xl border border-slate-100">
        <div className="relative flex-1 min-w-48">
          <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            value={search}
            onChange={e => setSearch(e.target.value)}
            placeholder="Search transactions..."
            className="w-full pl-9 pr-4 py-2 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
        <div className="flex gap-2 flex-wrap">
          <div className="flex gap-1">
            {['all', 'completed', 'under_review', 'failed'].map(s => (
              <button
                key={s}
                onClick={() => setStatusFilter(s)}
                className={`px-2.5 py-2 rounded-lg text-xs font-medium transition-colors ${statusFilter === s ? 'bg-blue-600 text-white' : 'border border-slate-200 text-slate-600 hover:border-blue-400 bg-white'}`}
              >
                {s === 'all' ? 'All' : s === 'under_review' ? 'Under Review' : s.charAt(0).toUpperCase() + s.slice(1)}
              </button>
            ))}
          </div>
          <div className="flex gap-1">
            {['all', 'low', 'medium', 'high'].map(r => (
              <button
                key={r}
                onClick={() => setRiskFilter(r)}
                className={`px-2.5 py-2 rounded-lg text-xs font-medium transition-colors ${riskFilter === r ? (r === 'high' ? 'bg-red-600 text-white' : r === 'medium' ? 'bg-amber-500 text-white' : 'bg-green-600 text-white') : 'border border-slate-200 text-slate-600 hover:border-slate-300 bg-white'}`}
              >
                {r === 'all' ? 'All Risk' : `${r.charAt(0).toUpperCase() + r.slice(1)} Risk`}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Table */}
      <div className="bg-white rounded-xl border border-slate-100 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-slate-50 border-b border-slate-100">
              <tr>
                {['Tx ID', 'Date', 'Customer', 'Product', 'Amount', 'Method', 'Status', 'Risk', 'Action'].map(h => (
                  <th key={h} className="px-4 py-3 text-left text-xs font-semibold text-slate-500 whitespace-nowrap">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {filtered.map((tx) => (
                <tr key={tx.id} className={`border-b border-slate-50 last:border-b-0 hover:bg-slate-50/50 transition-colors ${tx.risk === 'high' ? 'bg-red-50/30' : ''}`}>
                  <td className="px-4 py-3.5">
                    <div className="flex items-center gap-1.5">
                      {tx.risk === 'high' && <AlertTriangle size={12} className="text-red-500 flex-shrink-0" />}
                      <span className="font-mono text-xs text-blue-600">{tx.txId}</span>
                    </div>
                  </td>
                  <td className="px-4 py-3.5 text-xs text-slate-500 whitespace-nowrap">{tx.date}</td>
                  <td className="px-4 py-3.5 font-medium text-slate-900 whitespace-nowrap">{tx.customer}</td>
                  <td className="px-4 py-3.5 text-slate-600 whitespace-nowrap">{tx.product}</td>
                  <td className="px-4 py-3.5 font-semibold text-slate-900">{formatPrice(tx.amount)}</td>
                  <td className="px-4 py-3.5 text-xs text-slate-500">{tx.method}</td>
                  <td className="px-4 py-3.5"><StatusBadge status={tx.status} /></td>
                  <td className="px-4 py-3.5"><StatusBadge status={tx.risk} /></td>
                  <td className="px-4 py-3.5">
                    <div className="flex gap-1">
                      <button className="p-1.5 rounded-lg hover:bg-blue-50 text-slate-500 hover:text-blue-600 transition-colors">
                        <Eye size={13} />
                      </button>
                      {tx.status === 'under_review' && (
                        <button className="text-xs px-2 py-1 bg-amber-100 text-amber-700 rounded-lg hover:bg-amber-200 transition-colors font-medium">
                          Review
                        </button>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
