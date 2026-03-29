import { Link } from 'react-router';
import { Shield, RefreshCw, ChevronLeft } from 'lucide-react';
import { useState, useRef, useEffect } from 'react';

export function MobileOTPPage() {
  const [otp, setOtp] = useState(['', '', '', '', '', '']);
  const [timer, setTimer] = useState(59);
  const [verified, setVerified] = useState(false);
  const inputRefs = useRef<(HTMLInputElement | null)[]>([]);

  useEffect(() => {
    if (timer > 0 && !verified) {
      const t = setInterval(() => setTimer(v => v - 1), 1000);
      return () => clearInterval(t);
    }
  }, [timer, verified]);

  const handleChange = (i: number, v: string) => {
    const cleaned = v.replace(/\D/g, '').slice(-1);
    const newOtp = [...otp];
    newOtp[i] = cleaned;
    setOtp(newOtp);
    if (cleaned && i < 5) inputRefs.current[i + 1]?.focus();
  };

  return (
    <div className="min-h-full bg-white flex flex-col">
      {/* Header */}
      <div className="bg-slate-900 px-4 py-4 flex items-center gap-3">
        <Link to="/mobile/checkout" className="w-8 h-8 bg-white/10 rounded-xl flex items-center justify-center">
          <ChevronLeft size={16} className="text-white" />
        </Link>
        <p className="text-white font-semibold text-sm">OTP Verification</p>
      </div>

      <div className="flex-1 flex flex-col items-center justify-center p-6 text-center">
        {/* Icon */}
        <div className={`w-16 h-16 rounded-2xl flex items-center justify-center mb-5 ${verified ? 'bg-green-100' : 'bg-blue-100'}`}>
          {verified ? <span className="text-3xl">✅</span> : <Shield size={30} className="text-blue-600" />}
        </div>

        <h2 className="text-lg font-bold text-slate-900 mb-1">
          {verified ? 'Payment Verified!' : 'Enter OTP'}
        </h2>
        <p className="text-sm text-slate-500 mb-6">
          {verified
            ? 'Your payment is confirmed and secure.'
            : 'Code sent to +91 987** **210'}
        </p>

        {!verified ? (
          <>
            {/* OTP inputs */}
            <div className="flex gap-3 mb-6">
              {otp.map((d, i) => (
                <input
                  key={i}
                  ref={el => { inputRefs.current[i] = el; }}
                  type="text"
                  inputMode="numeric"
                  maxLength={1}
                  value={d}
                  onChange={e => handleChange(i, e.target.value)}
                  onKeyDown={e => { if (e.key === 'Backspace' && !d && i > 0) inputRefs.current[i - 1]?.focus(); }}
                  className={`w-11 h-13 text-center text-xl font-bold border-2 rounded-2xl focus:outline-none transition-all ${d ? 'border-blue-500 bg-blue-50 text-blue-700' : 'border-slate-200'} focus:border-blue-500`}
                  style={{ height: 52 }}
                />
              ))}
            </div>

            {/* Timer */}
            <div className="mb-6">
              {timer > 0 ? (
                <p className="text-sm text-slate-500">Resend in <span className="font-semibold text-blue-600">00:{timer.toString().padStart(2, '0')}</span></p>
              ) : (
                <button onClick={() => setTimer(59)} className="text-sm text-blue-600 flex items-center gap-1 mx-auto">
                  <RefreshCw size={13} /> Resend OTP
                </button>
              )}
            </div>

            <button
              onClick={() => { if (otp.every(d => d)) setVerified(true); }}
              className={`w-full py-4 rounded-2xl font-bold text-sm transition-colors ${otp.every(d => d) ? 'bg-blue-600 text-white' : 'bg-slate-100 text-slate-400'}`}
            >
              Verify Payment
            </button>

            <p className="text-xs text-slate-400 mt-3">Hint: any 6 digits to verify</p>
          </>
        ) : (
          <div className="w-full space-y-3">
            <div className="bg-green-50 border border-green-200 rounded-2xl p-4 text-sm text-green-700">
              <p className="font-semibold">₹98,998 payment confirmed</p>
              <p className="text-xs mt-1 text-green-600">TXN-2026-0893 · {new Date().toLocaleTimeString()}</p>
            </div>
            <Link to="/mobile/payment-result" className="block w-full bg-green-600 text-white py-4 rounded-2xl font-bold text-sm text-center">
              View Order Confirmation
            </Link>
          </div>
        )}

        <div className="mt-6 flex items-center gap-2 text-xs text-slate-400">
          <Shield size={11} className="text-green-500" />
          End-to-end encrypted · Never share OTP
        </div>
      </div>
    </div>
  );
}
