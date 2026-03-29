import { TrendingUp, ShoppingBag, RotateCcw, Package, Users, AlertTriangle, ArrowUpRight } from 'lucide-react';
import { ADMIN_STATS, REVENUE_DATA, CATEGORY_DATA, ADMIN_TRANSACTIONS, formatPrice } from '../../data/mockData';
import { StatusBadge } from '../shared/StatusBadge';
import {
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  PieChart, Pie, Cell, BarChart, Bar
} from 'recharts';

export function AdminDashboardPage() {
  const kpis = [
    { label: 'Total Revenue (Mar)', value: formatPrice(ADMIN_STATS.totalRevenue), growth: `+${ADMIN_STATS.revenueGrowth}%`, icon: TrendingUp, color: 'blue', iconBg: 'bg-blue-100', iconColor: 'text-blue-600' },
    { label: 'Total Orders', value: ADMIN_STATS.totalOrders.toLocaleString(), growth: `+${ADMIN_STATS.ordersGrowth}%`, icon: ShoppingBag, color: 'green', iconBg: 'bg-green-100', iconColor: 'text-green-600' },
    { label: 'Pending Refunds', value: ADMIN_STATS.pendingRefunds, growth: null, icon: RotateCcw, color: 'amber', iconBg: 'bg-amber-100', iconColor: 'text-amber-600' },
    { label: 'Active Inventory', value: ADMIN_STATS.activeInventory, growth: null, icon: Package, color: 'purple', iconBg: 'bg-purple-100', iconColor: 'text-purple-600' },
    { label: 'Active Users', value: ADMIN_STATS.activeUsers.toLocaleString(), growth: '+8.2%', icon: Users, color: 'cyan', iconBg: 'bg-cyan-100', iconColor: 'text-cyan-600' },
    { label: 'Avg. Order Value', value: formatPrice(ADMIN_STATS.avgOrderValue), growth: '+4.1%', icon: ArrowUpRight, color: 'indigo', iconBg: 'bg-indigo-100', iconColor: 'text-indigo-600' },
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-bold text-slate-900">Merchant Dashboard</h1>
          <p className="text-slate-500 text-sm mt-0.5">Thursday, March 26, 2026 · Real-time monitoring active</p>
        </div>
        <div className="flex items-center gap-2 bg-green-50 border border-green-200 px-3 py-1.5 rounded-lg">
          <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
          <span className="text-sm text-green-700 font-medium">All Systems Operational</span>
        </div>
      </div>

      {/* Alerts */}
      <div className="bg-amber-50 border border-amber-200 rounded-xl p-4 flex items-start gap-3">
        <AlertTriangle size={18} className="text-amber-500 flex-shrink-0 mt-0.5" />
        <div>
          <p className="text-sm font-medium text-amber-800">2 High-Risk Transactions Flagged</p>
          <p className="text-xs text-amber-700 mt-0.5">TXN-890-26 and TXN-888-26 require manual review. Click Security tab for details.</p>
        </div>
      </div>

      {/* KPIs */}
      <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
        {kpis.map(kpi => (
          <div key={kpi.label} className="bg-white rounded-xl border border-slate-100 p-5">
            <div className="flex items-start justify-between mb-3">
              <div className={`w-9 h-9 ${kpi.iconBg} rounded-lg flex items-center justify-center`}>
                <kpi.icon size={18} className={kpi.iconColor} />
              </div>
              {kpi.growth && (
                <span className={`text-xs font-medium ${kpi.growth.startsWith('+') ? 'text-green-600 bg-green-50' : 'text-red-600 bg-red-50'} px-2 py-0.5 rounded-full`}>
                  {kpi.growth}
                </span>
              )}
            </div>
            <p className="text-2xl font-bold text-slate-900">{kpi.value}</p>
            <p className="text-xs text-slate-500 mt-1">{kpi.label}</p>
          </div>
        ))}
      </div>

      {/* Charts row */}
      <div className="grid md:grid-cols-3 gap-5">
        {/* Revenue chart */}
        <div className="md:col-span-2 bg-white rounded-xl border border-slate-100 p-5">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-semibold text-slate-900">Revenue (6 Months)</h3>
            <span className="text-xs text-slate-400">Oct – Mar 2026</span>
          </div>
          <div className="h-52">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={REVENUE_DATA}>
                <CartesianGrid strokeDasharray="3 3" stroke="#F1F5F9" vertical={false} />
                <XAxis dataKey="month" tick={{ fontSize: 12, fill: '#94A3B8' }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 11, fill: '#94A3B8' }} axisLine={false} tickLine={false} tickFormatter={v => `₹${(v / 1000).toFixed(0)}k`} />
                <Tooltip formatter={(v: number) => formatPrice(v)} />
                <Line type="monotone" dataKey="revenue" stroke="#2563EB" strokeWidth={2.5} dot={{ fill: '#2563EB', r: 4 }} activeDot={{ r: 6 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Category pie */}
        <div className="bg-white rounded-xl border border-slate-100 p-5">
          <h3 className="font-semibold text-slate-900 mb-4">Sales by Category</h3>
          <div className="h-32">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={CATEGORY_DATA} cx="50%" cy="50%" outerRadius={60} dataKey="value" paddingAngle={3}>
                  {CATEGORY_DATA.map((entry, i) => <Cell key={i} fill={entry.color} />)}
                </Pie>
                <Tooltip formatter={(v: number) => `${v}%`} />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="space-y-2 mt-2">
            {CATEGORY_DATA.map(cat => (
              <div key={cat.name} className="flex items-center justify-between text-sm">
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full" style={{ background: cat.color }} />
                  <span className="text-slate-600">{cat.name}</span>
                </div>
                <span className="font-medium text-slate-900">{cat.value}%</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Orders bar */}
      <div className="bg-white rounded-xl border border-slate-100 p-5">
        <h3 className="font-semibold text-slate-900 mb-4">Monthly Orders</h3>
        <div className="h-40">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={REVENUE_DATA} barSize={28}>
              <CartesianGrid strokeDasharray="3 3" stroke="#F1F5F9" vertical={false} />
              <XAxis dataKey="month" tick={{ fontSize: 12, fill: '#94A3B8' }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 11, fill: '#94A3B8' }} axisLine={false} tickLine={false} />
              <Tooltip />
              <Bar dataKey="orders" fill="#2563EB" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Recent transactions */}
      <div className="bg-white rounded-xl border border-slate-100 overflow-hidden">
        <div className="flex items-center justify-between p-5 border-b border-slate-100">
          <h3 className="font-semibold text-slate-900">Recent Transactions</h3>
          <a href="/admin/transactions" className="text-sm text-blue-600 hover:text-blue-700">View All →</a>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-slate-50">
              <tr>
                {['Tx ID', 'Customer', 'Product', 'Amount', 'Method', 'Status', 'Risk'].map(h => (
                  <th key={h} className="px-4 py-3 text-left text-xs font-semibold text-slate-500">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {ADMIN_TRANSACTIONS.slice(0, 5).map((tx, i) => (
                <tr key={tx.id} className={`border-t border-slate-50 hover:bg-slate-50/50 transition-colors`}>
                  <td className="px-4 py-3 font-mono text-blue-600 text-xs">{tx.txId}</td>
                  <td className="px-4 py-3 text-slate-700 whitespace-nowrap">{tx.customer}</td>
                  <td className="px-4 py-3 text-slate-600 whitespace-nowrap">{tx.product}</td>
                  <td className="px-4 py-3 font-semibold text-slate-900">{formatPrice(tx.amount)}</td>
                  <td className="px-4 py-3 text-slate-500 text-xs">{tx.method}</td>
                  <td className="px-4 py-3"><StatusBadge status={tx.status} /></td>
                  <td className="px-4 py-3"><StatusBadge status={tx.risk} /></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
