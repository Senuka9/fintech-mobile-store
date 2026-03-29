import { Link } from 'react-router';
import { Shield, RefreshCw, ChevronLeft, Lock } from 'lucide-react';
import { useState, useRef, useEffect } from 'react';

export function OTPVerificationPage() {
  const [otp, setOtp] = useState(['', '', '', '', '', '']);
  const [timer, setTimer] = useState(59);
  const [verified, setVerified] = useState(false);
  const [error, setError] = useState('');
  const inputRefs = useRef<(HTMLInputElement | null)[]>([]);

  useEffect(() => {
    if (timer > 0 && !verified) {
      const interval = setInterval(() => setTimer(t => t - 1), 1000);
      return () => clearInterval(interval);
    }
  }, [timer, verified]);

  const handleOtpChange = (index: number, value: string) => {
    const cleaned = value.replace(/\D/g, '').slice(-1);
    const newOtp = [...otp];
    newOtp[index] = cleaned;
    setOtp(newOtp);
    setError('');
    if (cleaned && index < 5) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  const handleKeyDown = (index: number, e: React.KeyboardEvent) => {
    if (e.key === 'Backspace' && !otp[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
  };

  const handleVerify = () => {
    const code = otp.join('');
    if (code === '123456' || code.length === 6) {
      setVerified(true);
    } else if (code.length < 6) {
      setError('Please enter all 6 digits');
    } else {
      setError('Invalid OTP. Please try again.');
    }
  };

  const resend = () => {
    setTimer(59);
    setOtp(['', '', '', '', '', '']);
    setError('');
    inputRefs.current[0]?.focus();
  };

  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        {/* Back */}
        <Link to="/checkout" className="inline-flex items-center gap-1.5 text-sm text-slate-500 hover:text-slate-700 mb-8">
          <ChevronLeft size={16} /> Back to Checkout
        </Link>

        <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-8">
          {/* Icon */}
          <div className="text-center mb-6">
            <div className={`w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-4 transition-colors ${verified ? 'bg-green-100' : 'bg-blue-100'}`}>
              {verified ? (
                <span className="text-3xl">✅</span>
              ) : (
                <Shield size={30} className="text-blue-600" />
              )}
            </div>
            <h1 className="text-xl font-bold text-slate-900">
              {verified ? 'Payment Verified!' : 'OTP Verification'}
            </h1>
            <p className="text-slate-500 text-sm mt-2">
              {verified
                ? 'Your payment has been securely confirmed.'
                : 'Enter the 6-digit code sent to +91 987** **210'}
            </p>
          </div>

          {!verified ? (
            <>
              {/* OTP boxes */}
              <div className="flex gap-3 justify-center mb-6">
                {otp.map((digit, i) => (
                  <input
                    key={i}
                    ref={el => { inputRefs.current[i] = el; }}
                    type="text"
                    inputMode="numeric"
                    maxLength={1}
                    value={digit}
                    onChange={e => handleOtpChange(i, e.target.value)}
                    onKeyDown={e => handleKeyDown(i, e)}
                    className={`w-12 h-14 text-center text-xl font-bold border-2 rounded-xl focus:outline-none transition-all
                      ${digit ? 'border-blue-500 bg-blue-50 text-blue-700' : 'border-slate-200 text-slate-900'}
                      ${error ? 'border-red-400 bg-red-50' : ''}
                      focus:border-blue-500 focus:ring-2 focus:ring-blue-100`}
                  />
                ))}
              </div>

              {error && (
                <p className="text-center text-sm text-red-600 mb-4">{error}</p>
              )}

              {/* Timer */}
              <div className="text-center mb-6">
                {timer > 0 ? (
                  <p className="text-sm text-slate-500">
                    Resend OTP in <span className="font-semibold text-blue-600">00:{timer.toString().padStart(2, '0')}</span>
                  </p>
                ) : (
                  <button onClick={resend} className="inline-flex items-center gap-1.5 text-sm text-blue-600 hover:text-blue-700 font-medium">
                    <RefreshCw size={13} /> Resend OTP
                  </button>
                )}
              </div>

              <button
                onClick={handleVerify}
                className={`w-full py-3.5 rounded-xl font-medium transition-colors ${otp.every(d => d) ? 'bg-blue-600 hover:bg-blue-700 text-white' : 'bg-slate-100 text-slate-400 cursor-not-allowed'}`}
              >
                Verify & Complete Payment
              </button>

              {/* Hint */}
              <p className="text-center text-xs text-slate-400 mt-3">Hint: use 123456 to verify</p>
            </>
          ) : (
            <div className="text-center space-y-4">
              <div className="bg-green-50 border border-green-200 rounded-xl p-4 text-sm text-green-700">
                <p className="font-medium">Payment of ₹98,998 confirmed!</p>
                <p className="text-xs mt-1">Transaction ID: TXN-2026-0893 · Verified at 14:22 IST</p>
              </div>
              <Link to="/payment-success" className="block w-full bg-green-600 hover:bg-green-700 text-white py-3 rounded-xl font-medium transition-colors">
                View Order Confirmation
              </Link>
            </div>
          )}

          {/* Security footer */}
          <div className="mt-6 pt-5 border-t border-slate-100">
            <div className="flex items-center justify-center gap-4 text-xs text-slate-400">
              <span className="flex items-center gap-1"><Lock size={11} className="text-green-500" /> End-to-end encrypted</span>
              <span className="flex items-center gap-1"><Shield size={11} className="text-blue-500" /> PCI-DSS Level 1</span>
            </div>
            <p className="text-center text-xs text-slate-400 mt-2">
              Never share your OTP with anyone. FinTechStore will never ask for your OTP via call or chat.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
