import { Link } from 'react-router';
import { Shield, CreditCard, Wallet, Building2, ChevronRight, Lock, Zap } from 'lucide-react';
import { useState } from 'react';
import { SAMPLE_CART, formatPrice } from '../../data/mockData';

const PAYMENT_METHODS = [
  { id: 'upi', label: 'UPI', icon: '📱', sub: 'Google Pay, PhonePe, BHIM' },
  { id: 'card', label: 'Credit / Debit Card', icon: '💳', sub: 'Visa, Mastercard, RuPay' },
  { id: 'netbanking', label: 'Net Banking', icon: '🏦', sub: 'All major banks supported' },
  { id: 'wallet', label: 'FinTech Wallet', icon: '👜', sub: 'Balance: ₹12,450' },
  { id: 'emi', label: 'No-Cost EMI', icon: '📊', sub: '3-24 months, zero interest' },
];

export function CheckoutPage() {
  const [paymentMethod, setPaymentMethod] = useState('upi');
  const [savedAddress, setSavedAddress] = useState(true);
  const total = SAMPLE_CART.reduce((s, i) => s + i.product.price, 0);

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Checkout header */}
      <div className="bg-white border-b border-slate-200 py-4 px-6">
        <div className="max-w-6xl mx-auto flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2">
            <div className="w-7 h-7 bg-blue-600 rounded-lg flex items-center justify-center">
              <Shield size={14} className="text-white" />
            </div>
            <span className="font-semibold text-slate-900">FinTechStore</span>
          </Link>

          {/* Step indicator */}
          <div className="flex items-center gap-2">
            {['Cart', 'Checkout', 'OTP Verify', 'Confirm'].map((step, i) => (
              <div key={step} className="flex items-center gap-2">
                <div className={`flex items-center gap-1.5 ${i === 1 ? 'text-blue-600' : i < 1 ? 'text-green-600' : 'text-slate-400'}`}>
                  <div className={`w-5 h-5 rounded-full flex items-center justify-center text-xs font-medium ${i === 1 ? 'bg-blue-600 text-white' : i < 1 ? 'bg-green-600 text-white' : 'bg-slate-200 text-slate-500'}`}>
                    {i < 1 ? '✓' : i + 1}
                  </div>
                  <span className="text-xs font-medium hidden sm:block">{step}</span>
                </div>
                {i < 3 && <ChevronRight size={12} className="text-slate-300" />}
              </div>
            ))}
          </div>

          <div className="flex items-center gap-1.5 text-xs text-slate-500">
            <Lock size={12} className="text-green-500" />
            Secure Checkout
          </div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8 grid lg:grid-cols-3 gap-8">
        {/* Left */}
        <div className="lg:col-span-2 space-y-6">
          {/* Delivery address */}
          <div className="bg-white rounded-2xl border border-slate-100 p-6">
            <div className="flex items-center justify-between mb-5">
              <h2 className="font-semibold text-slate-900">Delivery Address</h2>
              <button onClick={() => setSavedAddress(!savedAddress)} className="text-sm text-blue-600 hover:text-blue-700">
                {savedAddress ? 'Change' : 'Use Saved'}
              </button>
            </div>

            {savedAddress ? (
              <div className="flex gap-3 p-4 bg-blue-50 border-2 border-blue-200 rounded-xl">
                <div className="w-8 h-8 bg-blue-600 text-white rounded-full flex items-center justify-center text-sm font-semibold flex-shrink-0">A</div>
                <div>
                  <div className="flex items-center gap-2 mb-0.5">
                    <p className="font-medium text-slate-900 text-sm">Aryan Mehta</p>
                    <span className="text-xs bg-blue-600 text-white px-1.5 py-0.5 rounded">Default</span>
                  </div>
                  <p className="text-sm text-slate-600">📍 14B, Pratap Nagar, Mumbai Central, Mumbai, Maharashtra 400008</p>
                  <p className="text-sm text-slate-500 mt-0.5">📞 +91 98765 43210</p>
                </div>
              </div>
            ) : (
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-medium text-slate-600 mb-1.5">Full Name</label>
                  <input type="text" placeholder="Full name" className="w-full px-3 py-2.5 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500" />
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-600 mb-1.5">Phone</label>
                  <input type="tel" placeholder="+91 XXXXX XXXXX" className="w-full px-3 py-2.5 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500" />
                </div>
                <div className="col-span-2">
                  <label className="block text-xs font-medium text-slate-600 mb-1.5">Address Line 1</label>
                  <input type="text" placeholder="Flat/House no., Building, Street" className="w-full px-3 py-2.5 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500" />
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-600 mb-1.5">City</label>
                  <input type="text" placeholder="City" className="w-full px-3 py-2.5 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500" />
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-600 mb-1.5">Pincode</label>
                  <input type="text" placeholder="6-digit PIN" className="w-full px-3 py-2.5 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500" />
                </div>
              </div>
            )}
          </div>

          {/* Payment method */}
          <div className="bg-white rounded-2xl border border-slate-100 p-6">
            <h2 className="font-semibold text-slate-900 mb-5">Payment Method</h2>
            <div className="space-y-3">
              {PAYMENT_METHODS.map(method => (
                <label key={method.id} className={`flex items-center gap-4 p-4 rounded-xl border-2 cursor-pointer transition-all ${paymentMethod === method.id ? 'border-blue-500 bg-blue-50' : 'border-slate-100 hover:border-slate-200'}`}>
                  <input
                    type="radio"
                    name="payment"
                    value={method.id}
                    checked={paymentMethod === method.id}
                    onChange={() => setPaymentMethod(method.id)}
                    className="w-4 h-4 text-blue-600"
                  />
                  <span className="text-xl">{method.icon}</span>
                  <div>
                    <p className="font-medium text-slate-900 text-sm">{method.label}</p>
                    <p className="text-xs text-slate-500">{method.sub}</p>
                  </div>
                  {method.id === 'wallet' && (
                    <span className="ml-auto text-sm font-semibold text-green-600">₹12,450</span>
                  )}
                </label>
              ))}
            </div>

            {/* Card fields */}
            {paymentMethod === 'card' && (
              <div className="mt-5 p-4 bg-slate-50 rounded-xl space-y-4">
                <div>
                  <label className="block text-xs font-medium text-slate-600 mb-1.5">Card Number</label>
                  <input type="text" placeholder="1234 5678 9012 3456" className="w-full px-3 py-2.5 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white" />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-medium text-slate-600 mb-1.5">Expiry</label>
                    <input type="text" placeholder="MM / YY" className="w-full px-3 py-2.5 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white" />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-slate-600 mb-1.5">CVV</label>
                    <input type="password" placeholder="• • •" className="w-full px-3 py-2.5 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white" />
                  </div>
                </div>
              </div>
            )}

            {paymentMethod === 'upi' && (
              <div className="mt-4 p-4 bg-slate-50 rounded-xl">
                <label className="block text-xs font-medium text-slate-600 mb-1.5">UPI ID</label>
                <input type="text" placeholder="yourname@upi" className="w-full px-3 py-2.5 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white" />
              </div>
            )}

            {paymentMethod === 'emi' && (
              <div className="mt-4 p-4 bg-blue-50 border border-blue-100 rounded-xl">
                <p className="text-sm font-medium text-blue-800 mb-2 flex items-center gap-1"><Zap size={13} /> No-Cost EMI Plans</p>
                <div className="grid grid-cols-3 gap-2">
                  {[3, 6, 9, 12, 18, 24].map(m => (
                    <label key={m} className="flex flex-col items-center p-2 bg-white rounded-lg border border-blue-200 cursor-pointer hover:border-blue-500 transition-colors">
                      <input type="radio" name="emi_tenure" className="mb-1" />
                      <span className="text-sm font-semibold text-slate-900">{m} mo</span>
                      <span className="text-xs text-blue-600">{formatPrice(Math.round(total / m))}/mo</span>
                    </label>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Right - Summary */}
        <div className="space-y-4">
          <div className="bg-white rounded-2xl border border-slate-100 p-5">
            <h3 className="font-semibold text-slate-900 mb-4">Order Summary</h3>
            <div className="space-y-3">
              {SAMPLE_CART.map(item => (
                <div key={item.product.id} className="flex gap-3 pb-3 border-b border-slate-50 last:border-b-0">
                  <img src={item.product.image} alt={item.product.name} className="w-12 h-12 rounded-lg object-cover bg-slate-50 flex-shrink-0" />
                  <div className="flex-1 min-w-0">
                    <p className="text-xs text-slate-600 font-medium truncate">{item.product.name}</p>
                    <p className="text-sm font-semibold text-slate-900">{formatPrice(item.product.price)}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-4 space-y-2 text-sm">
              <div className="flex justify-between text-slate-600">
                <span>Subtotal</span>
                <span>{formatPrice(total)}</span>
              </div>
              <div className="flex justify-between text-green-600">
                <span>Shipping</span>
                <span>FREE</span>
              </div>
              <div className="border-t border-slate-100 pt-2 flex justify-between">
                <span className="font-semibold text-slate-900">Total</span>
                <span className="font-bold text-slate-900 text-lg">{formatPrice(total)}</span>
              </div>
            </div>

            <Link
              to="/checkout/otp"
              className="mt-5 block w-full bg-blue-600 hover:bg-blue-700 text-white py-3.5 rounded-xl font-medium text-center transition-colors shadow-sm"
            >
              <span className="flex items-center justify-center gap-2">
                <Lock size={14} /> Confirm & Verify OTP
              </span>
            </Link>

            <div className="mt-3 flex items-center justify-center gap-1.5 text-xs text-slate-400">
              <Shield size={11} className="text-green-500" />
              256-bit SSL Encrypted · PCI-DSS Compliant
            </div>
          </div>

          <div className="bg-amber-50 border border-amber-200 rounded-xl p-4 text-sm">
            <p className="font-medium text-amber-800 flex items-center gap-2 mb-1">
              🔐 OTP Verification Required
            </p>
            <p className="text-amber-700 text-xs">An OTP will be sent to your registered mobile +91 987** **210 to confirm this payment.</p>
          </div>
        </div>
      </div>
    </div>
  );
}
