import { Link } from 'react-router';
import { Shield, AlertTriangle, ChevronLeft, Lock, LogOut, Eye, MapPin, Clock, Smartphone, X, CheckCircle2 } from 'lucide-react';
import { useState } from 'react';
import { SECURITY_EVENTS } from '../../data/mockData';

const SEVERITY_STYLES = {
  high:   { badge: 'bg-red-100 text-red-700 border-red-200',   dot: 'bg-red-500',   card: 'border-l-4 border-l-red-500'   },
  medium: { badge: 'bg-amber-100 text-amber-700 border-amber-200', dot: 'bg-amber-500', card: 'border-l-4 border-l-amber-500' },
  low:    { badge: 'bg-blue-100 text-blue-700 border-blue-200',  dot: 'bg-blue-500',  card: 'border-l-4 border-l-blue-500'  },
};

export function MobileFraudAlertPage() {
  const [dismissed, setDismissed] = useState<string[]>([]);
  const [secured, setSecured] = useState(false);
  const [showLogoutConfirm, setShowLogoutConfirm] = useState(false);

  const activeEvents = SECURITY_EVENTS.filter(e => !dismissed.includes(e.id));
  const highCount = activeEvents.filter(e => e.severity === 'high').length;

  return (
    <div className="bg-slate-50 min-h-full">
      {/* Header */}
      <div className={`px-4 pt-3 pb-6 ${highCount > 0 ? 'bg-gradient-to-br from-red-900 to-slate-900' : 'bg-gradient-to-br from-slate-900 to-blue-900'}`}>
        <div className="flex items-center gap-3 mb-4">
          <Link to="/mobile/home" className="w-8 h-8 bg-white/10 rounded-xl flex items-center justify-center">
            <ChevronLeft size={16} className="text-white" />
          </Link>
          <div className="flex items-center gap-2 flex-1">
            <Shield size={16} className={highCount > 0 ? 'text-red-400' : 'text-green-400'} />
            <h2 className="text-white font-bold">Security Center</h2>
          </div>
        </div>

        {/* Status */}
        {secured ? (
          <div className="bg-green-500/20 border border-green-400/30 rounded-2xl p-4 text-center">
            <CheckCircle2 size={32} className="text-green-400 mx-auto mb-2" />
            <p className="text-green-300 font-bold">Account Secured</p>
            <p className="text-green-400 text-xs mt-1">All sessions terminated & password updated</p>
          </div>
        ) : (
          <div className={`${highCount > 0 ? 'bg-red-500/20 border-red-400/30' : 'bg-white/10 border-white/20'} border rounded-2xl p-4`}>
            <div className="flex items-start gap-3">
              <div className={`w-10 h-10 ${highCount > 0 ? 'bg-red-500/30' : 'bg-green-500/20'} rounded-xl flex items-center justify-center`}>
                {highCount > 0
                  ? <AlertTriangle size={20} className="text-red-300" />
                  : <CheckCircle2 size={20} className="text-green-400" />}
              </div>
              <div className="flex-1">
                <p className="text-white font-bold text-sm">
                  {highCount > 0 ? `${highCount} High-Risk Alert${highCount > 1 ? 's' : ''} Detected` : 'All Systems Secure'}
                </p>
                <p className={`text-xs mt-0.5 ${highCount > 0 ? 'text-red-300' : 'text-green-300'}`}>
                  {highCount > 0 ? 'Immediate action recommended' : 'No suspicious activity found'}
                </p>
              </div>
              {highCount > 0 && (
                <span className="bg-red-500 text-white text-xs font-bold px-2 py-1 rounded-lg">{activeEvents.length}</span>
              )}
            </div>

            {highCount > 0 && (
              <div className="flex gap-2 mt-3">
                <button
                  onClick={() => setSecured(true)}
                  className="flex-1 bg-red-600 text-white py-2.5 rounded-xl text-xs font-bold flex items-center justify-center gap-1.5"
                >
                  <Lock size={13} /> Secure Account
                </button>
                <button
                  onClick={() => setShowLogoutConfirm(true)}
                  className="flex-1 bg-white/10 text-white py-2.5 rounded-xl text-xs font-bold flex items-center justify-center gap-1.5"
                >
                  <LogOut size={13} /> Logout All
                </button>
              </div>
            )}
          </div>
        )}
      </div>

      {/* Logout confirm modal */}
      {showLogoutConfirm && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-end">
          <div className="bg-white w-full rounded-t-3xl p-6">
            <h3 className="font-bold text-slate-900 text-center mb-2">Logout All Devices?</h3>
            <p className="text-xs text-slate-500 text-center mb-5">This will terminate all active sessions. You'll need to log in again on each device.</p>
            <div className="flex gap-3">
              <button onClick={() => { setShowLogoutConfirm(false); setSecured(true); }} className="flex-1 bg-red-600 text-white py-3.5 rounded-2xl font-bold text-sm">
                Yes, Logout All
              </button>
              <button onClick={() => setShowLogoutConfirm(false)} className="flex-1 bg-slate-100 text-slate-700 py-3.5 rounded-2xl font-bold text-sm">
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}

      <div className="px-4 -mt-3 space-y-4 pb-8">
        {/* Security events */}
        <div className="space-y-3">
          {activeEvents.map(event => {
            const sev = SEVERITY_STYLES[event.severity as keyof typeof SEVERITY_STYLES];
            return (
              <div key={event.id} className={`bg-white rounded-2xl ${sev.card} overflow-hidden`}>
                <div className="p-4">
                  <div className="flex items-start gap-3">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <span className={`text-xs font-bold px-2 py-0.5 rounded-full border capitalize ${sev.badge}`}>
                          {event.severity}
                        </span>
                        <span className="text-xs text-slate-400 capitalize">{event.type.replace('_', ' ')}</span>
                      </div>
                      <p className="text-sm font-semibold text-slate-900">{event.description}</p>
                    </div>
                    <button onClick={() => setDismissed(prev => [...prev, event.id])} className="text-slate-300 hover:text-slate-500">
                      <X size={16} />
                    </button>
                  </div>

                  <div className="mt-3 space-y-1.5">
                    <div className="flex items-center gap-2 text-xs text-slate-500">
                      <Eye size={11} /> {event.user}
                    </div>
                    <div className="flex items-center gap-2 text-xs text-slate-500">
                      <MapPin size={11} /> {event.location}
                    </div>
                    <div className="flex items-center gap-2 text-xs text-slate-500">
                      <Clock size={11} /> {event.time}
                    </div>
                    <div className="flex items-center gap-2 text-xs text-slate-500">
                      <Smartphone size={11} /> Action: {event.action}
                    </div>
                  </div>

                  {event.severity === 'high' && (
                    <div className="flex gap-2 mt-3">
                      <button onClick={() => setSecured(true)} className="flex-1 bg-red-600 text-white py-2 rounded-xl text-xs font-bold">
                        Block & Secure
                      </button>
                      <button onClick={() => setDismissed(prev => [...prev, event.id])} className="flex-1 border border-slate-200 text-slate-600 py-2 rounded-xl text-xs font-medium">
                        It was me
                      </button>
                    </div>
                  )}
                </div>
              </div>
            );
          })}

          {activeEvents.length === 0 && (
            <div className="bg-white rounded-2xl border border-slate-100 p-8 text-center">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-3">
                <Shield size={28} className="text-green-600" />
              </div>
              <p className="font-semibold text-slate-900">No Active Alerts</p>
              <p className="text-xs text-slate-500 mt-1">All security events cleared</p>
            </div>
          )}
        </div>

        {/* Security tips */}
        <div className="bg-white rounded-2xl border border-slate-100 p-4">
          <h3 className="text-sm font-semibold text-slate-900 mb-3 flex items-center gap-2">
            <Shield size={14} className="text-blue-600" /> Security Tips
          </h3>
          <div className="space-y-3">
            {[
              { tip: 'Never share your OTP with anyone, even support agents.', icon: '🔐' },
              { tip: 'Enable biometric lock for faster, safer login.', icon: '👆' },
              { tip: 'Review active sessions monthly under Account Settings.', icon: '📱' },
              { tip: 'Use unique passwords and enable 2-factor authentication.', icon: '🛡️' },
            ].map((t, i) => (
              <div key={i} className="flex items-start gap-2.5">
                <span className="text-base">{t.icon}</span>
                <p className="text-xs text-slate-600 leading-relaxed">{t.tip}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Quick security actions */}
        <div className="bg-white rounded-2xl border border-slate-100 p-4">
          <h3 className="text-sm font-semibold text-slate-900 mb-3">Quick Actions</h3>
          <div className="grid grid-cols-2 gap-2">
            {[
              { label: 'Change Password', icon: '🔑', action: () => {} },
              { label: 'Active Sessions', icon: '📱', action: () => {} },
              { label: 'Login History', icon: '📋', action: () => {} },
              { label: 'Block Account', icon: '🚫', action: () => {} },
            ].map((a, i) => (
              <button key={i} onClick={a.action} className="flex items-center gap-2 p-3 bg-slate-50 rounded-xl border border-slate-100 hover:border-blue-200 transition-colors">
                <span className="text-base">{a.icon}</span>
                <span className="text-xs font-medium text-slate-700">{a.label}</span>
              </button>
            ))}
          </div>
        </div>

        <Link to="/mobile/home" className="block w-full bg-slate-900 text-white py-4 rounded-2xl font-bold text-center text-sm">
          Back to Home
        </Link>
      </div>
    </div>
  );
}
