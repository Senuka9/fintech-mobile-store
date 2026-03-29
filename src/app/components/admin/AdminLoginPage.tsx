import { Link } from 'react-router';
import { Shield, Lock, Eye, EyeOff } from 'lucide-react';
import { useState } from 'react';

export function AdminLoginPage() {
  const [showPass, setShowPass] = useState(false);

  return (
    <div className="min-h-screen bg-slate-900 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        {/* Logo */}
        <div className="text-center mb-8">
          <div className="w-14 h-14 bg-blue-600 rounded-2xl flex items-center justify-center mx-auto mb-4">
            <Shield size={28} className="text-white" />
          </div>
          <h1 className="text-2xl font-bold text-white">Admin Portal</h1>
          <p className="text-slate-400 text-sm mt-1">FinTechStore Merchant Administration</p>
        </div>

        <div className="bg-slate-800 rounded-2xl border border-slate-700 p-7">
          <div className="bg-red-900/30 border border-red-500/30 rounded-xl p-3 mb-5 text-center">
            <p className="text-red-400 text-xs font-medium">🔐 Restricted Access · Authorised Personnel Only</p>
          </div>

          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-slate-300 mb-1.5">Admin Email</label>
              <input
                type="email"
                defaultValue="admin@fintechstore.com"
                className="w-full px-4 py-3 bg-slate-700 border border-slate-600 rounded-xl text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all text-sm"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-300 mb-1.5">Password</label>
              <div className="relative">
                <input
                  type={showPass ? 'text' : 'password'}
                  defaultValue="admin123"
                  className="w-full px-4 py-3 bg-slate-700 border border-slate-600 rounded-xl text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all pr-11 text-sm"
                />
                <button
                  type="button"
                  onClick={() => setShowPass(!showPass)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-300"
                >
                  {showPass ? <EyeOff size={17} /> : <Eye size={17} />}
                </button>
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-300 mb-1.5">Admin OTP</label>
              <div className="flex gap-2">
                {[...Array(6)].map((_, i) => (
                  <input
                    key={i}
                    type="text"
                    maxLength={1}
                    defaultValue={['1','2','3','4','5','6'][i]}
                    className="w-10 h-10 text-center bg-slate-700 border border-slate-600 rounded-lg text-white text-sm font-bold focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                ))}
              </div>
              <p className="text-xs text-slate-500 mt-1.5">6-digit OTP sent to admin mobile</p>
            </div>

            <Link
              to="/admin/dashboard"
              className="block w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-xl font-medium text-center transition-colors mt-2"
            >
              Access Admin Panel
            </Link>
          </div>

          <div className="mt-6 flex items-center justify-center gap-3 text-xs text-slate-500">
            <Lock size={11} />
            <span>Admin access is logged and monitored</span>
          </div>
        </div>

        <p className="text-center text-xs text-slate-500 mt-6">
          <Link to="/login" className="hover:text-slate-400 underline">Customer Login</Link>
          {' · '}
          <Link to="/" className="hover:text-slate-400 underline">Back to Store</Link>
        </p>
      </div>
    </div>
  );
}
