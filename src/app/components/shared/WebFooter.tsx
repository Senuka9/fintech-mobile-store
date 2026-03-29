import { Link } from 'react-router';
import { Shield, Lock, CreditCard, Phone } from 'lucide-react';

export function WebFooter() {
  return (
    <footer className="bg-slate-900 text-slate-400 mt-16">
      {/* Trust bar */}
      <div className="border-t border-b border-slate-800">
        <div className="max-w-7xl mx-auto px-6 py-6 grid grid-cols-2 md:grid-cols-4 gap-6">
          {[
            { icon: <Shield size={20} className="text-blue-400" />, label: 'Secure Payments', sub: 'PCI-DSS & SSL Encrypted' },
            { icon: <Lock size={20} className="text-green-400" />, label: 'OTP Verified', sub: '2-Factor Authentication' },
            { icon: <CreditCard size={20} className="text-purple-400" />, label: 'Zero-Cost EMI', sub: 'Up to 24 months' },
            { icon: <Phone size={20} className="text-amber-400" />, label: '24/7 Support', sub: 'Dedicated fintech helpdesk' },
          ].map((item) => (
            <div key={item.label} className="flex items-center gap-3">
              <div className="w-10 h-10 bg-slate-800 rounded-lg flex items-center justify-center flex-shrink-0">
                {item.icon}
              </div>
              <div>
                <p className="text-white text-sm font-medium">{item.label}</p>
                <p className="text-slate-500 text-xs">{item.sub}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Main footer */}
      <div className="max-w-7xl mx-auto px-6 py-12 grid grid-cols-2 md:grid-cols-4 gap-8">
        <div>
          <div className="flex items-center gap-2 mb-4">
            <div className="w-7 h-7 bg-blue-600 rounded-md flex items-center justify-center">
              <Shield size={14} className="text-white" />
            </div>
            <span className="text-white font-semibold">FinTechStore</span>
          </div>
          <p className="text-sm leading-relaxed text-slate-500">
            A trusted multi-platform ecommerce system for mobile devices and accessories, powered by secure fintech payment infrastructure.
          </p>
        </div>

        <div>
          <h4 className="text-white font-medium mb-4 text-sm">Shop</h4>
          <ul className="space-y-2 text-sm">
            {['Mobile Phones', 'Tablets', 'Accessories', 'New Arrivals', 'Best Sellers', 'Compare Products'].map(item => (
              <li key={item}><Link to="/products" className="hover:text-white transition-colors">{item}</Link></li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="text-white font-medium mb-4 text-sm">Payments & EMI</h4>
          <ul className="space-y-2 text-sm">
            {['EMI Calculator', 'Wallet Payments', 'UPI Payments', 'Net Banking', 'Credit Card EMI', 'No-Cost EMI'].map(item => (
              <li key={item}><Link to="/emi-calculator" className="hover:text-white transition-colors">{item}</Link></li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="text-white font-medium mb-4 text-sm">Support</h4>
          <ul className="space-y-2 text-sm">
            {['Track Order', 'Refund Status', 'Transaction History', 'Security Center', 'Privacy Policy', 'Terms of Service'].map(item => (
              <li key={item}><Link to="/profile" className="hover:text-white transition-colors">{item}</Link></li>
            ))}
          </ul>
        </div>
      </div>

      <div className="border-t border-slate-800">
        <div className="max-w-7xl mx-auto px-6 py-4 flex flex-col md:flex-row items-center justify-between gap-3 text-xs text-slate-600">
          <p>© 2026 FinTechStore. All rights reserved. GSTIN: 27AABCS1429B1Z6 · PCI-DSS Compliant · RBI Registered</p>
          <div className="flex items-center gap-4">
            <span className="flex items-center gap-1"><Shield size={11} className="text-green-500" /> SSL Secured</span>
            <span className="flex items-center gap-1"><Lock size={11} className="text-blue-500" /> PCI-DSS</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
