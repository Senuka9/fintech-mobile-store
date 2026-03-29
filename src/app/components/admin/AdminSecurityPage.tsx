import { Shield, AlertTriangle, Lock, Eye, UserX, RefreshCw, Activity, Monitor } from 'lucide-react';
import { SECURITY_EVENTS } from '../../data/mockData';

export function AdminSecurityPage() {
  const activeSessions = [
    { user: 'aryan.mehta@email.com', device: 'Chrome 122 · Windows', location: 'Mumbai, IN', ip: '103.21.58.44', lastActive: '2 min ago', status: 'active' },
    { user: 'priya.sharma@email.com', device: 'Safari 17 · iPhone 15', location: 'Delhi, IN', ip: '49.32.211.18', lastActive: '14 min ago', status: 'active' },
    { user: 'ravi.kumar@email.com', device: 'Chrome 121 · Android', location: 'Bangalore, IN', ip: '192.168.104.12', lastActive: '1 hr ago', status: 'suspicious' },
    { user: 'neha.joshi@email.com', device: 'Firefox 123 · macOS', location: 'Hyderabad, IN', ip: '117.99.42.81', lastActive: '3 hr ago', status: 'active' },
  ];

  const severityConfig: Record<string, { bg: string; text: string; border: string; icon: string }> = {
    high: { bg: 'bg-red-50', text: 'text-red-700', border: 'border-red-200', icon: '🔴' },
    medium: { bg: 'bg-amber-50', text: 'text-amber-700', border: 'border-amber-200', icon: '🟡' },
    low: { bg: 'bg-blue-50', text: 'text-blue-700', border: 'border-blue-200', icon: '🔵' },
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-bold text-slate-900">Security Monitoring</h1>
          <p className="text-slate-500 text-sm mt-0.5">Real-time session and fraud activity monitoring</p>
        </div>
        <div className="flex items-center gap-2">
          <button className="flex items-center gap-1.5 px-3 py-2 border border-slate-200 rounded-lg text-sm text-slate-600 hover:bg-slate-50 transition-colors bg-white">
            <RefreshCw size={13} /> Refresh
          </button>
          <div className="flex items-center gap-2 bg-green-50 border border-green-200 px-3 py-1.5 rounded-lg">
            <Activity size={14} className="text-green-600" />
            <span className="text-sm text-green-700 font-medium">Monitoring Active</span>
          </div>
        </div>
      </div>

      {/* High severity alerts */}
      {SECURITY_EVENTS.filter(e => e.severity === 'high').length > 0 && (
        <div className="bg-red-50 border-2 border-red-300 rounded-2xl p-5">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 bg-red-100 rounded-xl flex items-center justify-center">
              <AlertTriangle size={20} className="text-red-600" />
            </div>
            <div>
              <p className="font-semibold text-red-800">Critical Security Alerts</p>
              <p className="text-xs text-red-600">{SECURITY_EVENTS.filter(e => e.severity === 'high').length} high-severity events require immediate action</p>
            </div>
          </div>
          <div className="space-y-3">
            {SECURITY_EVENTS.filter(e => e.severity === 'high').map(event => (
              <div key={event.id} className="bg-white rounded-xl p-4 border border-red-200">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-xs font-bold text-red-600 uppercase tracking-wider">{event.type.replace(/_/g, ' ')}</span>
                      <span className="text-xs text-slate-400">{event.time}</span>
                    </div>
                    <p className="text-sm font-medium text-slate-900">{event.user}</p>
                    <p className="text-xs text-slate-600 mt-0.5">{event.description}</p>
                    <p className="text-xs text-slate-400 mt-0.5">📍 {event.location}</p>
                  </div>
                  <div className="flex gap-2 ml-4">
                    <button className="px-2 py-1 bg-red-100 text-red-700 rounded-lg text-xs font-medium hover:bg-red-200 transition-colors flex items-center gap-1">
                      <Lock size={11} /> Lock Account
                    </button>
                    <button className="px-2 py-1 bg-slate-100 text-slate-700 rounded-lg text-xs font-medium hover:bg-slate-200 transition-colors flex items-center gap-1">
                      <Eye size={11} /> Investigate
                    </button>
                  </div>
                </div>
                <div className="mt-2 flex items-center gap-1.5 text-xs text-red-600">
                  <span className="font-medium">Action Taken:</span>
                  <span>{event.action}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* All events */}
      <div className="bg-white rounded-xl border border-slate-100 overflow-hidden">
        <div className="p-5 border-b border-slate-100 flex items-center justify-between">
          <h3 className="font-semibold text-slate-900">Security Event Log</h3>
          <span className="text-xs text-slate-400">Last 24 hours</span>
        </div>
        <div className="divide-y divide-slate-50">
          {SECURITY_EVENTS.map(event => {
            const cfg = severityConfig[event.severity];
            return (
              <div key={event.id} className="p-4 hover:bg-slate-50/50 transition-colors">
                <div className="flex items-start gap-3">
                  <div className={`mt-0.5 w-7 h-7 rounded-lg flex items-center justify-center flex-shrink-0 ${cfg.bg}`}>
                    <span className="text-sm">{cfg.icon}</span>
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center justify-between mb-0.5">
                      <span className={`text-xs font-semibold uppercase tracking-wider ${cfg.text}`}>{event.type.replace(/_/g, ' ')}</span>
                      <span className="text-xs text-slate-400">{event.time}</span>
                    </div>
                    <p className="text-sm font-medium text-slate-900">{event.user}</p>
                    <p className="text-xs text-slate-600 mt-0.5">{event.description}</p>
                    <div className="flex items-center justify-between mt-2">
                      <span className="text-xs text-slate-400">📍 {event.location}</span>
                      <span className={`text-xs px-2 py-0.5 rounded-full border font-medium ${cfg.bg} ${cfg.text} ${cfg.border}`}>
                        {event.action}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Active sessions */}
      <div className="bg-white rounded-xl border border-slate-100 overflow-hidden">
        <div className="p-5 border-b border-slate-100 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Monitor size={16} className="text-slate-700" />
            <h3 className="font-semibold text-slate-900">Active User Sessions</h3>
          </div>
          <span className="text-xs bg-blue-50 text-blue-700 border border-blue-200 px-2 py-0.5 rounded-full">
            {activeSessions.length} online
          </span>
        </div>
        <div className="divide-y divide-slate-50">
          {activeSessions.map((session, i) => (
            <div key={i} className={`p-4 flex items-center justify-between ${session.status === 'suspicious' ? 'bg-red-50/40' : ''}`}>
              <div className="flex items-center gap-3">
                <div className={`w-2.5 h-2.5 rounded-full ${session.status === 'suspicious' ? 'bg-red-500 animate-pulse' : 'bg-green-500'}`} />
                <div>
                  <p className="text-sm font-medium text-slate-900">{session.user}</p>
                  <p className="text-xs text-slate-500 mt-0.5">{session.device} · {session.ip}</p>
                  <p className="text-xs text-slate-400">📍 {session.location} · Last: {session.lastActive}</p>
                </div>
              </div>
              <div className="flex gap-2">
                {session.status === 'suspicious' && (
                  <button className="text-xs px-2 py-1 bg-red-100 text-red-700 rounded-lg hover:bg-red-200 transition-colors font-medium flex items-center gap-1">
                    <AlertTriangle size={10} /> Flag
                  </button>
                )}
                <button className="text-xs px-2 py-1 border border-slate-200 text-slate-600 rounded-lg hover:bg-slate-50 transition-colors flex items-center gap-1">
                  <UserX size={10} /> Terminate
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Security metrics */}
      <div className="grid grid-cols-4 gap-4">
        {[
          { label: 'Login Attempts (24h)', value: '1,284', good: true },
          { label: 'Failed Logins', value: '47', good: false },
          { label: 'OTP Verifications', value: '812', good: true },
          { label: 'Blocked IPs', value: '3', good: false },
        ].map(m => (
          <div key={m.label} className={`rounded-xl border p-4 text-center ${m.good ? 'bg-green-50 border-green-200' : 'bg-red-50 border-red-200'}`}>
            <p className={`text-2xl font-bold ${m.good ? 'text-green-700' : 'text-red-700'}`}>{m.value}</p>
            <p className="text-xs text-slate-600 mt-1">{m.label}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
