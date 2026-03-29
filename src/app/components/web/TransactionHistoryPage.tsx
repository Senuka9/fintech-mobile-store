import { useState } from 'react';
import { Link } from 'react-router';
import { Download, Filter, Search, ChevronRight, ChevronLeft, BarChart2, ArrowUpRight, ArrowDownLeft } from 'lucide-react';
import { TRANSACTIONS, formatPrice } from '../../data/mockData';
import { StatusBadge } from '../shared/StatusBadge';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const SPENDING_DATA = [
  { month: 'Oct', amount: 0 },
  { month: 'Nov', amount: 8999 },
  { month: 'Dec', amount: 0 },
  { month: 'Jan', amount: 64999 },
  { month: 'Feb', amount: 79999 + 1499 },
  { month: 'Mar', amount: 89999 + 8999 + 2999 + 24999 },
];

export function TransactionHistoryPage() {
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [page, setPage] = useState(1);

  const filtered = TRANSACTIONS.filter(tx => {
    if (statusFilter !== 'all' && tx.status !== statusFilter) return false;
    if (search && !tx.product.toLowerCase().includes(search.toLowerCase()) && !tx.orderId.toLowerCase().includes(search.toLowerCase())) return false;
    return true;
  });

  const totalSpend = TRANSACTIONS.filter(t => t.status === 'completed').reduce((s, t) => s + t.amount, 0);

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8">
      {/* Header */}
      <nav className="flex items-center gap-1.5 text-sm text-slate-500 mb-6">
        <Link to="/" className="hover:text-slate-700">Home</Link>
        <ChevronRight size={14} />
        <span className="text-slate-900 font-medium">Transaction History</span>
      </nav>

      <div className="flex items-center gap-3 mb-8">
        <div className="w-10 h-10 bg-blue-100 rounded-xl flex items-center justify-center">
          <BarChart2 size={20} className="text-blue-600" />
        </div>
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Transaction History</h1>
          <p className="text-slate-500 text-sm">All your purchases and payment records</p>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
        {[
          { label: 'Total Spent', value: formatPrice(totalSpend), icon: <ArrowUpRight size={16} />, color: 'text-blue-600', bg: 'bg-blue-50' },
          { label: 'Total Orders', value: TRANSACTIONS.length, icon: <BarChart2 size={16} />, color: 'text-slate-700', bg: 'bg-slate-50' },
          { label: 'Completed', value: TRANSACTIONS.filter(t => t.status === 'completed').length, icon: <ArrowUpRight size={16} />, color: 'text-green-600', bg: 'bg-green-50' },
          { label: 'Refunded', value: TRANSACTIONS.filter(t => t.status === 'refunded').length, icon: <ArrowDownLeft size={16} />, color: 'text-purple-600', bg: 'bg-purple-50' },
        ].map(stat => (
          <div key={stat.label} className="bg-white rounded-xl border border-slate-100 p-4">
            <div className={`w-8 h-8 ${stat.bg} rounded-lg flex items-center justify-center ${stat.color} mb-2`}>
              {stat.icon}
            </div>
            <p className="text-2xl font-bold text-slate-900">{stat.value}</p>
            <p className="text-xs text-slate-500 mt-0.5">{stat.label}</p>
          </div>
        ))}
      </div>

      {/* Spending chart */}
      <div className="bg-white rounded-2xl border border-slate-100 p-5 mb-8">
        <h3 className="font-semibold text-slate-900 mb-4">Monthly Spending</h3>
        <div className="h-48">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={SPENDING_DATA}>
              <defs>
                <linearGradient id="spend" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#2563EB" stopOpacity={0.15} />
                  <stop offset="100%" stopColor="#2563EB" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#F1F5F9" vertical={false} />
              <XAxis dataKey="month" tick={{ fontSize: 12, fill: '#94A3B8' }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 11, fill: '#94A3B8' }} axisLine={false} tickLine={false} tickFormatter={v => v === 0 ? '₹0' : `₹${(v / 1000).toFixed(0)}k`} />
              <Tooltip formatter={(v: number) => formatPrice(v)} />
              <Area type="monotone" dataKey="amount" stroke="#2563EB" strokeWidth={2} fill="url(#spend)" dot={{ fill: '#2563EB', strokeWidth: 2, r: 4 }} />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-3 mb-5">
        <div className="relative flex-1">
          <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            value={search}
            onChange={e => setSearch(e.target.value)}
            placeholder="Search orders..."
            className="w-full pl-9 pr-4 py-2.5 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white"
          />
        </div>
        <div className="flex gap-2">
          {['all', 'completed', 'pending', 'failed', 'refunded'].map(status => (
            <button
              key={status}
              onClick={() => setStatusFilter(status)}
              className={`px-3 py-2 rounded-lg text-xs font-medium capitalize transition-colors ${statusFilter === status ? 'bg-blue-600 text-white' : 'bg-white border border-slate-200 text-slate-600 hover:border-blue-400'}`}
            >
              {status}
            </button>
          ))}
        </div>
      </div>

      {/* Table */}
      <div className="bg-white rounded-2xl border border-slate-100 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-slate-50 border-b border-slate-100">
              <tr>
                {['Order ID', 'Date', 'Product', 'Amount', 'Payment', 'Status', 'Actions'].map(h => (
                  <th key={h} className="px-5 py-3 text-left text-xs font-semibold text-slate-500">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {filtered.map((tx, i) => (
                <tr key={tx.id} className={`border-b border-slate-50 last:border-b-0 hover:bg-slate-50/50 transition-colors ${i % 2 === 0 ? '' : ''}`}>
                  <td className="px-5 py-4">
                    <span className="font-mono text-sm text-blue-600">{tx.orderId}</span>
                  </td>
                  <td className="px-5 py-4 text-sm text-slate-600 whitespace-nowrap">
                    {new Date(tx.date).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}
                  </td>
                  <td className="px-5 py-4">
                    <p className="text-sm font-medium text-slate-900 whitespace-nowrap">{tx.product}</p>
                  </td>
                  <td className="px-5 py-4">
                    <span className="text-sm font-semibold text-slate-900">{formatPrice(tx.amount)}</span>
                  </td>
                  <td className="px-5 py-4 text-sm text-slate-600 whitespace-nowrap">{tx.paymentMethod}</td>
                  <td className="px-5 py-4">
                    <StatusBadge status={tx.status} />
                  </td>
                  <td className="px-5 py-4">
                    <div className="flex items-center gap-2">
                      <button className="flex items-center gap-1 text-xs text-blue-600 hover:text-blue-700 px-2 py-1 rounded-lg hover:bg-blue-50 transition-colors">
                        <Download size={12} /> Invoice
                      </button>
                      {tx.status === 'completed' && (
                        <Link to="/refunds" className="text-xs text-slate-500 hover:text-slate-700 px-2 py-1 rounded-lg hover:bg-slate-100 transition-colors">
                          Refund
                        </Link>
                      )}
                    </div>
                  </td>
                </tr>
              ))}

              {filtered.length === 0 && (
                <tr>
                  <td colSpan={7} className="px-5 py-12 text-center text-slate-500">
                    No transactions found
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        <div className="flex items-center justify-between px-5 py-4 border-t border-slate-100 bg-slate-50">
          <p className="text-sm text-slate-500">Showing {filtered.length} of {TRANSACTIONS.length} transactions</p>
          <div className="flex items-center gap-1">
            <button onClick={() => setPage(Math.max(1, page - 1))} className="p-1.5 rounded-lg hover:bg-slate-200 text-slate-600 transition-colors">
              <ChevronLeft size={16} />
            </button>
            <span className="px-3 py-1 bg-blue-600 text-white rounded-lg text-sm">{page}</span>
            <button onClick={() => setPage(page + 1)} className="p-1.5 rounded-lg hover:bg-slate-200 text-slate-600 transition-colors">
              <ChevronRight size={16} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
