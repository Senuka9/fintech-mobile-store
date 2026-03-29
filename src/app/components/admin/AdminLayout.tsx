import { Outlet, Link, useLocation, Navigate } from 'react-router';
import {
  LayoutDashboard, Package, Tag, RotateCcw, BarChart2, Shield,
  LogOut, ChevronRight, Bell, User, AlertTriangle
} from 'lucide-react';

const NAV_ITEMS = [
  { label: 'Dashboard', href: '/admin/dashboard', icon: LayoutDashboard },
  { label: 'Inventory', href: '/admin/inventory', icon: Package },
  { label: 'Pricing', href: '/admin/pricing', icon: Tag },
  { label: 'Refunds', href: '/admin/refunds', icon: RotateCcw, badge: 2 },
  { label: 'Transactions', href: '/admin/transactions', icon: BarChart2 },
  { label: 'Security', href: '/admin/security', icon: Shield, badge: 1 },
];

export function AdminLayout() {
  const location = useLocation();

  if (location.pathname === '/admin' || location.pathname === '/admin/') {
    return <Navigate to="/admin/dashboard" replace />;
  }

  return (
    <div className="min-h-screen bg-slate-100 flex">
      {/* Sidebar */}
      <aside className="w-60 bg-slate-800 flex flex-col flex-shrink-0 h-screen sticky top-0">
        {/* Logo */}
        <div className="p-5 border-b border-slate-700">
          <Link to="/" className="flex items-center gap-2.5">
            <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
              <Shield size={16} className="text-white" />
            </div>
            <div>
              <p className="text-white font-semibold text-sm leading-none">FinTechStore</p>
              <p className="text-slate-400 text-xs mt-0.5">Admin Panel</p>
            </div>
          </Link>
        </div>

        {/* Nav */}
        <nav className="flex-1 p-3 space-y-1 overflow-y-auto">
          {NAV_ITEMS.map(({ label, href, icon: Icon, badge }) => {
            const active = location.pathname === href || location.pathname.startsWith(href);
            return (
              <Link
                key={label}
                to={href}
                className={`flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm transition-colors group ${active ? 'bg-blue-600 text-white' : 'text-slate-400 hover:text-white hover:bg-slate-700'}`}
              >
                <Icon size={17} />
                <span className="flex-1">{label}</span>
                {badge && !active && (
                  <span className="w-5 h-5 bg-red-500 text-white text-xs rounded-full flex items-center justify-center">{badge}</span>
                )}
                {active && <ChevronRight size={14} className="opacity-60" />}
              </Link>
            );
          })}
        </nav>

        {/* Bottom */}
        <div className="p-3 border-t border-slate-700 space-y-1">
          <div className="flex items-center gap-3 px-3 py-2 rounded-xl">
            <div className="w-7 h-7 bg-blue-600 rounded-full flex items-center justify-center flex-shrink-0">
              <span className="text-white text-xs font-bold">M</span>
            </div>
            <div className="min-w-0">
              <p className="text-white text-xs font-medium truncate">Merchant Admin</p>
              <p className="text-slate-400 text-xs truncate">admin@fintechstore.com</p>
            </div>
          </div>
          <Link to="/admin/login" className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm text-slate-400 hover:text-red-400 hover:bg-slate-700 transition-colors">
            <LogOut size={15} /> Sign Out
          </Link>
        </div>
      </aside>

      {/* Main */}
      <div className="flex-1 min-w-0 flex flex-col">
        {/* Top bar */}
        <header className="bg-white border-b border-slate-200 px-6 py-3 flex items-center justify-between sticky top-0 z-20">
          <div>
            <nav className="flex items-center gap-1.5 text-xs text-slate-500">
              <span>Admin</span>
              <ChevronRight size={11} />
              <span className="text-slate-900 font-medium capitalize">{location.pathname.split('/').pop()}</span>
            </nav>
          </div>
          <div className="flex items-center gap-3">
            <div className="relative">
              <button className="p-2 text-slate-500 hover:text-slate-900 hover:bg-slate-100 rounded-lg transition-colors">
                <AlertTriangle size={17} className="text-amber-500" />
              </button>
              <span className="absolute -top-0.5 -right-0.5 w-4 h-4 bg-red-500 text-white text-xs rounded-full flex items-center justify-center">2</span>
            </div>
            <button className="p-2 text-slate-500 hover:text-slate-900 hover:bg-slate-100 rounded-lg transition-colors">
              <Bell size={17} />
            </button>
            <div className="flex items-center gap-2 pl-2 border-l border-slate-200">
              <div className="w-7 h-7 bg-slate-800 rounded-full flex items-center justify-center">
                <User size={13} className="text-white" />
              </div>
              <span className="text-sm font-medium text-slate-700">Admin</span>
            </div>
          </div>
        </header>

        {/* Content */}
        <main className="flex-1 p-6 overflow-auto">
          <Outlet />
        </main>
      </div>
    </div>
  );
}