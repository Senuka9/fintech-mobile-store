import { useState } from 'react';
import { Link, useLocation } from 'react-router';
import {
  ShoppingCart, Search, Bell, User, ChevronDown, Shield, Smartphone,
  Tablet, Headphones, Calculator, BarChart2, RotateCcw, Menu, X
} from 'lucide-react';

export function WebNav() {
  const location = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks = [
    { label: 'Phones', href: '/products?cat=phones', icon: <Smartphone size={15} /> },
    { label: 'Tablets', href: '/products?cat=tablets', icon: <Tablet size={15} /> },
    { label: 'Accessories', href: '/products?cat=accessories', icon: <Headphones size={15} /> },
    { label: 'Compare', href: '/compare', icon: null },
    { label: 'EMI Calculator', href: '/emi-calculator', icon: <Calculator size={15} /> },
    { label: 'Orders', href: '/transactions', icon: <BarChart2 size={15} /> },
    { label: 'Refunds', href: '/refunds', icon: <RotateCcw size={15} /> },
  ];

  const isActive = (href: string) => location.pathname === href.split('?')[0];

  return (
    <header className="bg-slate-900 sticky top-0 z-50 shadow-lg">
      {/* Top bar */}
      <div className="bg-blue-700 text-white text-xs py-1.5 text-center">
        <span className="flex items-center justify-center gap-2">
          <Shield size={11} />
          Secured by 256-bit SSL encryption · All transactions verified with OTP · PCI-DSS Compliant
        </span>
      </div>

      {/* Main nav */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2.5">
            <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
              <Shield size={16} className="text-white" />
            </div>
            <div>
              <span className="text-white text-base font-semibold tracking-tight">FinTech</span>
              <span className="text-blue-400 text-base font-semibold tracking-tight">Store</span>
            </div>
          </Link>

          {/* Search bar */}
          <div className="hidden md:flex flex-1 max-w-xl mx-8">
            <div className="w-full relative">
              <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                placeholder="Search phones, tablets, accessories..."
                className="w-full bg-slate-800 text-white placeholder-slate-400 pl-9 pr-4 py-2 rounded-lg text-sm border border-slate-700 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-colors"
              />
            </div>
          </div>

          {/* Right actions */}
          <div className="flex items-center gap-1">
            <Link to="/transactions" className="hidden md:flex items-center gap-1.5 text-slate-300 hover:text-white px-3 py-2 rounded-lg hover:bg-slate-800 transition-colors text-sm">
              <Bell size={16} />
              <span className="w-4 h-4 bg-red-500 text-white text-xs rounded-full flex items-center justify-center -mt-2 -ml-1">3</span>
            </Link>
            <Link to="/cart" className="flex items-center gap-1.5 text-slate-300 hover:text-white px-3 py-2 rounded-lg hover:bg-slate-800 transition-colors text-sm">
              <div className="relative">
                <ShoppingCart size={18} />
                <span className="absolute -top-1.5 -right-1.5 w-4 h-4 bg-blue-600 text-white text-xs rounded-full flex items-center justify-center">2</span>
              </div>
              <span className="hidden md:inline ml-1">Cart</span>
            </Link>
            <Link to="/profile" className="flex items-center gap-1.5 text-slate-300 hover:text-white px-3 py-2 rounded-lg hover:bg-slate-800 transition-colors text-sm">
              <div className="w-7 h-7 bg-blue-600 rounded-full flex items-center justify-center">
                <User size={14} className="text-white" />
              </div>
              <span className="hidden md:inline">Account</span>
              <ChevronDown size={14} className="hidden md:inline text-slate-400" />
            </Link>
            <button
              className="md:hidden text-slate-300 p-2"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>

        {/* Nav links */}
        <nav className="hidden md:flex items-center gap-1 pb-2">
          <Link
            to="/"
            className={`px-3 py-1.5 rounded-md text-sm transition-colors ${location.pathname === '/' ? 'text-blue-400 bg-slate-800' : 'text-slate-300 hover:text-white hover:bg-slate-800'}`}
          >
            Home
          </Link>
          {navLinks.map((link) => (
            <Link
              key={link.label}
              to={link.href}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-md text-sm transition-colors ${isActive(link.href) ? 'text-blue-400 bg-slate-800' : 'text-slate-300 hover:text-white hover:bg-slate-800'}`}
            >
              {link.icon}
              {link.label}
            </Link>
          ))}
          <div className="ml-auto flex items-center gap-2">
            <Link
              to="/admin"
              className="text-xs text-slate-400 hover:text-slate-300 px-2 py-1 border border-slate-700 rounded transition-colors"
            >
              Admin Panel →
            </Link>
            <Link
              to="/mobile"
              className="text-xs text-slate-400 hover:text-slate-300 px-2 py-1 border border-slate-700 rounded transition-colors"
            >
              Mobile App →
            </Link>
          </div>
        </nav>
      </div>

      {/* Mobile menu */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-slate-800 border-t border-slate-700">
          <div className="px-4 py-3 space-y-1">
            {[{ label: 'Home', href: '/' }, ...navLinks].map((link) => (
              <Link
                key={link.label}
                to={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="block px-3 py-2 text-slate-300 hover:text-white hover:bg-slate-700 rounded-lg text-sm"
              >
                {link.label}
              </Link>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}
