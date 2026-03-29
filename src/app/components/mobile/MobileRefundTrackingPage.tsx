import { Link } from 'react-router';
import { ChevronLeft, RotateCcw, CheckCircle2, Clock, XCircle, ChevronRight, MessageSquare, Phone } from 'lucide-react';
import { useState } from 'react';
import { REFUNDS, TRANSACTIONS, formatPrice } from '../../data/mockData';

const STATUS_STYLES = {
  requested:    { label: 'Submitted',    color: 'text-blue-600',   bg: 'bg-blue-100',   border: 'border-blue-200'   },
  under_review: { label: 'In Review',    color: 'text-amber-600',  bg: 'bg-amber-100',  border: 'border-amber-200'  },
  approved:     { label: 'Approved',     color: 'text-green-600',  bg: 'bg-green-100',  border: 'border-green-200'  },
  processed:    { label: 'Processed',    color: 'text-green-600',  bg: 'bg-green-100',  border: 'border-green-200'  },
  rejected:     { label: 'Rejected',     color: 'text-red-600',    bg: 'bg-red-100',    border: 'border-red-200'    },
};

export function MobileRefundTrackingPage() {
  const [tab, setTab] = useState<'active' | 'request'>('active');
  const [selectedRefund, setSelectedRefund] = useState<string | null>(null);
  const [reason, setReason] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [selectedOrder, setSelectedOrder] = useState('');

  const refund = REFUNDS[0];
  const detail = selectedRefund ? REFUNDS.find(r => r.id === selectedRefund) || refund : null;

  return (
    <div className="bg-slate-50 min-h-full">
      {/* Header */}
      <div className="bg-white border-b border-slate-100 px-4 py-3">
        <div className="flex items-center gap-3 mb-3">
          <Link to="/mobile/profile" className="w-8 h-8 bg-slate-100 rounded-xl flex items-center justify-center">
            <ChevronLeft size={16} className="text-slate-700" />
          </Link>
          <div className="flex items-center gap-2">
            <RotateCcw size={16} className="text-blue-600" />
            <h2 className="font-bold text-slate-900">Refund Tracking</h2>
          </div>
        </div>

        <div className="flex gap-2">
          {(['active', 'request'] as const).map(t => (
            <button
              key={t}
              onClick={() => { setTab(t); setSelectedRefund(null); }}
              className={`px-4 py-1.5 rounded-xl text-xs font-semibold transition-colors ${tab === t ? 'bg-blue-600 text-white' : 'bg-slate-100 text-slate-600'}`}
            >
              {t === 'active' ? 'My Refunds' : 'New Request'}
            </button>
          ))}
        </div>
      </div>

      <div className="p-4 pb-8 space-y-4">
        {tab === 'active' ? (
          <>
            {selectedRefund ? (
              /* Detail view */
              <div className="space-y-4">
                <button onClick={() => setSelectedRefund(null)} className="flex items-center gap-1 text-xs text-blue-600">
                  <ChevronLeft size={14} /> All Refunds
                </button>

                <div className="bg-white rounded-2xl border border-slate-100 p-4">
                  <div className="flex items-start justify-between mb-3">
                    <div>
                      <p className="text-sm font-bold text-slate-900">{refund.product}</p>
                      <p className="text-xs text-slate-500">{refund.orderId}</p>
                    </div>
                    <span className={`text-xs font-bold px-2.5 py-1 rounded-full border ${STATUS_STYLES[refund.status].color} ${STATUS_STYLES[refund.status].bg} ${STATUS_STYLES[refund.status].border}`}>
                      {STATUS_STYLES[refund.status].label}
                    </span>
                  </div>

                  <div className="flex justify-between text-sm mb-4">
                    <span className="text-slate-500">Refund Amount</span>
                    <span className="font-bold text-green-700">{formatPrice(refund.amount)}</span>
                  </div>

                  {/* Timeline */}
                  <div className="relative pl-5">
                    {refund.timeline.map((step, i) => (
                      <div key={i} className="relative mb-5 last:mb-0">
                        <div className={`absolute -left-5 top-1 w-3.5 h-3.5 rounded-full border-2 z-10 ${step.done ? 'bg-green-500 border-green-500' : 'bg-white border-slate-300'}`}>
                          {step.done && <CheckCircle2 size={14} className="text-white absolute -top-0.5 -left-0.5" />}
                        </div>
                        {i < refund.timeline.length - 1 && (
                          <div className={`absolute -left-3.5 top-4 w-0.5 h-6 ${step.done ? 'bg-green-400' : 'bg-slate-200'}`} />
                        )}
                        <div className="ml-2">
                          <p className={`text-xs font-semibold ${step.done ? 'text-green-700' : 'text-slate-500'}`}>{step.step}</p>
                          <p className="text-xs text-slate-400">{step.date}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="bg-white rounded-2xl border border-slate-100 p-4">
                  <h3 className="text-sm font-semibold text-slate-900 mb-2">Refund Details</h3>
                  <div className="space-y-2">
                    {[
                      { label: 'Reason', value: refund.reason },
                      { label: 'Requested', value: refund.requestDate },
                      { label: 'Method', value: 'Original payment source' },
                      { label: 'Expected', value: refund.expectedDate || 'Processing' },
                    ].map(r => (
                      <div key={r.label} className="flex justify-between text-xs">
                        <span className="text-slate-500">{r.label}</span>
                        <span className="text-slate-800 font-medium text-right max-w-48">{r.value}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Support */}
                <div className="bg-blue-50 border border-blue-100 rounded-2xl p-4">
                  <p className="text-xs font-semibold text-blue-900 mb-3">Need Help with this Refund?</p>
                  <div className="flex gap-2">
                    <button className="flex-1 flex items-center justify-center gap-1.5 bg-blue-600 text-white py-2.5 rounded-xl text-xs font-bold">
                      <MessageSquare size={13} /> Live Chat
                    </button>
                    <button className="flex-1 flex items-center justify-center gap-1.5 bg-white border border-blue-200 text-blue-700 py-2.5 rounded-xl text-xs font-bold">
                      <Phone size={13} /> Call Us
                    </button>
                  </div>
                </div>
              </div>
            ) : (
              /* List view */
              <>
                {/* Summary */}
                <div className="grid grid-cols-3 gap-3">
                  {[
                    { label: 'Active', value: 1, color: 'text-amber-600', bg: 'bg-amber-50 border-amber-200' },
                    { label: 'Processed', value: 1, color: 'text-green-600', bg: 'bg-green-50 border-green-200' },
                    { label: 'Total ₹', value: formatPrice(refund.amount), color: 'text-blue-600', bg: 'bg-blue-50 border-blue-200' },
                  ].map(s => (
                    <div key={s.label} className={`${s.bg} border rounded-xl p-3 text-center`}>
                      <p className={`text-sm font-bold ${s.color}`}>{s.value}</p>
                      <p className="text-xs text-slate-500">{s.label}</p>
                    </div>
                  ))}
                </div>

                {/* Refund cards */}
                {REFUNDS.map(r => {
                  const st = STATUS_STYLES[r.status];
                  const doneSteps = r.timeline.filter(s => s.done).length;
                  const progress = (doneSteps / r.timeline.length) * 100;
                  return (
                    <button key={r.id} onClick={() => setSelectedRefund(r.id)} className="w-full bg-white rounded-2xl border border-slate-100 p-4 text-left">
                      <div className="flex items-start justify-between mb-2">
                        <div>
                          <p className="text-sm font-bold text-slate-900 line-clamp-1">{r.product}</p>
                          <p className="text-xs text-slate-500">{r.orderId} · {r.requestDate}</p>
                        </div>
                        <div className="flex items-center gap-2">
                          <span className={`text-xs font-bold px-2 py-0.5 rounded-full border ${st.color} ${st.bg} ${st.border}`}>{st.label}</span>
                          <ChevronRight size={14} className="text-slate-400" />
                        </div>
                      </div>
                      <div className="flex items-center justify-between text-xs text-slate-500 mb-2">
                        <span>Refund: <span className="font-bold text-green-600">{formatPrice(r.amount)}</span></span>
                        <span>{doneSteps}/{r.timeline.length} steps</span>
                      </div>
                      <div className="h-1.5 bg-slate-100 rounded-full overflow-hidden">
                        <div className="h-full bg-green-500 rounded-full transition-all" style={{ width: `${progress}%` }} />
                      </div>
                    </button>
                  );
                })}
              </>
            )}
          </>
        ) : (
          /* Request new refund */
          submitted ? (
            <div className="bg-white rounded-2xl border border-slate-100 p-8 text-center">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <CheckCircle2 size={32} className="text-green-600" />
              </div>
              <h3 className="font-bold text-slate-900">Refund Requested!</h3>
              <p className="text-slate-500 text-sm mt-1">Refund ID: RFD-{Math.floor(Math.random() * 9000) + 1000}</p>
              <p className="text-xs text-slate-400 mt-2">Our team will review within 24-48 hours. Expected credit: 5-7 business days.</p>
              <button onClick={() => { setSubmitted(false); setTab('active'); }} className="mt-5 block w-full bg-blue-600 text-white py-3.5 rounded-2xl font-bold text-sm">
                Track Refund Status
              </button>
            </div>
          ) : (
            <div className="space-y-4">
              {/* Select order */}
              <div className="bg-white rounded-2xl border border-slate-100 p-4">
                <h3 className="text-sm font-semibold text-slate-900 mb-3">Select Order</h3>
                <div className="space-y-2">
                  {TRANSACTIONS.filter(t => t.status === 'completed').slice(0, 3).map(tx => (
                    <label key={tx.id} className={`flex items-center gap-3 p-3 rounded-xl border-2 cursor-pointer ${selectedOrder === tx.id ? 'border-blue-500 bg-blue-50' : 'border-slate-100'}`}>
                      <input type="radio" name="order" value={tx.id} checked={selectedOrder === tx.id} onChange={() => setSelectedOrder(tx.id)} className="w-4 h-4 text-blue-600" />
                      <div className="flex-1 min-w-0">
                        <p className="text-xs font-semibold text-slate-900 line-clamp-1">{tx.product}</p>
                        <p className="text-xs text-slate-400">{tx.orderId} · {tx.date}</p>
                      </div>
                      <span className="text-xs font-bold text-slate-700">{formatPrice(tx.amount)}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Reason */}
              <div className="bg-white rounded-2xl border border-slate-100 p-4">
                <h3 className="text-sm font-semibold text-slate-900 mb-3">Reason for Refund</h3>
                <div className="grid grid-cols-2 gap-2 mb-3">
                  {['Defective product', 'Wrong item', 'Not as described', 'Changed mind', 'Late delivery', 'Other'].map(r => (
                    <button key={r} onClick={() => setReason(r)} className={`py-2.5 px-3 rounded-xl border-2 text-xs font-medium transition-all text-left ${reason === r ? 'border-blue-500 bg-blue-50 text-blue-700' : 'border-slate-100 text-slate-600'}`}>
                      {r}
                    </button>
                  ))}
                </div>
                <textarea
                  placeholder="Describe the issue in detail..."
                  className="w-full p-3 border-2 border-slate-200 rounded-xl text-xs text-slate-700 focus:outline-none focus:border-blue-500 resize-none"
                  rows={3}
                />
              </div>

              {/* Policy */}
              <div className="bg-amber-50 border border-amber-200 rounded-2xl p-4">
                <div className="flex items-start gap-2">
                  <Clock size={13} className="text-amber-600 mt-0.5 flex-shrink-0" />
                  <div>
                    <p className="text-xs font-semibold text-amber-900">Refund Policy</p>
                    <p className="text-xs text-amber-700 mt-0.5">Returns accepted within 10 days of delivery. Refund credited within 5-7 business days. Items must be unused and in original packaging.</p>
                  </div>
                </div>
              </div>

              <button
                onClick={() => { if (selectedOrder && reason) setSubmitted(true); }}
                disabled={!selectedOrder || !reason}
                className={`w-full py-4 rounded-2xl font-bold text-sm transition-colors ${selectedOrder && reason ? 'bg-blue-600 text-white' : 'bg-slate-100 text-slate-400'}`}
              >
                Submit Refund Request
              </button>
            </div>
          )
        )}
      </div>
    </div>
  );
}
