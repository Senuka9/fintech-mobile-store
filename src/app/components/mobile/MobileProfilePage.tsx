import { Link } from 'react-router';
import { User, Shield, CreditCard, Bell, RotateCcw, LogOut, ChevronRight, CheckCircle2, Smartphone, MapPin, Star, Package, Edit3 } from 'lucide-react';
import { TRANSACTIONS, formatPrice } from '../../data/mockData';

const MENU_SECTIONS = [
  {
    title: 'Account',
    items: [
      { icon: User, label: 'Personal Info', sub: 'Name, email, phone', href: '#', color: 'text-blue-600', bg: 'bg-blue-100' },
      { icon: MapPin, label: 'Addresses', sub: '2 saved addresses', href: '#', color: 'text-purple-600', bg: 'bg-purple-100' },
      { icon: CreditCard, label: 'Payment Methods', sub: 'Wallet · 2 cards · UPI', href: '#', color: 'text-green-600', bg: 'bg-green-100' },
    ],
  },
  {
    title: 'Orders & Finance',
    items: [
      { icon: Package, label: 'My Orders', sub: '7 orders placed', href: '/mobile/payment-result', color: 'text-orange-600', bg: 'bg-orange-100' },
      { icon: RotateCcw, label: 'Refunds & Returns', sub: '1 active refund', href: '/mobile/refund-tracking', color: 'text-amber-600', bg: 'bg-amber-100' },
      { icon: CreditCard, label: 'EMI Plans', sub: '1 active EMI plan', href: '/mobile/emi', color: 'text-blue-600', bg: 'bg-blue-100' },
    ],
  },
  {
    title: 'Security',
    items: [
      { icon: Shield, label: 'Security Center', sub: '1 alert pending', href: '/mobile/fraud-alert', color: 'text-red-600', bg: 'bg-red-100', badge: '1' },
      { icon: Smartphone, label: 'Biometric Login', sub: 'Fingerprint enabled', href: '/mobile/biometric', color: 'text-slate-600', bg: 'bg-slate-100' },
      { icon: Bell, label: 'Notifications', sub: '3 unread alerts', href: '/mobile/notifications', color: 'text-purple-600', bg: 'bg-purple-100', badge: '3' },
    ],
  },
];

