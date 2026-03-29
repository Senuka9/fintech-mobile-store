import { Link } from 'react-router';
import { useState } from 'react';
import { ChevronRight, Shield, CreditCard, Zap, Bell } from 'lucide-react';

const SLIDES = [
  {
    icon: <Shield size={40} className="text-white" />,
    bg: 'from-blue-600 to-blue-800',
    title: 'Secure Fintech Shopping',
    desc: 'Shop with confidence. Every transaction is protected with OTP verification and real-time fraud detection.',
    emoji: '🔒',
  },
  {
    icon: <CreditCard size={40} className="text-white" />,
    bg: 'from-purple-600 to-purple-800',
    title: 'Flexible EMI & Wallet',
    desc: 'Pay your way with zero-cost EMI plans, digital wallet, UPI, or card — whatever works best for you.',
    emoji: '💳',
  },
  {
    icon: <Zap size={40} className="text-white" />,
    bg: 'from-green-600 to-green-700',
    title: 'One-Tap Biometric Login',
    desc: 'Skip passwords. Use Face ID or fingerprint to log in instantly and shop faster than ever.',
    emoji: '👆',
  },
  {
    icon: <Bell size={40} className="text-white" />,
    bg: 'from-amber-600 to-orange-700',
    title: 'Smart Alerts & Tracking',
    desc: 'Get notified about price drops, order updates, payment status, and security events in real-time.',
    emoji: '🔔',
  },
];

export function MobileOnboardingPage() {
  const [slide, setSlide] = useState(0);
  const current = SLIDES[slide];

  return (
    <div className="h-full flex flex-col">
      {/* Slide visual */}
      <div className={`bg-gradient-to-br ${current.bg} flex-1 flex flex-col items-center justify-center p-8 transition-all`}>
        <div className="w-20 h-20 bg-white/20 rounded-3xl flex items-center justify-center mb-6">
          {current.icon}
        </div>
        <div className="text-5xl mb-4">{current.emoji}</div>
        <h2 className="text-xl font-bold text-white text-center mb-3">{current.title}</h2>
        <p className="text-white/80 text-sm text-center leading-relaxed max-w-xs">{current.desc}</p>
      </div>

      {/* Controls */}
      <div className="bg-white p-6 flex-shrink-0">
        {/* Dots */}
        <div className="flex justify-center gap-2 mb-6">
          {SLIDES.map((_, i) => (
            <button
              key={i}
              onClick={() => setSlide(i)}
              className={`h-2 rounded-full transition-all ${i === slide ? 'w-6 bg-blue-600' : 'w-2 bg-slate-200'}`}
            />
          ))}
        </div>

        {slide < SLIDES.length - 1 ? (
          <div className="flex items-center justify-between">
            <Link to="/mobile/login" className="text-sm text-slate-400">Skip</Link>
            <button
              onClick={() => setSlide(slide + 1)}
              className="flex items-center gap-1.5 bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-2xl font-medium transition-colors"
            >
              Next <ChevronRight size={16} />
            </button>
          </div>
        ) : (
          <div className="space-y-3">
            <Link to="/mobile/login" className="block w-full bg-blue-600 hover:bg-blue-700 text-white py-3.5 rounded-2xl font-semibold text-center transition-colors">
              Get Started
            </Link>
            <Link to="/mobile/login" className="block w-full border border-slate-200 text-slate-600 py-3 rounded-2xl text-sm text-center hover:bg-slate-50 transition-colors">
              Sign In
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}
