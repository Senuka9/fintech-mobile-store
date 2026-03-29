import { useState } from 'react';
import { Link } from 'react-router';
import { User, Shield, Bell, CreditCard, MapPin, LogOut, ChevronRight, Edit3, CheckCircle2, Smartphone } from 'lucide-react';

export function ProfilePage() {
  const [activeTab, setActiveTab] = useState('profile');

  const tabs = [
    { key: 'profile', label: 'Profile', icon: <User size={16} /> },
    { key: 'security', label: 'Security', icon: <Shield size={16} /> },
    { key: 'notifications', label: 'Notifications', icon: <Bell size={16} /> },
    { key: 'payment', label: 'Payment Methods', icon: <CreditCard size={16} /> },
    { key: 'addresses', label: 'Addresses', icon: <MapPin size={16} /> },
  ];

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-8">
      {/* Header */}
      <div className="flex items-center gap-3 mb-8">
        <div className="w-14 h-14 bg-blue-600 rounded-2xl flex items-center justify-center">
          <span className="text-white text-xl font-bold">A</span>
        </div>
        <div>
          <h1 className="text-xl font-bold text-slate-900">Aryan Mehta</h1>
          <p className="text-slate-500 text-sm">aryan.mehta@email.com · Member since Jan 2024</p>
          <div className="flex items-center gap-2 mt-1">
            <span className="bg-blue-100 text-blue-700 text-xs px-2 py-0.5 rounded-full font-medium">Premium Member</span>
            <span className="bg-green-100 text-green-700 text-xs px-2 py-0.5 rounded-full font-medium flex items-center gap-1">
              <CheckCircle2 size={10} /> KYC Verified
            </span>
          </div>
        </div>
        <button className="ml-auto flex items-center gap-1.5 text-sm text-blue-600 hover:text-blue-700 border border-blue-200 px-3 py-1.5 rounded-lg hover:bg-blue-50 transition-colors">
          <Edit3 size={14} /> Edit Profile
        </button>
      </div>

      {/* Quick stats */}
      <div className="grid grid-cols-4 gap-4 mb-8">
        {[
          { label: 'Total Orders', value: '7', color: 'text-blue-600' },
          { label: 'Completed', value: '5', color: 'text-green-600' },
          { label: 'Wallet Balance', value: '₹12,450', color: 'text-purple-600' },
          { label: 'EMI Active', value: '1', color: 'text-amber-600' },
        ].map(stat => (
          <div key={stat.label} className="bg-white rounded-xl border border-slate-100 p-4 text-center">
            <p className={`text-xl font-bold ${stat.color}`}>{stat.value}</p>
            <p className="text-xs text-slate-500 mt-0.5">{stat.label}</p>
          </div>
        ))}
      </div>

      <div className="grid md:grid-cols-4 gap-6">
        {/* Sidebar */}
        <div className="space-y-1">
          {tabs.map(tab => (
            <button
              key={tab.key}
              onClick={() => setActiveTab(tab.key)}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm transition-colors ${activeTab === tab.key ? 'bg-blue-600 text-white' : 'text-slate-600 hover:bg-slate-100'}`}
            >
              {tab.icon}
              {tab.label}
              {activeTab !== tab.key && <ChevronRight size={14} className="ml-auto text-slate-400" />}
            </button>
          ))}
          <button className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm text-red-600 hover:bg-red-50 transition-colors mt-4">
            <LogOut size={16} />
            Sign Out
          </button>
        </div>

        {/* Content */}
        <div className="md:col-span-3">
          {activeTab === 'profile' && (
            <div className="bg-white rounded-2xl border border-slate-100 p-6 space-y-5">
              <h2 className="font-semibold text-slate-900">Personal Information</h2>
              <div className="grid grid-cols-2 gap-4">
                {[
                  { label: 'First Name', value: 'Aryan' },
                  { label: 'Last Name', value: 'Mehta' },
                  { label: 'Email', value: 'aryan.mehta@email.com' },
                  { label: 'Mobile', value: '+91 98765 43210' },
                  { label: 'Date of Birth', value: '15 Aug 1995' },
                  { label: 'PAN', value: 'ABCDE1234F' },
                ].map(field => (
                  <div key={field.label}>
                    <label className="block text-xs text-slate-500 mb-1">{field.label}</label>
                    <div className="px-4 py-3 bg-slate-50 rounded-xl text-sm text-slate-900">{field.value}</div>
                  </div>
                ))}
              </div>

              <div className="border-t border-slate-100 pt-5">
                <h3 className="font-medium text-slate-900 mb-3 flex items-center gap-2">
                  <Smartphone size={16} className="text-blue-600" /> Mobile App Access
                </h3>
                <div className="flex items-center justify-between p-4 bg-blue-50 border border-blue-100 rounded-xl">
                  <div>
                    <p className="text-sm font-medium text-slate-900">FinTechStore Mobile App</p>
                    <p className="text-xs text-slate-500 mt-0.5">Biometric login enabled · iPhone 15 Pro</p>
                  </div>
                  <Link to="/mobile/home" className="text-sm text-blue-600 hover:text-blue-700 font-medium">
                    Open App →
                  </Link>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'security' && (
            <div className="bg-white rounded-2xl border border-slate-100 p-6 space-y-5">
              <h2 className="font-semibold text-slate-900">Security Settings</h2>
              {[
                { label: 'Two-Factor Authentication', desc: 'OTP sent to mobile for every payment', status: 'Enabled', color: 'text-green-600 bg-green-50' },
                { label: 'Biometric Login', desc: 'Face ID / Fingerprint on mobile app', status: 'Enabled', color: 'text-green-600 bg-green-50' },
                { label: 'Fraud Detection Alerts', desc: 'Notify on suspicious activity', status: 'Enabled', color: 'text-green-600 bg-green-50' },
                { label: 'Login Notification', desc: 'Alert on new device login', status: 'Enabled', color: 'text-green-600 bg-green-50' },
                { label: 'Auto-logout (30 min)', desc: 'Session expires after inactivity', status: 'Enabled', color: 'text-green-600 bg-green-50' },
              ].map(item => (
                <div key={item.label} className="flex items-center justify-between p-4 border border-slate-100 rounded-xl">
                  <div>
                    <p className="font-medium text-slate-900 text-sm">{item.label}</p>
                    <p className="text-xs text-slate-500 mt-0.5">{item.desc}</p>
                  </div>
                  <span className={`text-xs font-medium px-2 py-0.5 rounded-full ${item.color}`}>{item.status}</span>
                </div>
              ))}
              <button className="w-full py-3 border border-slate-200 rounded-xl text-sm font-medium text-slate-700 hover:bg-slate-50 transition-colors">
                Change Password
              </button>
            </div>
          )}

          {activeTab === 'notifications' && (
            <div className="bg-white rounded-2xl border border-slate-100 p-6 space-y-4">
              <h2 className="font-semibold text-slate-900">Notification Preferences</h2>
              {[
                { label: 'Order & Delivery Updates', desc: 'Order confirmed, dispatched, delivered' },
                { label: 'Payment Status', desc: 'Successful, failed, refunded payments' },
                { label: 'Price Drop Alerts', desc: 'Get notified when wishlist items drop' },
                { label: 'EMI Reminders', desc: 'Monthly EMI due date reminders' },
                { label: 'Security Alerts', desc: 'Suspicious login, fraud detection' },
                { label: 'Promotions & Offers', desc: 'Deals, coupons, flash sales' },
              ].map((item, i) => (
                <div key={i} className="flex items-center justify-between p-4 border border-slate-100 rounded-xl">
                  <div>
                    <p className="text-sm font-medium text-slate-900">{item.label}</p>
                    <p className="text-xs text-slate-500 mt-0.5">{item.desc}</p>
                  </div>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input type="checkbox" defaultChecked className="sr-only peer" />
                    <div className="w-10 h-5 bg-slate-200 rounded-full peer peer-checked:bg-blue-600 after:content-[''] after:absolute after:top-0.5 after:left-0.5 after:bg-white after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:after:translate-x-5" />
                  </label>
                </div>
              ))}
            </div>
          )}

          {activeTab === 'payment' && (
            <div className="bg-white rounded-2xl border border-slate-100 p-6 space-y-4">
              <div className="flex items-center justify-between mb-2">
                <h2 className="font-semibold text-slate-900">Saved Payment Methods</h2>
                <button className="text-sm text-blue-600 hover:text-blue-700">+ Add New</button>
              </div>
              {[
                { type: 'FinTech Wallet', detail: 'Balance: ₹12,450', icon: '👜', verified: true },
                { type: 'HDFC Credit Card', detail: '•••• •••• •••• 4521 · Expires 08/28', icon: '💳', verified: true },
                { type: 'Axis Bank Debit', detail: '•••• •••• •••• 8872 · Expires 03/27', icon: '💳', verified: true },
                { type: 'Google Pay UPI', detail: 'aryan@okaxis', icon: '📱', verified: true },
              ].map((pm, i) => (
                <div key={i} className="flex items-center gap-3 p-4 border border-slate-100 rounded-xl hover:border-blue-200 transition-colors">
                  <span className="text-2xl">{pm.icon}</span>
                  <div className="flex-1">
                    <p className="text-sm font-medium text-slate-900">{pm.type}</p>
                    <p className="text-xs text-slate-500 mt-0.5">{pm.detail}</p>
                  </div>
                  {pm.verified && <CheckCircle2 size={16} className="text-green-500" />}
                  <button className="text-xs text-red-500 hover:text-red-600 px-2 py-1 rounded hover:bg-red-50 transition-colors">Remove</button>
                </div>
              ))}
            </div>
          )}

          {activeTab === 'addresses' && (
            <div className="bg-white rounded-2xl border border-slate-100 p-6 space-y-4">
              <div className="flex items-center justify-between mb-2">
                <h2 className="font-semibold text-slate-900">Saved Addresses</h2>
                <button className="text-sm text-blue-600 hover:text-blue-700">+ Add New</button>
              </div>
              {[
                { label: 'Home', address: '14B, Pratap Nagar, Mumbai Central, Mumbai, MH 400008', default: true },
                { label: 'Office', address: 'Prestige Tower, 8th Floor, BKC, Mumbai, MH 400051', default: false },
              ].map((addr, i) => (
                <div key={i} className={`p-4 rounded-xl border-2 transition-colors ${addr.default ? 'border-blue-500 bg-blue-50' : 'border-slate-100'}`}>
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-2">
                      <MapPin size={15} className="text-blue-600" />
                      <span className="text-sm font-semibold text-slate-900">{addr.label}</span>
                      {addr.default && <span className="text-xs bg-blue-600 text-white px-1.5 py-0.5 rounded">Default</span>}
                    </div>
                    <button className="text-xs text-blue-600 hover:text-blue-700">Edit</button>
                  </div>
                  <p className="text-sm text-slate-600">{addr.address}</p>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
