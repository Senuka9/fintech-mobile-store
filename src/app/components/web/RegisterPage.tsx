import { Link } from 'react-router';
import { Shield, Eye, EyeOff, CheckCircle2, Lock } from 'lucide-react';
import { useState } from 'react';

export function RegisterPage() {
  const [showPass, setShowPass] = useState(false);
  const [step, setStep] = useState<1 | 2>(1);

  return (
    <div className="min-h-screen bg-slate-50 flex">
      {/* Left panel */}
      <div className="hidden lg:flex lg:w-2/5 bg-gradient-to-br from-slate-900 to-blue-900 p-10 flex-col justify-between">
        <div>
          <div className="flex items-center gap-2 mb-12">
            <div className="w-9 h-9 bg-blue-600 rounded-xl flex items-center justify-center">
              <Shield size={18} className="text-white" />
            </div>
            <span className="text-white text-xl font-semibold">FinTechStore</span>
          </div>
          <h2 className="text-2xl font-bold text-white mb-3">Start Shopping Securely</h2>
          <p className="text-slate-400">Create your account and get access to secure payments, EMI plans, and order management.</p>
        </div>
        <div className="space-y-3">
          {[
            'Zero-cost EMI up to 24 months',
            'OTP-secured transactions',
            'Instant refund processing',
            'Biometric login on mobile',
            'Real-time fraud protection',
          ].map(item => (
            <div key={item} className="flex items-center gap-2.5 text-sm text-slate-300">
              <CheckCircle2 size={15} className="text-green-400 flex-shrink-0" />
              {item}
            </div>
          ))}
        </div>
      </div>

      {/* Right - form */}
      <div className="flex-1 flex items-center justify-center p-6">
        <div className="w-full max-w-lg">
          <div className="mb-8">
            <h1 className="text-2xl font-bold text-slate-900">Create your account</h1>
            <p className="text-slate-500 mt-1">Join 50,000+ customers shopping securely</p>
          </div>

          {/* Step indicator */}
          <div className="flex items-center gap-3 mb-8">
            {[1, 2].map((s) => (
              <div key={s} className="flex items-center gap-2">
                <div className={`w-7 h-7 rounded-full flex items-center justify-center text-sm font-medium transition-colors ${step >= s ? 'bg-blue-600 text-white' : 'bg-slate-200 text-slate-500'}`}>
                  {step > s ? <CheckCircle2 size={14} /> : s}
                </div>
                <span className={`text-sm ${step >= s ? 'text-slate-900 font-medium' : 'text-slate-400'}`}>
                  {s === 1 ? 'Personal Details' : 'Security Setup'}
                </span>
                {s < 2 && <div className={`w-12 h-0.5 ${step > s ? 'bg-blue-600' : 'bg-slate-200'}`} />}
              </div>
            ))}
          </div>

          {step === 1 && (
            <div className="space-y-5">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1.5">First Name</label>
                  <input type="text" placeholder="Aryan" className="w-full px-4 py-3 border border-slate-200 rounded-xl text-slate-900 bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all placeholder-slate-400" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1.5">Last Name</label>
                  <input type="text" placeholder="Mehta" className="w-full px-4 py-3 border border-slate-200 rounded-xl text-slate-900 bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all placeholder-slate-400" />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1.5">Email Address</label>
                <input type="email" placeholder="you@example.com" className="w-full px-4 py-3 border border-slate-200 rounded-xl text-slate-900 bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all placeholder-slate-400" />
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1.5">Mobile Number</label>
                <div className="flex gap-2">
                  <div className="w-16 px-3 py-3 bg-slate-100 border border-slate-200 rounded-xl text-slate-600 text-sm text-center">+91</div>
                  <input type="tel" placeholder="98765 43210" className="flex-1 px-4 py-3 border border-slate-200 rounded-xl text-slate-900 bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all placeholder-slate-400" />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1.5">Date of Birth</label>
                <input type="date" className="w-full px-4 py-3 border border-slate-200 rounded-xl text-slate-900 bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all" />
              </div>

              <button
                onClick={() => setStep(2)}
                className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-xl font-medium transition-colors"
              >
                Continue to Security Setup
              </button>
            </div>
          )}

          {step === 2 && (
            <div className="space-y-5">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1.5">Password</label>
                <div className="relative">
                  <input
                    type={showPass ? 'text' : 'password'}
                    placeholder="Min. 8 characters"
                    className="w-full px-4 py-3 border border-slate-200 rounded-xl text-slate-900 bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all placeholder-slate-400 pr-11"
                  />
                  <button type="button" onClick={() => setShowPass(!showPass)} className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400">
                    {showPass ? <EyeOff size={18} /> : <Eye size={18} />}
                  </button>
                </div>
                <div className="flex gap-1.5 mt-2">
                  {['weak', 'medium', 'strong', 'very strong'].map((level, i) => (
                    <div key={level} className={`h-1.5 flex-1 rounded-full ${i < 3 ? 'bg-green-500' : 'bg-slate-200'}`} />
                  ))}
                </div>
                <p className="text-xs text-green-600 mt-1">Strong password</p>
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1.5">Confirm Password</label>
                <input type="password" placeholder="Re-enter password" className="w-full px-4 py-3 border border-slate-200 rounded-xl text-slate-900 bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all placeholder-slate-400" />
              </div>

              <div className="bg-blue-50 border border-blue-100 rounded-xl p-4">
                <p className="text-sm font-medium text-blue-800 mb-2">Security Preferences</p>
                <div className="space-y-2">
                  {[
                    'Enable OTP verification for all payments',
                    'Receive fraud alert notifications',
                    'Enable biometric login on mobile app',
                  ].map(item => (
                    <label key={item} className="flex items-center gap-2.5 text-sm text-slate-700 cursor-pointer">
                      <input type="checkbox" defaultChecked className="w-4 h-4 rounded text-blue-600" />
                      {item}
                    </label>
                  ))}
                </div>
              </div>

              <div className="flex items-start gap-2">
                <input type="checkbox" id="terms" className="w-4 h-4 mt-0.5 rounded border-slate-300 text-blue-600" />
                <label htmlFor="terms" className="text-sm text-slate-600">
                  I agree to the <Link to="/" className="text-blue-600">Terms of Service</Link> and{' '}
                  <Link to="/" className="text-blue-600">Privacy Policy</Link>. I understand my financial data is protected under RBI guidelines.
                </label>
              </div>

              <div className="flex gap-3">
                <button onClick={() => setStep(1)} className="flex-1 border border-slate-200 text-slate-600 py-3 rounded-xl font-medium hover:bg-slate-50 transition-colors">
                  Back
                </button>
                <Link to="/login" className="flex-1 bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-xl font-medium text-center transition-colors">
                  Create Account
                </Link>
              </div>
            </div>
          )}

          <p className="text-center text-sm text-slate-500 mt-6">
            Already have an account?{' '}
            <Link to="/login" className="text-blue-600 font-medium">Sign in</Link>
          </p>

          <div className="mt-4 flex items-center justify-center gap-3 text-xs text-slate-400">
            <Lock size={11} />
            <span>Protected by 256-bit SSL · PCI-DSS Compliant</span>
          </div>
        </div>
      </div>
    </div>
  );
}
