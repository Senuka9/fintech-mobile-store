import { Link } from 'react-router';
import { Shield } from 'lucide-react';

export function MobileSplashPage() {
  return (
    <div className="h-full bg-gradient-to-br from-slate-900 via-blue-950 to-slate-900 flex flex-col items-center justify-center p-8">
      {/* Logo */}
      <div className="flex flex-col items-center mb-8">
        <div className="w-20 h-20 bg-blue-600 rounded-3xl flex items-center justify-center shadow-2xl shadow-blue-600/40 mb-4">
          <Shield size={40} className="text-white" />
        </div>
        <h1 className="text-3xl font-bold text-white">FinTech<span className="text-blue-400">Store</span></h1>
        <p className="text-slate-400 text-sm mt-1">Secure Mobile Commerce</p>
      </div>

      {/* Loading ring */}
      <div className="relative mb-12">
        <div className="w-12 h-12 rounded-full border-4 border-slate-700 border-t-blue-500 animate-spin" />
      </div>

      <div className="absolute bottom-12 left-0 right-0 flex flex-col items-center gap-4">
        <Link to="/mobile/onboarding" className="w-full max-w-[280px] bg-blue-600 hover:bg-blue-700 text-white py-3.5 rounded-2xl font-semibold text-center text-sm transition-colors">
          Get Started
        </Link>
        <Link to="/mobile/login" className="text-slate-400 text-sm">Already have an account? Sign In</Link>
        <div className="flex items-center gap-2 text-xs text-slate-600">
          <Shield size={11} />
          PCI-DSS · SSL · Biometric secured
        </div>
      </div>
    </div>
  );
}
