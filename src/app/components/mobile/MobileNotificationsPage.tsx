import { Link } from 'react-router';
import { ChevronLeft, Bell, TrendingDown, ShoppingBag, CreditCard, Shield, Tag, Check, Trash2 } from 'lucide-react';
import { useState } from 'react';
import { NOTIFICATIONS, Notification } from '../../data/mockData';

const TYPE_ICON: Record<Notification['type'], { icon: typeof Bell; color: string; bg: string }> = {
  price_drop: { icon: TrendingDown, color: 'text-red-600', bg: 'bg-red-100' },
  order:      { icon: ShoppingBag, color: 'text-blue-600', bg: 'bg-blue-100' },
  payment:    { icon: CreditCard,  color: 'text-green-600', bg: 'bg-green-100' },
  security:   { icon: Shield,      color: 'text-amber-600', bg: 'bg-amber-100' },
  promo:      { icon: Tag,         color: 'text-purple-600', bg: 'bg-purple-100' },
};

export function MobileNotificationsPage() {
  const [notifications, setNotifications] = useState(NOTIFICATIONS);
  const [filter, setFilter] = useState<'all' | 'unread'>('all');

  const unreadCount = notifications.filter(n => !n.read).length;
  const displayed = filter === 'unread' ? notifications.filter(n => !n.read) : notifications;

  const markAllRead = () => setNotifications(prev => prev.map(n => ({ ...n, read: true })));
  const markRead = (id: string) => setNotifications(prev => prev.map(n => n.id === id ? { ...n, read: true } : n));
  const deleteN = (id: string) => setNotifications(prev => prev.filter(n => n.id !== id));

  return (
    <div className="bg-slate-50 min-h-full">
      {/* Header */}
      <div className="bg-white border-b border-slate-100 px-4 py-3">
        <div className="flex items-center gap-3 mb-3">
          <Link to="/mobile/home" className="w-8 h-8 bg-slate-100 rounded-xl flex items-center justify-center">
            <ChevronLeft size={16} className="text-slate-700" />
          </Link>
          <div className="flex items-center gap-2 flex-1">
            <Bell size={16} className="text-slate-700" />
            <h2 className="font-bold text-slate-900">Notifications</h2>
            {unreadCount > 0 && (
              <span className="bg-red-500 text-white text-xs px-2 py-0.5 rounded-full">{unreadCount}</span>
            )}
          </div>
          {unreadCount > 0 && (
            <button onClick={markAllRead} className="text-xs text-blue-600 font-medium flex items-center gap-1">
              <Check size={12} /> Mark all
            </button>
          )}
        </div>

        {/* Filter tabs */}
        <div className="flex gap-2">
          {(['all', 'unread'] as const).map(f => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`px-4 py-1.5 rounded-xl text-xs font-semibold transition-colors capitalize ${filter === f ? 'bg-blue-600 text-white' : 'bg-slate-100 text-slate-600'}`}
            >
              {f} {f === 'unread' && unreadCount > 0 ? `(${unreadCount})` : ''}
            </button>
          ))}
        </div>
      </div>

      <div className="p-4 space-y-2 pb-8">
        {displayed.length === 0 ? (
          <div className="text-center py-16">
            <div className="w-16 h-16 bg-slate-100 rounded-full flex items-center justify-center mx-auto mb-3">
              <Bell size={24} className="text-slate-400" />
            </div>
            <p className="text-slate-500 text-sm font-medium">No notifications</p>
            <p className="text-slate-400 text-xs mt-1">You're all caught up!</p>
          </div>
        ) : (
          displayed.map(n => {
            const { icon: Icon, color, bg } = TYPE_ICON[n.type];
            return (
              <div
                key={n.id}
                className={`bg-white rounded-2xl border overflow-hidden transition-all ${!n.read ? 'border-blue-200' : 'border-slate-100'}`}
              >
                {!n.read && <div className="h-0.5 bg-gradient-to-r from-blue-600 to-blue-400" />}
                <div className="p-4 flex gap-3">
                  <div className={`w-10 h-10 ${bg} rounded-xl flex items-center justify-center flex-shrink-0`}>
                    <Icon size={18} className={color} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-2">
                      <p className={`text-sm font-semibold line-clamp-1 ${!n.read ? 'text-slate-900' : 'text-slate-700'}`}>{n.title}</p>
                      {!n.read && <div className="w-2 h-2 bg-blue-500 rounded-full flex-shrink-0 mt-1" />}
                    </div>
                    <p className="text-xs text-slate-500 mt-0.5 line-clamp-2">{n.message}</p>
                    <div className="flex items-center justify-between mt-2">
                      <p className="text-xs text-slate-400">{n.time}</p>
                      <div className="flex items-center gap-2">
                        {!n.read && (
                          <button onClick={() => markRead(n.id)} className="text-xs text-blue-600 font-medium">Mark read</button>
                        )}
                        <button onClick={() => deleteN(n.id)} className="text-slate-300 hover:text-red-400 transition-colors">
                          <Trash2 size={13} />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
                {/* Action CTA per type */}
                {n.type === 'security' && (
                  <div className="mx-4 mb-3">
                    <Link to="/mobile/fraud-alert" className="block w-full bg-amber-600 text-white py-2 rounded-xl text-xs font-semibold text-center">
                      Review Security Alert →
                    </Link>
                  </div>
                )}
                {n.type === 'price_drop' && (
                  <div className="mx-4 mb-3">
                    <Link to="/mobile/browse" className="block w-full bg-red-600 text-white py-2 rounded-xl text-xs font-semibold text-center">
                      Grab the Deal →
                    </Link>
                  </div>
                )}
              </div>
            );
          })
        )}

        {/* Notification settings */}
        <div className="bg-white rounded-2xl border border-slate-100 p-4 mt-4">
          <h3 className="text-sm font-semibold text-slate-900 mb-3">Notification Preferences</h3>
          <div className="space-y-3">
            {[
              { label: 'Price Drops', sub: 'Alerts when prices fall', enabled: true, icon: '📉' },
              { label: 'Order Updates', sub: 'Shipment & delivery', enabled: true, icon: '📦' },
              { label: 'Payment Alerts', sub: 'EMI & wallet activity', enabled: true, icon: '💳' },
              { label: 'Security Alerts', sub: 'Login & fraud alerts', enabled: true, icon: '🔒' },
              { label: 'Promotions', sub: 'Offers & deals', enabled: false, icon: '🎁' },
            ].map((pref, i) => (
              <div key={i} className="flex items-center gap-3">
                <span className="text-lg">{pref.icon}</span>
                <div className="flex-1">
                  <p className="text-xs font-semibold text-slate-800">{pref.label}</p>
                  <p className="text-xs text-slate-400">{pref.sub}</p>
                </div>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input type="checkbox" defaultChecked={pref.enabled} className="sr-only peer" />
                  <div className="w-9 h-5 bg-slate-200 rounded-full peer peer-checked:bg-blue-600 after:content-[''] after:absolute after:top-0.5 after:left-0.5 after:bg-white after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:after:translate-x-4" />
                </label>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
