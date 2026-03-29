import { Link } from 'react-router';
import { Shield, Eye, EyeOff, Fingerprint, Lock } from 'lucide-react';
import { useState } from 'react';

export function LoginPage() {
  const [showPass, setShowPass] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  return (
    <div className="min-h-screen bg-slate-50 flex">
      {/* Left panel */}
      <div className="hidden lg:flex lg:w-1/2 bg-gradient-to-br from-slate-900 via-slate-800 to-blue-900 p-12 flex-col justify-between">
        <div>
          <div className="flex items-center gap-2 mb-16">
            <div className="w-9 h-9 bg-blue-600 rounded-xl flex items-center justify-center">
              <Shield size={18} className="text-white" />
            </div>
            <span className="text-white text-xl font-semibold">FinTechStore</span>
          </div>
          <h2 className="text-3xl font-bold text-white mb-4">Secure Shopping.<br />Simple Payments.</h2>
          <p className="text-slate-400 text-lg leading-relaxed">
            Log in to access your orders, wallet, EMI plans, and transaction history — all protected with fintech-grade security.
          </p>
        </div>

        <div className="space-y-4">
          {[
            { icon: '🔒', title: 'OTP-Secured Checkout', desc: 'Every purchase verified with one-time password' },
            { icon: '💳', title: 'Wallet & EMI Ready', desc: 'Manage funds and flexible payment plans' },
            { icon: '🛡️', title: 'Fraud Detection Active', desc: 'Real-time anomaly monitoring on every transaction' },
          ].map((item) => (
            <div key={item.title} className="flex gap-3 p-4 bg-white/5 border border-white/10 rounded-xl">
              <span className="text-xl">{item.icon}</span>
              <div>
                <p className="text-white font-medium text-sm">{item.title}</p>
                <p className="text-slate-400 text-xs mt-0.5">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Right panel - form */}
      <div className="flex-1 flex items-center justify-center p-6">
        <div className="w-full max-w-md">
          {/* Mobile logo */}
          <div className="flex items-center gap-2 mb-8 lg:hidden">
            <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
              <Shield size={16} className="text-white" />
            </div>
            <span className="text-slate-900 text-lg font-semibold">FinTechStore</span>
          </div>

          <div className="mb-8">
            <h1 className="text-2xl font-bold text-slate-900">Welcome back</h1>
            <p className="text-slate-500 mt-1">Sign in to your account securely</p>
          </div>

          <div className="space-y-5">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1.5">Email Address</label>
              <input
                type="email"
                value={email}
                onChange={e => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="w-full px-4 py-3 border border-slate-200 rounded-xl text-slate-900 bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all placeholder-slate-400"
              />
            </div>

            <div>
              <div className="flex items-center justify-between mb-1.5">
                <label className="text-sm font-medium text-slate-700">Password</label>
                <Link to="/login" className="text-sm text-blue-600 hover:text-blue-700">Forgot password?</Link>
              </div>
              <div className="relative">
                <input
                  type={showPass ? 'text' : 'password'}
                  value={password}
                  onChange={e => setPassword(e.target.value)}
                  placeholder="Enter your password"
                  className="w-full px-4 py-3 border border-slate-200 rounded-xl text-slate-900 bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all placeholder-slate-400 pr-11"
                />
                <button
                  type="button"
                  onClick={() => setShowPass(!showPass)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 transition-colors"
                >
                  {showPass ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <input type="checkbox" id="remember" className="w-4 h-4 rounded border-slate-300 text-blue-600" />
              <label htmlFor="remember" className="text-sm text-slate-600">Keep me signed in for 30 days</label>
            </div>

            <Link
              to="/products"
              className="block w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-xl font-medium text-center transition-colors shadow-sm shadow-blue-600/20"
            >
              Sign In Securely
            </Link>

            <div className="relative">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-slate-200" />
              </div>
              <div className="relative flex justify-center text-sm">
                <span className="px-3 bg-slate-50 text-slate-500">or continue with</span>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <button className="flex items-center justify-center gap-2 px-4 py-3 border border-slate-200 rounded-xl text-slate-700 hover:bg-slate-50 transition-colors text-sm font-medium">
                <span className="text-lg">📱</span> OTP Login
              </button>
              <button className="flex items-center justify-center gap-2 px-4 py-3 border border-slate-200 rounded-xl text-slate-700 hover:bg-slate-50 transition-colors text-sm font-medium">
                <Fingerprint size={18} className="text-blue-600" /> Biometric
              </button>
            </div>
          </div>

          <p className="text-center text-sm text-slate-500 mt-8">
            Don't have an account?{' '}
            <Link to="/register" className="text-blue-600 hover:text-blue-700 font-medium">Create one free</Link>
          </p>

          <div className="mt-6 flex items-center justify-center gap-3 text-xs text-slate-400">
            <Lock size={11} />
            <span>Protected by 256-bit SSL · PCI-DSS Compliant</span>
          </div>

          <p className="text-center text-xs text-slate-400 mt-4">
            <Link to="/admin/login" className="hover:text-slate-600 underline">Admin Login</Link>
            {' · '}
            <Link to="/mobile/login" className="hover:text-slate-600 underline">Mobile App Demo</Link>
          </p>
        </div>
      </div>
    </div>
  );
}