export function MobileProfilePage() {
  const completedOrders = TRANSACTIONS.filter(t => t.status === 'completed').length;
  const totalSpent = TRANSACTIONS.filter(t => t.status === 'completed').reduce((s, t) => s + t.amount, 0);

  return (
    <div className="bg-slate-50 min-h-full pb-6">
      {/* Profile header */}
      <div className="bg-gradient-to-br from-slate-900 to-blue-900 px-4 pt-3 pb-10">
        <div className="flex items-center justify-between mb-5">
          <h2 className="text-white font-bold">My Profile</h2>
          <button className="w-8 h-8 bg-white/10 rounded-xl flex items-center justify-center">
            <Edit3 size={15} className="text-white" />
          </button>
        </div>

        {/* Avatar & name */}
        <div className="flex items-center gap-4">
          <div className="relative">
            <div className="w-16 h-16 bg-blue-600 rounded-2xl flex items-center justify-center border-3 border-white/20">
              <span className="text-white text-2xl font-bold">AM</span>
            </div>
            <div className="absolute -bottom-1 -right-1 w-5 h-5 bg-green-500 rounded-full border-2 border-white flex items-center justify-center">
              <CheckCircle2 size={11} className="text-white" />
            </div>
          </div>
          <div>
            <h3 className="text-white font-bold text-lg">Aryan Mehta</h3>
            <p className="text-slate-400 text-xs">aryan.mehta@email.com</p>
            <p className="text-slate-400 text-xs">+91 98765 43210</p>
          </div>
        </div>

        {/* KYC badges */}
        <div className="flex gap-2 mt-3">
          <span className="flex items-center gap-1 bg-green-500/20 text-green-400 text-xs px-2.5 py-1 rounded-full border border-green-500/30">
            <CheckCircle2 size={10} /> KYC Verified
          </span>
          <span className="flex items-center gap-1 bg-blue-500/20 text-blue-300 text-xs px-2.5 py-1 rounded-full border border-blue-500/30">
            <Star size={10} /> Gold Member
          </span>
        </div>
      </div>

      <div className="px-4 -mt-5 space-y-4">
        {/* Stats */}
        <div className="bg-white rounded-2xl border border-slate-100 p-4">
          <div className="grid grid-cols-3 gap-3 text-center">
            <div>
              <p className="text-xl font-bold text-blue-700">{completedOrders}</p>
              <p className="text-xs text-slate-500">Orders</p>
            </div>
            <div className="border-x border-slate-100">
              <p className="text-xl font-bold text-green-700">{formatPrice(totalSpent)}</p>
              <p className="text-xs text-slate-500">Total Spent</p>
            </div>
            <div>
              <p className="text-xl font-bold text-amber-700">Gold</p>
              <p className="text-xs text-slate-500">Tier</p>
            </div>
          </div>
        </div>

        {/* Wallet card */}
        <Link to="/mobile/wallet" className="block bg-gradient-to-r from-blue-600 to-blue-800 rounded-2xl p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-blue-200 text-xs mb-0.5">FinTech Wallet</p>
              <p className="text-white text-2xl font-bold">₹12,450</p>
              <div className="flex items-center gap-1 mt-1">
                <div className="w-1.5 h-1.5 bg-green-400 rounded-full animate-pulse" />
                <span className="text-green-400 text-xs">Active · KYC Verified</span>
              </div>
            </div>
            <div className="text-right">
              <div className="bg-white/10 text-white text-xs px-3 py-1.5 rounded-xl border border-white/20">
                Pay / Add →
              </div>
            </div>
          </div>
        </Link>

        {/* Menu sections */}
        {MENU_SECTIONS.map(section => (
          <div key={section.title} className="bg-white rounded-2xl border border-slate-100 overflow-hidden">
            <p className="text-xs font-semibold text-slate-400 px-4 py-2.5 border-b border-slate-50 uppercase tracking-wide">{section.title}</p>
            {section.items.map((item, i) => (
              <Link
                key={i}
                to={item.href}
                className={`flex items-center gap-3 px-4 py-3 ${i < section.items.length - 1 ? 'border-b border-slate-50' : ''} active:bg-slate-50`}
              >
                <div className={`w-9 h-9 ${item.bg} rounded-xl flex items-center justify-center flex-shrink-0`}>
                  <item.icon size={17} className={item.color} />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-semibold text-slate-900">{item.label}</p>
                  <p className="text-xs text-slate-400">{item.sub}</p>
                </div>
                <div className="flex items-center gap-2">
                  {'badge' in item && item.badge && (
                    <span className="bg-red-500 text-white text-xs w-5 h-5 rounded-full flex items-center justify-center font-bold">{item.badge}</span>
                  )}
                  <ChevronRight size={15} className="text-slate-300" />
                </div>
              </Link>
            ))}
          </div>
        ))}

        {/* Recent activity */}
        <div className="bg-white rounded-2xl border border-slate-100 p-4">
          <h3 className="text-sm font-semibold text-slate-900 mb-3">Recent Orders</h3>
          <div className="space-y-3">
            {TRANSACTIONS.slice(0, 3).map(tx => (
              <div key={tx.id} className="flex items-center gap-3">
                <div className={`w-8 h-8 rounded-xl flex items-center justify-center flex-shrink-0 ${
                  tx.status === 'completed' ? 'bg-green-100' :
                  tx.status === 'refunded' ? 'bg-amber-100' :
                  tx.status === 'failed' ? 'bg-red-100' : 'bg-blue-100'
                }`}>
                  <Package size={14} className={
                    tx.status === 'completed' ? 'text-green-600' :
                    tx.status === 'refunded' ? 'text-amber-600' :
                    tx.status === 'failed' ? 'text-red-600' : 'text-blue-600'
                  } />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-xs font-semibold text-slate-900 line-clamp-1">{tx.product}</p>
                  <p className="text-xs text-slate-400">{tx.orderId}</p>
                </div>
                <div className="text-right flex-shrink-0">
                  <p className="text-xs font-bold text-slate-900">{formatPrice(tx.amount)}</p>
                  <p className={`text-xs capitalize ${
                    tx.status === 'completed' ? 'text-green-600' :
                    tx.status === 'failed' ? 'text-red-500' :
                    tx.status === 'refunded' ? 'text-amber-600' : 'text-blue-600'
                  }`}>{tx.status}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* App info */}
        <div className="bg-white rounded-2xl border border-slate-100 p-4 space-y-3">
          {['Help & Support', 'Privacy Policy', 'Terms of Service', 'App Version 3.2.1'].map((item, i) => (
            <button key={i} className={`w-full text-left text-sm text-slate-700 py-1 ${i < 3 ? 'border-b border-slate-50 pb-3' : 'text-slate-400 text-xs'}`}>
              {item}
            </button>
          ))}
        </div>

        {/* Logout */}
        <Link
          to="/mobile/login"
          className="flex items-center justify-center gap-2 w-full py-4 bg-red-50 border border-red-200 rounded-2xl text-red-600 font-bold text-sm"
        >
          <LogOut size={16} /> Sign Out
        </Link>
      </div>
    </div>
  );
}
