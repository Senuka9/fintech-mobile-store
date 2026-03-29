import { useState, useMemo } from 'react';
import { Link } from 'react-router';
import { Calculator, Zap, ChevronRight, TrendingUp, Info } from 'lucide-react';
import { formatPrice, calculateEMI } from '../../data/mockData';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';

export function EMICalculatorPage() {
  const [loanAmount, setLoanAmount] = useState(89999);
  const [downPayment, setDownPayment] = useState(10000);
  const [tenure, setTenure] = useState(12);
  const [interestRate, setInterestRate] = useState(14);
  const [showAmortization, setShowAmortization] = useState(false);

  const principal = loanAmount - downPayment;
  const emiAmount = calculateEMI(principal, interestRate, tenure);
  const totalPayment = emiAmount * tenure + downPayment;
  const totalInterest = totalPayment - loanAmount;

  const amortization = useMemo(() => {
    const schedule = [];
    let balance = principal;
    const r = interestRate / 100 / 12;
    for (let month = 1; month <= tenure; month++) {
      const interestPaid = Math.round(balance * r);
      const principalPaid = emiAmount - interestPaid;
      balance = Math.max(0, balance - principalPaid);
      schedule.push({ month, emi: emiAmount, principal: principalPaid, interest: interestPaid, balance });
    }
    return schedule;
  }, [principal, interestRate, tenure, emiAmount]);

  const chartData = amortization.slice(0, 12).map(row => ({
    month: `M${row.month}`,
    Principal: row.principal,
    Interest: row.interest,
  }));

  const pieData = [
    { name: 'Principal', value: principal, color: '#2563EB' },
    { name: 'Interest', value: totalInterest, color: '#F59E0B' },
    { name: 'Down Payment', value: downPayment, color: '#10B981' },
  ];

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8">
      {/* Header */}
      <nav className="flex items-center gap-1.5 text-sm text-slate-500 mb-6">
        <Link to="/" className="hover:text-slate-700">Home</Link>
        <ChevronRight size={14} />
        <span className="text-slate-900 font-medium">EMI Calculator</span>
      </nav>

      <div className="flex items-center gap-3 mb-8">
        <div className="w-10 h-10 bg-blue-100 rounded-xl flex items-center justify-center">
          <Calculator size={20} className="text-blue-600" />
        </div>
        <div>
          <h1 className="text-2xl font-bold text-slate-900">EMI Calculator</h1>
          <p className="text-slate-500 text-sm">Plan your purchase with flexible EMI options</p>
        </div>
      </div>

      <div className="grid lg:grid-cols-5 gap-8">
        {/* Calculator */}
        <div className="lg:col-span-2 space-y-5">
          <div className="bg-white rounded-2xl border border-slate-100 p-6">
            {/* Product Price */}
            <div className="mb-5">
              <div className="flex justify-between items-center mb-2">
                <label className="text-sm font-medium text-slate-700">Product Price</label>
                <span className="font-semibold text-blue-600">{formatPrice(loanAmount)}</span>
              </div>
              <input
                type="range"
                min={5000}
                max={200000}
                step={1000}
                value={loanAmount}
                onChange={e => { setLoanAmount(Number(e.target.value)); setDownPayment(Math.min(downPayment, Number(e.target.value))); }}
                className="w-full h-2 rounded-full appearance-none cursor-pointer accent-blue-600"
              />
              <div className="flex justify-between text-xs text-slate-400 mt-1">
                <span>₹5,000</span><span>₹2,00,000</span>
              </div>
            </div>

            {/* Down Payment */}
            <div className="mb-5">
              <div className="flex justify-between items-center mb-2">
                <label className="text-sm font-medium text-slate-700">Down Payment</label>
                <span className="font-semibold text-green-600">{formatPrice(downPayment)}</span>
              </div>
              <input
                type="range"
                min={0}
                max={loanAmount}
                step={1000}
                value={downPayment}
                onChange={e => setDownPayment(Number(e.target.value))}
                className="w-full h-2 rounded-full appearance-none cursor-pointer accent-green-600"
              />
              <div className="flex justify-between text-xs text-slate-400 mt-1">
                <span>₹0</span><span>{formatPrice(loanAmount)}</span>
              </div>
            </div>

            {/* Tenure */}
            <div className="mb-5">
              <div className="flex justify-between items-center mb-2">
                <label className="text-sm font-medium text-slate-700">Tenure</label>
                <span className="font-semibold text-purple-600">{tenure} months</span>
              </div>
              <div className="grid grid-cols-6 gap-1.5">
                {[3, 6, 9, 12, 18, 24].map(t => (
                  <button
                    key={t}
                    onClick={() => setTenure(t)}
                    className={`py-2 rounded-lg text-xs font-medium transition-colors ${tenure === t ? 'bg-blue-600 text-white' : 'border border-slate-200 text-slate-600 hover:border-blue-400'}`}
                  >
                    {t}mo
                  </button>
                ))}
              </div>
            </div>

            {/* Interest Rate */}
            <div className="mb-5">
              <div className="flex justify-between items-center mb-2">
                <label className="text-sm font-medium text-slate-700">Interest Rate (p.a.)</label>
                <span className="font-semibold text-amber-600">{interestRate}%</span>
              </div>
              <input
                type="range"
                min={0}
                max={30}
                step={0.5}
                value={interestRate}
                onChange={e => setInterestRate(Number(e.target.value))}
                className="w-full h-2 rounded-full appearance-none cursor-pointer accent-amber-500"
              />
              <div className="flex justify-between text-xs text-slate-400 mt-1">
                <span className="text-green-600">0% (Zero-cost)</span><span>30%</span>
              </div>
            </div>

            {/* Result */}
            <div className="bg-gradient-to-br from-blue-600 to-blue-800 rounded-xl p-5 text-white text-center">
              <p className="text-blue-200 text-sm mb-1">Monthly EMI</p>
              <p className="text-4xl font-bold">{formatPrice(emiAmount)}</p>
              <p className="text-blue-200 text-xs mt-1">for {tenure} months</p>
              <div className="grid grid-cols-3 gap-3 mt-4 text-center">
                <div className="bg-white/10 rounded-lg p-2">
                  <p className="text-xs text-blue-200">Loan Amount</p>
                  <p className="text-sm font-semibold">{formatPrice(principal)}</p>
                </div>
                <div className="bg-white/10 rounded-lg p-2">
                  <p className="text-xs text-blue-200">Total Interest</p>
                  <p className="text-sm font-semibold text-amber-300">{formatPrice(totalInterest)}</p>
                </div>
                <div className="bg-white/10 rounded-lg p-2">
                  <p className="text-xs text-blue-200">Total Amount</p>
                  <p className="text-sm font-semibold">{formatPrice(totalPayment)}</p>
                </div>
              </div>
            </div>

            <Link to="/checkout" className="mt-4 block w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-xl font-medium text-center transition-colors">
              <span className="flex items-center justify-center gap-2"><Zap size={14} /> Apply EMI Plan</span>
            </Link>

            {interestRate === 0 && (
              <div className="mt-3 flex items-start gap-2 text-xs text-green-700 bg-green-50 border border-green-200 p-3 rounded-lg">
                <Info size={13} className="flex-shrink-0 mt-0.5" />
                Zero-cost EMI: No interest charged. Available on select bank cards.
              </div>
            )}
          </div>
        </div>

        {/* Charts & Amortization */}
        <div className="lg:col-span-3 space-y-5">
          {/* Pie */}
          <div className="bg-white rounded-2xl border border-slate-100 p-6">
            <h3 className="font-semibold text-slate-900 mb-4">Payment Breakdown</h3>
            <div className="grid sm:grid-cols-2 gap-6 items-center">
              <div className="h-52">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie data={pieData} cx="50%" cy="50%" innerRadius={55} outerRadius={90} paddingAngle={3} dataKey="value">
                      {pieData.map((entry, i) => <Cell key={i} fill={entry.color} />)}
                    </Pie>
                    <Tooltip formatter={(v: number) => formatPrice(v)} />
                  </PieChart>
                </ResponsiveContainer>
              </div>
              <div className="space-y-3">
                {pieData.map(item => (
                  <div key={item.name} className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <div className="w-3 h-3 rounded-full" style={{ backgroundColor: item.color }} />
                      <span className="text-sm text-slate-600">{item.name}</span>
                    </div>
                    <span className="text-sm font-semibold text-slate-900">{formatPrice(item.value)}</span>
                  </div>
                ))}
                <div className="border-t border-slate-100 pt-2">
                  <div className="flex justify-between text-sm font-bold text-slate-900">
                    <span>Total Payable</span>
                    <span>{formatPrice(totalPayment)}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Bar chart */}
          <div className="bg-white rounded-2xl border border-slate-100 p-6">
            <h3 className="font-semibold text-slate-900 mb-4 flex items-center gap-2">
              <TrendingUp size={16} className="text-blue-600" />
              Monthly Principal vs Interest
            </h3>
            <div className="h-48">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={chartData} barSize={16} barGap={4}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#F1F5F9" vertical={false} />
                  <XAxis dataKey="month" tick={{ fontSize: 11, fill: '#94A3B8' }} axisLine={false} tickLine={false} />
                  <YAxis tick={{ fontSize: 11, fill: '#94A3B8' }} axisLine={false} tickLine={false} tickFormatter={v => `₹${(v / 1000).toFixed(0)}k`} />
                  <Tooltip formatter={(v: number) => formatPrice(v)} />
                  <Bar dataKey="Principal" fill="#2563EB" radius={[3, 3, 0, 0]} />
                  <Bar dataKey="Interest" fill="#F59E0B" radius={[3, 3, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
            <div className="flex items-center gap-4 mt-2 text-xs">
              <span className="flex items-center gap-1.5"><span className="w-3 h-3 rounded bg-blue-600" />Principal</span>
              <span className="flex items-center gap-1.5"><span className="w-3 h-3 rounded bg-amber-500" />Interest</span>
            </div>
          </div>

          {/* Amortization */}
          <div className="bg-white rounded-2xl border border-slate-100 overflow-hidden">
            <button
              onClick={() => setShowAmortization(!showAmortization)}
              className="w-full flex items-center justify-between p-5 hover:bg-slate-50 transition-colors"
            >
              <h3 className="font-semibold text-slate-900">Full Amortization Schedule</h3>
              <span className="text-sm text-blue-600">{showAmortization ? 'Hide' : 'Show'}</span>
            </button>

            {showAmortization && (
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead className="bg-slate-50 border-t border-b border-slate-100">
                    <tr>
                      {['Month', 'EMI', 'Principal', 'Interest', 'Balance'].map(h => (
                        <th key={h} className="px-4 py-3 text-left text-xs font-semibold text-slate-500">{h}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {amortization.map((row, i) => (
                      <tr key={i} className={`border-b border-slate-50 ${i % 2 === 0 ? '' : 'bg-slate-50/50'}`}>
                        <td className="px-4 py-2.5 font-medium text-slate-900">{row.month}</td>
                        <td className="px-4 py-2.5 text-slate-700">{formatPrice(row.emi)}</td>
                        <td className="px-4 py-2.5 text-blue-600">{formatPrice(row.principal)}</td>
                        <td className="px-4 py-2.5 text-amber-600">{formatPrice(row.interest)}</td>
                        <td className="px-4 py-2.5 text-slate-700">{formatPrice(row.balance)}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
