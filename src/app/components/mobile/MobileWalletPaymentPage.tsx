import { Link } from 'react-router';
import { ChevronLeft, Shield, Zap, Plus, ArrowDownLeft, ArrowUpRight, Lock, CheckCircle2, CreditCard } from 'lucide-react';
import { useState } from 'react';
import { formatPrice, TRANSACTIONS } from '../../data/mockData';

const QUICK_AMOUNTS = [500, 1000, 2000, 5000];

export function MobileWalletPaymentPage() {
  const [amount, setAmount] = useState('');
  const [tab, setTab] = useState<'pay' | 'add'>('pay');
  const [payMethod, setPayMethod] = useState('upi');
  const [step, setStep] = useState<'form' | 'confirm' | 'done'>('form');

  const walletBalance = 12450;

  const handlePay = () => {
    if (step === 'form' && amount) setStep('confirm');
    else if (step === 'confirm') setStep('done');
  };

  return (
    <div className="bg-slate-50 min-h-full">
      {/* Header */}
      <div className="bg-gradient-to-br from-slate-900 to-blue-900 px-4 pt-2 pb-8">
        <div className="flex items-center gap-3 mb-5">
          <Link to="/mobile/home" className="w-8 h-8 bg-white/10 rounded-xl flex items-center justify-center">
            <ChevronLeft size={16} className="text-white" />
          </Link>
          <h2 className="text-white font-bold">FinTech Wallet</h2>
          <div className="ml-auto flex items-center gap-1 text-xs text-green-400">
            <Shield size={11} /> Secured
          </div>
        </div>

        {/* Balance card */}
        <div className="bg-white/10 border border-white/20 rounded-2xl p-5 text-center backdrop-blur-sm">
          <p className="text-slate-300 text-xs mb-1">Available Balance</p>
          <p className="text-white text-4xl font-bold">{formatPrice(walletBalance)}</p>
          <div className="flex items-center justify-center gap-1.5 mt-2">
            <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
            <span className="text-green-400 text-xs">KYC Verified · Instant Pay</span>
          </div>

          <div className="flex gap-3 mt-4">
            <button
              onClick={() => setTab('pay')}
              className={`flex-1 flex items-center justify-center gap-1.5 py-2.5 rounded-xl text-xs font-semibold transition-all ${tab === 'pay' ? 'bg-blue-600 text-white' : 'bg-white/10 text-white'}`}
            >
              <ArrowUpRight size={14} /> Pay Now
            </button>
            <button
              onClick={() => setTab('add')}
              className={`flex-1 flex items-center justify-center gap-1.5 py-2.5 rounded-xl text-xs font-semibold transition-all ${tab === 'add' ? 'bg-green-600 text-white' : 'bg-white/10 text-white'}`}
            >
              <Plus size={14} /> Add Money
            </button>
          </div>
        </div>
      </div>

      <div className="px-4 -mt-4 space-y-4 pb-8">
        {tab === 'pay' ? (
          <>
            {step === 'done' ? (
              <div className="bg-white rounded-2xl border border-slate-100 p-8 text-center">
                <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <CheckCircle2 size={32} className="text-green-600" />
                </div>
                <h3 className="font-bold text-slate-900 text-lg">Payment Successful!</h3>
                <p className="text-slate-500 text-sm mt-1">₹{amount} paid from wallet</p>
                <div className="bg-green-50 border border-green-200 rounded-xl p-3 mt-4 text-left space-y-1">
                  <div className="flex justify-between text-xs">
                    <span className="text-slate-500">Transaction ID</span>
                    <span className="font-semibold text-slate-700">TXN-{Date.now().toString().slice(-8)}</span>
                  </div>
                  <div className="flex justify-between text-xs">
                    <span className="text-slate-500">New Balance</span>
                    <span className="font-semibold text-green-700">{formatPrice(walletBalance - Number(amount))}</span>
                  </div>
                </div>
                <Link to="/mobile/payment-result" className="block mt-5 bg-blue-600 text-white py-3.5 rounded-2xl font-bold text-sm">
                  View Order Details
                </Link>
              </div>
            ) : step === 'confirm' ? (
              <div className="bg-white rounded-2xl border border-slate-100 p-5 space-y-4">
                <div className="text-center">
                  <div className="w-14 h-14 bg-blue-100 rounded-2xl flex items-center justify-center mx-auto mb-3">
                    <Lock size={24} className="text-blue-600" />
                  </div>
                  <h3 className="font-bold text-slate-900">Confirm Payment</h3>
                  <p className="text-slate-500 text-xs mt-1">Review before authorising</p>
                </div>
                <div className="space-y-2 bg-slate-50 rounded-xl p-4">
                  {[
                    { label: 'Amount', value: `₹${Number(amount).toLocaleString('en-IN')}`, highlight: true },
                    { label: 'From', value: 'FinTech Wallet' },
                    { label: 'Balance After', value: formatPrice(walletBalance - Number(amount)) },
                    { label: 'Secured by', value: 'OTP + Biometric' },
                  ].map(r => (
                    <div key={r.label} className="flex justify-between text-sm">
                      <span className="text-slate-500">{r.label}</span>
                      <span className={`font-semibold ${r.highlight ? 'text-blue-700' : 'text-slate-900'}`}>{r.value}</span>
                    </div>
                  ))}
                </div>
                <button onClick={handlePay} className="w-full bg-blue-600 text-white py-4 rounded-2xl font-bold text-sm flex items-center justify-center gap-2">
                  <Shield size={15} /> Authorise Payment
                </button>
                <button onClick={() => setStep('form')} className="w-full text-slate-500 text-sm py-2">Edit Amount</button>
              </div>
            ) : (
              <>
                {/* Amount input */}
                <div className="bg-white rounded-2xl border border-slate-100 p-5">
                  <h3 className="text-sm font-semibold text-slate-900 mb-3">Enter Amount</h3>
                  <div className="relative">
                    <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 font-bold">₹</span>
                    <input
                      type="number"
                      placeholder="0"
                      value={amount}
                      onChange={e => setAmount(e.target.value)}
                      className="w-full pl-8 pr-4 py-4 border-2 border-slate-200 rounded-xl text-2xl font-bold text-slate-900 focus:outline-none focus:border-blue-500 text-center"
                    />
                  </div>
                  <div className="flex gap-2 mt-3">
                    {QUICK_AMOUNTS.map(q => (
                      <button key={q} onClick={() => setAmount(String(q))} className="flex-1 py-1.5 border border-slate-200 rounded-xl text-xs font-medium text-slate-600 hover:border-blue-300 hover:text-blue-600 transition-colors">
                        +{q >= 1000 ? `${q / 1000}K` : q}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Pay To */}
                <div className="bg-white rounded-2xl border border-slate-100 p-5">
                  <h3 className="text-sm font-semibold text-slate-900 mb-3">Pay To</h3>
                  <div className="space-y-2">
                    {[
                      { id: 'upi', label: 'UPI ID', sub: 'aryan@fintechstore', icon: '📱' },
                      { id: 'mobile', label: 'Mobile Number', sub: '+91 98765 43210', icon: '☎️' },
                      { id: 'qr', label: 'QR Code', sub: 'Scan merchant QR', icon: '📷' },
                    ].map(m => (
                      <label key={m.id} className={`flex items-center gap-3 p-3 rounded-xl border-2 cursor-pointer ${payMethod === m.id ? 'border-blue-500 bg-blue-50' : 'border-slate-100'}`}>
                        <input type="radio" name="payTo" value={m.id} checked={payMethod === m.id} onChange={() => setPayMethod(m.id)} className="w-4 h-4 text-blue-600" />
                        <span className="text-lg">{m.icon}</span>
                        <div>
                          <p className="text-sm font-medium text-slate-900">{m.label}</p>
                          <p className="text-xs text-slate-500">{m.sub}</p>
                        </div>
                      </label>
                    ))}
                  </div>
                </div>

                <button
                  onClick={handlePay}
                  disabled={!amount || Number(amount) <= 0}
                  className={`w-full py-4 rounded-2xl font-bold text-sm transition-colors ${amount && Number(amount) > 0 ? 'bg-blue-600 text-white' : 'bg-slate-100 text-slate-400'}`}
                >
                  <span className="flex items-center justify-center gap-2">
                    <Zap size={15} /> Pay {amount ? `₹${Number(amount).toLocaleString('en-IN')}` : 'Now'}
                  </span>
                </button>
              </>
            )}
          </>
        ) : (
          /* Add Money tab */
          <div className="space-y-4">
            <div className="bg-white rounded-2xl border border-slate-100 p-5">
              <h3 className="text-sm font-semibold text-slate-900 mb-3">Add Money via</h3>
              <div className="grid grid-cols-2 gap-3">
                {[
                  { icon: '🏦', label: 'Net Banking' },
                  { icon: '💳', label: 'Debit Card' },
                  { icon: '📱', label: 'UPI' },
                  { icon: CreditCard, label: 'Credit Card', isIcon: true },
                ].map((m, i) => (
                  <button key={i} className="flex items-center gap-2.5 p-3.5 border-2 border-slate-100 rounded-xl hover:border-blue-300 transition-colors">
                    {typeof m.icon === 'string' ? <span className="text-xl">{m.icon}</span> : <m.icon size={20} className="text-blue-600" />}
                    <span className="text-sm font-medium text-slate-700">{m.label}</span>
                  </button>
                ))}
              </div>
              <div className="flex gap-2 mt-4">
                {[500, 1000, 2000, 5000].map(a => (
                  <button key={a} onClick={() => setAmount(String(a))} className={`flex-1 py-2 rounded-xl text-xs font-semibold transition-all ${amount === String(a) ? 'bg-blue-600 text-white' : 'bg-slate-50 border border-slate-200 text-slate-700'}`}>
                    ₹{a >= 1000 ? `${a / 1000}K` : a}
                  </button>
                ))}
              </div>
              <button className="w-full mt-4 bg-green-600 text-white py-4 rounded-2xl font-bold text-sm">
                Add {amount ? `₹${Number(amount).toLocaleString('en-IN')}` : 'Money'}
              </button>
            </div>

            {/* Offers */}
            <div className="bg-blue-50 border border-blue-200 rounded-2xl p-4">
              <p className="text-xs font-semibold text-blue-900 mb-1">💡 Add ₹5,000+ & get 1% cashback</p>
              <p className="text-xs text-blue-600">Up to ₹50 cashback per transaction. T&C apply.</p>
            </div>
          </div>
        )}

        {/* Recent transactions */}
        <div className="bg-white rounded-2xl border border-slate-100 p-4">
          <h3 className="text-sm font-semibold text-slate-900 mb-3">Recent Transactions</h3>
          <div className="space-y-3">
            {TRANSACTIONS.slice(0, 4).map(tx => (
              <div key={tx.id} className="flex items-center gap-3">
                <div className={`w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0 ${tx.status === 'completed' ? 'bg-green-100' : tx.status === 'refunded' ? 'bg-amber-100' : 'bg-red-100'}`}>
                  {tx.status === 'completed'
                    ? <ArrowUpRight size={16} className="text-green-600" />
                    : tx.status === 'refunded'
                      ? <ArrowDownLeft size={16} className="text-amber-600" />
                      : <ArrowUpRight size={16} className="text-red-500" />}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-xs font-semibold text-slate-800 line-clamp-1">{tx.product}</p>
                  <p className="text-xs text-slate-400">{tx.date}</p>
                </div>
                <div className="text-right">
                  <p className={`text-sm font-bold ${tx.status === 'refunded' ? 'text-green-600' : 'text-slate-900'}`}>
                    {tx.status === 'refunded' ? '+' : '-'}{formatPrice(tx.amount)}
                  </p>
                  <p className="text-xs text-slate-400 capitalize">{tx.status}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="flex items-center justify-center gap-1.5 text-xs text-slate-400">
          <Shield size={11} className="text-green-500" />
          All transactions secured · PCI-DSS Compliant
        </div>
      </div>
    </div>
  );
}
