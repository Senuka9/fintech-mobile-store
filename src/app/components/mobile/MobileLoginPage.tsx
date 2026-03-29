import { Link } from 'react-router';
import { Shield, Eye, EyeOff, Fingerprint } from 'lucide-react';
import { useState } from 'react';

export function MobileLoginPage() {
  const [showPass, setShowPass] = useState(false);

  return (
    <div className="h-full flex flex-col">
      {/* Header */}
      <div className="bg-gradient-to-br from-slate-900 to-blue-900 px-6 pt-4 pb-10 text-center">
        <div className="w-14 h-14 bg-blue-600 rounded-2xl flex items-center justify-center mx-auto mb-3">
          <Shield size={26} className="text-white" />
        </div>
        <h1 className="text-xl font-bold text-white">FinTechStore</h1>
        <p className="text-slate-400 text-xs mt-1">Secure · Fast · Trusted</p>
      </div>

      {/* Form */}
      <div className="flex-1 bg-white -mt-4 rounded-t-3xl px-6 pt-8 pb-6 overflow-y-auto">
        <h2 className="text-lg font-bold text-slate-900 mb-1">Welcome back</h2>
        <p className="text-slate-500 text-sm mb-6">Sign in to continue shopping</p>

        <div className="space-y-4">
          <div>
            <label className="block text-xs font-medium text-slate-600 mb-1.5">Email or Phone</label>
            <input
              type="text"
              defaultValue="aryan.mehta@email.com"
              className="w-full px-4 py-3 border border-slate-200 rounded-xl text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div>
            <div className="flex justify-between mb-1.5">
              <label className="text-xs font-medium text-slate-600">Password</label>
              <button className="text-xs text-blue-600">Forgot?</button>
            </div>
            <div className="relative">
              <input
                type={showPass ? 'text' : 'password'}
                defaultValue="password123"
                className="w-full px-4 py-3 border border-slate-200 rounded-xl text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500 pr-11"
              />
              <button onClick={() => setShowPass(!showPass)} className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400">
                {showPass ? <EyeOff size={16} /> : <Eye size={16} />}
              </button>
            </div>
          </div>

          <Link
            to="/mobile/biometric"
            className="block w-full bg-blue-600 hover:bg-blue-700 text-white py-3.5 rounded-2xl font-semibold text-center transition-colors"
          >
            Sign In Securely
          </Link>

          <div className="relative">
            <div className="absolute inset-0 flex items-center"><div className="w-full border-t border-slate-100" /></div>
            <div className="relative flex justify-center"><span className="px-3 bg-white text-xs text-slate-400">or</span></div>
          </div>

          {/* Biometric */}
          <Link
            to="/mobile/biometric"
            className="flex items-center justify-center gap-2 w-full border-2 border-blue-200 text-blue-600 py-3 rounded-2xl font-medium text-sm hover:bg-blue-50 transition-colors"
          >
            <Fingerprint size={18} />
            Use Biometric Login
          </Link>

          <button className="flex items-center justify-center gap-2 w-full border border-slate-200 text-slate-600 py-3 rounded-2xl text-sm hover:bg-slate-50 transition-colors">
            <span className="text-base">📱</span>
            Login with OTP
          </button>
        </div>

        <p className="text-center text-xs text-slate-500 mt-6">
          New here?{' '}
          <Link to="/mobile/onboarding" className="text-blue-600 font-medium">Create Account</Link>
        </p>

        <div className="flex items-center justify-center gap-2 mt-4 text-xs text-slate-400">
          <Shield size={10} />
          Protected by 256-bit SSL
        </div>
      </div>
    </div>
  );
}
