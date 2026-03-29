import { useState } from 'react';
import { CheckCircle2, XCircle, Clock, Search, Filter } from 'lucide-react';
import { ADMIN_REFUNDS, formatPrice } from '../../data/mockData';
import { StatusBadge } from '../shared/StatusBadge';

export function AdminRefundsPage() {
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [selected, setSelected] = useState<string | null>(null);

  const filtered = ADMIN_REFUNDS.filter(r => {
    if (statusFilter !== 'all' && r.status !== statusFilter) return false;
    if (search && !r.customer.toLowerCase().includes(search.toLowerCase()) && !r.refundId.includes(search)) return false;
    return true;
  });

  const selectedRefund = ADMIN_REFUNDS.find(r => r.id === selected);

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-bold text-slate-900">Refund Management</h1>
          <p className="text-slate-500 text-sm mt-0.5">{ADMIN_REFUNDS.length} total refunds · {ADMIN_REFUNDS.filter(r => r.status === 'pending').length} pending review</p>
        </div>
        <div className="flex items-center gap-2 bg-amber-50 border border-amber-200 px-3 py-1.5 rounded-lg">
          <Clock size={14} className="text-amber-500" />
          <span className="text-sm text-amber-700 font-medium">{ADMIN_REFUNDS.filter(r => r.status === 'pending').length} Pending</span>
        </div>
      </div>

      {/* Filters */}
      <div className="flex gap-3">
        <div className="relative flex-1">
          <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            value={search}
            onChange={e => setSearch(e.target.value)}
            placeholder="Search customer or refund ID..."
            className="w-full pl-9 pr-4 py-2.5 border border-slate-200 rounded-xl text-sm bg-white focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
        <div className="flex gap-2">
          {['all', 'pending', 'approved', 'processed', 'rejected'].map(s => (
            <button
              key={s}
              onClick={() => setStatusFilter(s)}
              className={`px-3 py-2 rounded-lg text-xs font-medium capitalize transition-colors ${statusFilter === s ? 'bg-blue-600 text-white' : 'bg-white border border-slate-200 text-slate-600 hover:border-blue-400'}`}
            >
              {s}
            </button>
          ))}
        </div>
      </div>

      <div className="grid md:grid-cols-3 gap-5">
        {/* List */}
        <div className="md:col-span-2 space-y-3">
          {filtered.map(refund => (
            <div
              key={refund.id}
              onClick={() => setSelected(refund.id)}
              className={`bg-white rounded-xl border-2 p-4 cursor-pointer transition-all hover:shadow-sm ${selected === refund.id ? 'border-blue-500' : 'border-slate-100 hover:border-slate-200'}`}
            >
              <div className="flex items-start justify-between">
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <span className="font-mono text-sm text-blue-600 font-semibold">{refund.refundId}</span>
                    <StatusBadge status={refund.status} />
                  </div>
                  <p className="font-medium text-slate-900 text-sm">{refund.customer}</p>
                  <p className="text-xs text-slate-500 mt-0.5">{refund.product}</p>
                  <p className="text-xs text-slate-400 mt-1">{refund.reason}</p>
                </div>
                <div className="text-right">
                  <p className="font-bold text-slate-900">{formatPrice(refund.amount)}</p>
                  <p className="text-xs text-slate-500 mt-0.5">{refund.requestDate}</p>
                </div>
              </div>

              {refund.status === 'pending' && (
                <div className="flex gap-2 mt-3 pt-3 border-t border-slate-100">
                  <button className="flex-1 flex items-center justify-center gap-1.5 py-2 bg-green-600 hover:bg-green-700 text-white rounded-lg text-xs font-medium transition-colors">
                    <CheckCircle2 size={13} /> Approve
                  </button>
                  <button className="flex-1 flex items-center justify-center gap-1.5 py-2 border border-red-200 text-red-600 hover:bg-red-50 rounded-lg text-xs font-medium transition-colors">
                    <XCircle size={13} /> Reject
                  </button>
                </div>
              )}
            </div>
          ))}

          {filtered.length === 0 && (
            <div className="text-center py-12 bg-white rounded-xl border border-slate-100 text-slate-500 text-sm">
              No refunds found
            </div>
          )}
        </div>

        {/* Detail */}
        <div>
          {selectedRefund ? (
            <div className="bg-white rounded-xl border border-slate-100 p-5 space-y-4 sticky top-24">
              <h3 className="font-semibold text-slate-900">Refund Details</h3>
              <div className="space-y-3">
                {[
                  { label: 'Refund ID', value: selectedRefund.refundId },
                  { label: 'Customer', value: selectedRefund.customer },
                  { label: 'Order ID', value: selectedRefund.orderId },
                  { label: 'Product', value: selectedRefund.product },
                  { label: 'Amount', value: formatPrice(selectedRefund.amount) },
                  { label: 'Reason', value: selectedRefund.reason },
                  { label: 'Request Date', value: selectedRefund.requestDate },
                ].map(field => (
                  <div key={field.label} className="flex justify-between gap-3">
                    <span className="text-xs text-slate-500 flex-shrink-0">{field.label}</span>
                    <span className="text-xs font-medium text-slate-900 text-right">{field.value}</span>
                  </div>
                ))}
              </div>

              <div className="pt-3 border-t border-slate-100">
                <StatusBadge status={selectedRefund.status} size="md" />
              </div>

              {selectedRefund.status === 'pending' && (
                <div className="space-y-2">
                  <textarea
                    rows={3}
                    placeholder="Admin notes (optional)..."
                    className="w-full px-3 py-2 border border-slate-200 rounded-lg text-xs text-slate-700 focus:outline-none focus:ring-1 focus:ring-blue-500 resize-none"
                  />
                  <div className="grid grid-cols-2 gap-2">
                    <button className="py-2 bg-green-600 hover:bg-green-700 text-white rounded-lg text-xs font-medium transition-colors">
                      Approve Refund
                    </button>
                    <button className="py-2 border border-red-200 text-red-600 hover:bg-red-50 rounded-lg text-xs font-medium transition-colors">
                      Reject
                    </button>
                  </div>
                </div>
              )}

              {(selectedRefund.status === 'approved') && (
                <button className="w-full py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-xs font-medium transition-colors">
                  Process Refund to Bank
                </button>
              )}
            </div>
          ) : (
            <div className="bg-white rounded-xl border border-slate-100 p-8 text-center text-slate-400 text-sm">
              Select a refund to view details
            </div>
          )}
        </div>
      </div>

      {/* Summary stats */}
      <div className="grid grid-cols-4 gap-4">
        {[
          { label: 'Total Refunds', value: ADMIN_REFUNDS.length, color: 'text-slate-900' },
          { label: 'Pending', value: ADMIN_REFUNDS.filter(r => r.status === 'pending').length, color: 'text-amber-600' },
          { label: 'Approved', value: ADMIN_REFUNDS.filter(r => r.status === 'approved').length, color: 'text-green-600' },
          { label: 'Total Value', value: formatPrice(ADMIN_REFUNDS.reduce((s, r) => s + r.amount, 0)), color: 'text-blue-600' },
        ].map(stat => (
          <div key={stat.label} className="bg-white rounded-xl border border-slate-100 p-4 text-center">
            <p className={`text-xl font-bold ${stat.color}`}>{stat.value}</p>
            <p className="text-xs text-slate-500 mt-1">{stat.label}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
