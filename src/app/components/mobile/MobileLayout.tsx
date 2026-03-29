import { Outlet, Link, useLocation } from 'react-router';
import { Home, Grid2X2, ShoppingCart, Bell, User, ChevronLeft, ArrowLeft } from 'lucide-react';

const BOTTOM_NAV = [
  { icon: Home, label: 'Home', href: '/mobile/home' },
  { icon: Grid2X2, label: 'Browse', href: '/mobile/browse' },
  { icon: ShoppingCart, label: 'Cart', href: '/mobile/cart' },
  { icon: Bell, label: 'Alerts', href: '/mobile/notifications' },
  { icon: User, label: 'Profile', href: '/mobile/profile' },
];

const NO_NAV_PATHS = ['/mobile', '/mobile/splash', '/mobile/onboarding', '/mobile/login', '/mobile/biometric', '/mobile/payment-result', '/mobile/fraud-alert', '/mobile/otp'];

export function MobileLayout() {
  const location = useLocation();
  const showNav = !NO_NAV_PATHS.some(p => location.pathname === p);
  const isRoot = location.pathname === '/mobile' || location.pathname === '/mobile/splash';

  return (
    <div className="min-h-screen bg-slate-800 flex items-center justify-center py-8 px-4">
      {/* Prototype navigation bar */}
      <div className="fixed top-0 left-0 right-0 z-50 bg-slate-900 border-b border-slate-700 px-4 py-2 flex items-center justify-between">
        <Link to="/" className="text-slate-400 hover:text-white text-xs flex items-center gap-1">
          <ArrowLeft size={12} /> Web App
        </Link>
        <div className="flex items-center gap-1.5">
          <div className="w-2 h-2 bg-blue-500 rounded-full" />
          <span className="text-slate-400 text-xs">Mobile App Preview</span>
        </div>
        <Link to="/admin/dashboard" className="text-slate-400 hover:text-white text-xs">
          Admin →
        </Link>
      </div>

      {/* Phone frame */}
      <div className="relative mt-10" style={{ width: 390, maxWidth: '100%' }}>
        {/* Phone chrome */}
        <div className="relative bg-slate-900 rounded-[3rem] p-2.5 shadow-2xl shadow-black/60 border border-slate-700">
          {/* Screen */}
          <div className="relative bg-white rounded-[2.4rem] overflow-hidden" style={{ height: 820 }}>
            {/* Status bar */}
            <div className="bg-slate-900 flex items-center justify-between px-6 pt-3 pb-1 absolute top-0 left-0 right-0 z-40">
              <span className="text-white text-xs font-semibold">9:41</span>
              <div className="w-24 h-6 bg-slate-900 rounded-full" />
              <div className="flex items-center gap-1">
                <div className="flex gap-0.5">
                  {[3, 4, 5].map(h => <div key={h} className="w-1 bg-white rounded-full" style={{ height: h * 2 }} />)}
                </div>
                <div className="w-4 h-2 border border-white rounded-sm">
                  <div className="w-3/4 h-full bg-white rounded-sm" />
                </div>
              </div>
            </div>

            {/* Screen content */}
            <div className="h-full flex flex-col pt-10">
              <div className="flex-1 overflow-y-auto overflow-x-hidden">
                <Outlet />
              </div>

              {/* Bottom nav */}
              {showNav && (
                <div className="bg-white border-t border-slate-100 flex-shrink-0">
                  <div className="flex pb-2">
                    {BOTTOM_NAV.map(({ icon: Icon, label, href }) => {
                      const active = location.pathname === href;
                      return (
                        <Link
                          key={label}
                          to={href}
                          className={`flex-1 flex flex-col items-center gap-1 pt-2 pb-1 transition-colors ${active ? 'text-blue-600' : 'text-slate-400'}`}
                        >
                          <Icon size={20} strokeWidth={active ? 2.5 : 1.5} />
                          <span className="text-xs font-medium">{label}</span>
                          {label === 'Alerts' && (
                            <span className="absolute top-1 w-4 h-4 bg-red-500 text-white text-xs rounded-full flex items-center justify-center" style={{ fontSize: 9 }}>3</span>
                          )}
                        </Link>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Side buttons */}
        <div className="absolute -right-1.5 top-24 w-1.5 h-12 bg-slate-700 rounded-r-lg" />
        <div className="absolute -left-1.5 top-20 w-1.5 h-8 bg-slate-700 rounded-l-lg" />
        <div className="absolute -left-1.5 top-32 w-1.5 h-8 bg-slate-700 rounded-l-lg" />
        <div className="absolute -left-1.5 top-44 w-1.5 h-8 bg-slate-700 rounded-l-lg" />

        {/* Screen nav links below phone */}
        <div className="mt-6 text-center space-y-2">
          <p className="text-slate-400 text-xs font-medium">Quick Navigation</p>
          <div className="flex flex-wrap justify-center gap-2">
            {[
              { label: 'Splash', href: '/mobile' },
              { label: 'Onboarding', href: '/mobile/onboarding' },
              { label: 'Login', href: '/mobile/login' },
              { label: 'Biometric', href: '/mobile/biometric' },
              { label: 'Home', href: '/mobile/home' },
              { label: 'Browse', href: '/mobile/browse' },
              { label: 'Product', href: '/mobile/product/p1' },
              { label: 'Cart', href: '/mobile/cart' },
              { label: 'Checkout', href: '/mobile/checkout' },
              { label: 'OTP', href: '/mobile/otp' },
              { label: 'EMI', href: '/mobile/emi' },
              { label: 'Wallet', href: '/mobile/wallet' },
              { label: 'Result', href: '/mobile/payment-result' },
              { label: 'Alerts', href: '/mobile/notifications' },
              { label: 'Fraud Alert', href: '/mobile/fraud-alert' },
              { label: 'Refund', href: '/mobile/refund-tracking' },
              { label: 'Profile', href: '/mobile/profile' },
            ].map(({ label, href }) => (
              <Link
                key={href}
                to={href}
                className={`px-2.5 py-1 rounded-lg text-xs transition-colors ${location.pathname === href ? 'bg-blue-600 text-white' : 'bg-slate-700 text-slate-300 hover:bg-slate-600'}`}
              >
                {label}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
