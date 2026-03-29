import { useState } from 'react';
import { Link } from 'react-router';
import { ChevronRight, RotateCcw, CheckCircle2, Clock, XCircle, Upload } from 'lucide-react';
import { REFUNDS, TRANSACTIONS, formatPrice } from '../../data/mockData';
import { StatusBadge } from '../shared/StatusBadge';

export function RefundPage() {
  const [activeTab, setActiveTab] = useState<'request' | 'status'>('status');
  const [selectedOrder, setSelectedOrder] = useState('');
  const [reason, setReason] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const completedOrders = TRANSACTIONS.filter(t => t.status === 'completed');

  const steps = {
    requested: 1,
    under_review: 2,
    approved: 3,
    processed: 4,
    rejected: 4,
  };

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-8">
      {/* Header */}
      <nav className="flex items-center gap-1.5 text-sm text-slate-500 mb-6">
        <Link to="/" className="hover:text-slate-700">Home</Link>
        <ChevronRight size={14} />
        <span className="text-slate-900 font-medium">Refunds</span>
      </nav>

      <div className="flex items-center gap-3 mb-8">
        <div className="w-10 h-10 bg-purple-100 rounded-xl flex items-center justify-center">
          <RotateCcw size={20} className="text-purple-600" />
        </div>
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Refund Centre</h1>
          <p className="text-slate-500 text-sm">Request and track refunds for your orders</p>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex gap-1 p-1 bg-slate-100 rounded-xl w-fit mb-8">
        {[
          { key: 'status', label: 'Refund Status' },
          { key: 'request', label: 'New Refund Request' },
        ].map(tab => (
          <button
            key={tab.key}
            onClick={() => setActiveTab(tab.key as 'request' | 'status')}
            className={`px-5 py-2 rounded-lg text-sm font-medium transition-colors ${activeTab === tab.key ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600 hover:text-slate-900'}`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {activeTab === 'status' && (
        <div className="space-y-5">
          {REFUNDS.map(refund => {
            const currentStep = steps[refund.status] || 1;
            return (
              <div key={refund.id} className="bg-white rounded-2xl border border-slate-100 overflow-hidden">
                {/* Refund header */}
                <div className="flex items-start justify-between p-5 border-b border-slate-100">
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <span className="font-mono text-sm text-blue-600">RFD-{refund.id.slice(2)}</span>
                      <StatusBadge status={refund.status} />
                    </div>
                    <p className="font-semibold text-slate-900">{refund.product}</p>
                    <p className="text-sm text-slate-500 mt-0.5">Order: {refund.orderId} · Requested: {refund.requestDate}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-lg font-bold text-slate-900">{formatPrice(refund.amount)}</p>
                    {refund.expectedDate && refund.status !== 'rejected' && (
                      <p className="text-xs text-slate-500 mt-0.5">Est. by {refund.expectedDate}</p>
                    )}
                  </div>
                </div>

                {/* Progress tracker */}
                <div className="p-5">
                  <div className="flex items-start gap-0">
                    {refund.timeline.map((step, i) => {
                      const isLast = i === refund.timeline.length - 1;
                      return (
                        <div key={step.step} className="flex-1 flex flex-col items-start relative">
                          {/* Connector line */}
                          {!isLast && (
                            <div className={`absolute left-3.5 top-3.5 w-full h-0.5 ${step.done ? 'bg-green-500' : 'bg-slate-200'}`} style={{ width: 'calc(100% - 0px)' }} />
                          )}
                          <div className={`w-7 h-7 rounded-full flex items-center justify-center flex-shrink-0 z-10 transition-colors ${
                            refund.status === 'rejected' && isLast
                              ? 'bg-red-100 text-red-500'
                              : step.done
                              ? 'bg-green-100 text-green-600'
                              : 'bg-slate-100 text-slate-400'
                          }`}>
                            {refund.status === 'rejected' && isLast
                              ? <XCircle size={16} />
                              : step.done
                              ? <CheckCircle2 size={16} />
                              : <Clock size={16} />}
                          </div>
                          <p className="text-xs font-medium text-slate-900 mt-2 pr-2">{step.step}</p>
                          {step.done && <p className="text-xs text-slate-500 mt-0.5">{step.date}</p>}
                        </div>
                      );
                    })}
                  </div>

                  {refund.status === 'processed' && (
                    <div className="mt-4 bg-green-50 border border-green-200 rounded-xl p-3 text-sm text-green-700">
                      <CheckCircle2 size={14} className="inline mr-1" />
                      Refund of {formatPrice(refund.amount)} has been processed to your original payment source. Credited in 3-5 business days.
                    </div>
                  )}

                  {refund.status === 'rejected' && (
                    <div className="mt-4 bg-red-50 border border-red-200 rounded-xl p-3 text-sm text-red-700">
                      <XCircle size={14} className="inline mr-1" />
                      Refund rejected: Return window expired (10 days from delivery). Contact support for further assistance.
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}

      {activeTab === 'request' && (
        <div className="max-w-xl">
          {submitted ? (
            <div className="bg-white rounded-2xl border border-slate-100 p-8 text-center">
              <div className="w-16 h-16 bg-green-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <CheckCircle2 size={32} className="text-green-600" />
              </div>
              <h3 className="text-lg font-bold text-slate-900 mb-2">Refund Request Submitted</h3>
              <p className="text-slate-500 text-sm mb-6">Your refund request has been received. We'll review it within 24-48 hours.</p>
              <div className="bg-slate-50 rounded-xl p-4 text-sm text-left space-y-2 mb-6">
                <div className="flex justify-between"><span className="text-slate-500">Refund ID</span><span className="font-mono font-semibold">RFD-0024</span></div>
                <div className="flex justify-between"><span className="text-slate-500">Expected</span><span className="text-slate-700">3-7 business days</span></div>
              </div>
              <button onClick={() => { setSubmitted(false); setActiveTab('status'); }} className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-xl font-medium transition-colors">
                Track Refund Status
              </button>
            </div>
          ) : (
            <div className="bg-white rounded-2xl border border-slate-100 p-6 space-y-5">
              <h2 className="font-semibold text-slate-900">Submit Refund Request</h2>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1.5">Select Order</label>
                <select
                  value={selectedOrder}
                  onChange={e => setSelectedOrder(e.target.value)}
                  className="w-full px-4 py-3 border border-slate-200 rounded-xl text-sm text-slate-900 bg-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="">-- Select an order --</option>
                  {completedOrders.map(tx => (
                    <option key={tx.id} value={tx.id}>{tx.orderId} · {tx.product} · {formatPrice(tx.amount)}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1.5">Reason for Refund</label>
                <select
                  className="w-full px-4 py-3 border border-slate-200 rounded-xl text-sm text-slate-900 bg-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option>Product not as described</option>
                  <option>Defective / damaged product</option>
                  <option>Wrong item delivered</option>
                  <option>Payment failed but amount debited</option>
                  <option>Changed my mind</option>
                  <option>Other</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1.5">Describe the Issue</label>
                <textarea
                  value={reason}
                  onChange={e => setReason(e.target.value)}
                  rows={4}
                  placeholder="Please describe the issue in detail..."
                  className="w-full px-4 py-3 border border-slate-200 rounded-xl text-sm text-slate-900 bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none placeholder-slate-400"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1.5">Attach Photos (optional)</label>
                <div className="border-2 border-dashed border-slate-200 rounded-xl p-6 text-center hover:border-blue-400 transition-colors cursor-pointer">
                  <Upload size={24} className="text-slate-400 mx-auto mb-2" />
                  <p className="text-sm text-slate-500">Click to upload or drag & drop</p>
                  <p className="text-xs text-slate-400 mt-1">PNG, JPG up to 5MB each</p>
                </div>
              </div>

              <div className="bg-blue-50 border border-blue-100 rounded-xl p-4 text-sm text-blue-700">
                <p className="font-medium mb-1">Refund Policy</p>
                <ul className="text-xs space-y-1 text-blue-600">
                  <li>· Returns accepted within 10 days of delivery</li>
                  <li>· Refund processed in 3-7 business days</li>
                  <li>· Product must be in original condition</li>
                </ul>
              </div>

              <button
                onClick={() => { if (selectedOrder) setSubmitted(true); }}
                className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-xl font-medium transition-colors"
              >
                Submit Refund Request
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
