import { Link } from 'react-router';
import { Fingerprint, Shield } from 'lucide-react';
import { useState } from 'react';

export function MobileBiometricPage() {
  const [status, setStatus] = useState<'idle' | 'scanning' | 'success' | 'failed'>('idle');

  const scan = () => {
    setStatus('scanning');
    setTimeout(() => setStatus('success'), 1800);
  };

  return (
    <div className="h-full bg-gradient-to-br from-slate-900 to-blue-950 flex flex-col items-center justify-between p-8">
      {/* Top */}
      <div className="text-center pt-4">
        <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center mx-auto mb-2">
          <Shield size={18} className="text-white" />
        </div>
        <p className="text-slate-400 text-sm">Secure Login</p>
      </div>

      {/* Biometric */}
      <div className="flex flex-col items-center gap-8">
        <div className="text-center">
          <h2 className="text-xl font-bold text-white mb-2">Biometric Verification</h2>
          <p className="text-slate-400 text-sm">Touch the sensor or use Face ID<br />to securely sign in</p>
        </div>

        <button
          onClick={scan}
          className={`relative w-28 h-28 rounded-3xl flex items-center justify-center transition-all ${
            status === 'idle' ? 'bg-blue-600/20 border-2 border-blue-500/50 hover:bg-blue-600/30'
            : status === 'scanning' ? 'bg-blue-600/30 border-2 border-blue-400 animate-pulse'
            : status === 'success' ? 'bg-green-600/20 border-2 border-green-500'
            : 'bg-red-600/20 border-2 border-red-500'
          }`}
        >
          <Fingerprint
            size={52}
            className={`transition-colors ${
              status === 'idle' ? 'text-blue-400'
              : status === 'scanning' ? 'text-blue-300'
              : status === 'success' ? 'text-green-400'
              : 'text-red-400'
            }`}
          />
          {status === 'scanning' && (
            <div className="absolute inset-0 rounded-3xl border-2 border-blue-400 animate-ping opacity-30" />
          )}
        </button>

        <div className="text-center">
          {status === 'idle' && <p className="text-slate-400 text-sm">Tap the sensor to scan</p>}
          {status === 'scanning' && <p className="text-blue-300 text-sm animate-pulse">Scanning...</p>}
          {status === 'success' && (
            <div className="space-y-2">
              <p className="text-green-400 text-sm font-medium">✓ Identity Verified</p>
              <Link to="/mobile/home" className="block bg-green-600 text-white px-6 py-2.5 rounded-xl text-sm font-medium">
                Continue to App
              </Link>
            </div>
          )}
          {status === 'failed' && <p className="text-red-400 text-sm">Verification failed. Try again.</p>}
        </div>

        {/* Alternatives */}
        <div className="space-y-2 w-full max-w-xs">
          <button className="w-full flex items-center justify-center gap-2 text-slate-400 text-sm py-2">
            Use Password Instead
          </button>
          <Link to="/mobile/otp" className="w-full flex items-center justify-center gap-2 text-slate-400 text-sm py-2">
            Use OTP Instead
          </Link>
        </div>
      </div>

      {/* Bottom */}
      <div className="flex items-center gap-2 text-xs text-slate-500">
        <Shield size={11} />
        Biometric data is stored locally on device
      </div>
    </div>
  );
}
