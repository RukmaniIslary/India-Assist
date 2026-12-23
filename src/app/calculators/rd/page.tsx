"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import { PiggyBank, ArrowRight } from "lucide-react";
import AdUnit from "@/components/AdUnit";

export default function RDCalculatorPage() {
  const [monthly, setMonthly] = useState(5000);
  const [rate, setRate] = useState(6.9);
  const [months, setMonths] = useState(24);

  const result = useMemo(() => {
    const r = rate / 400; // quarterly compounding: r = rate / (4 * 100)
    const n = months / 3;
    // RD maturity formula with quarterly compounding
    let maturity = 0;
    for (let i = 0; i < n; i++) {
      maturity += monthly * 3 * Math.pow(1 + r, n - i);
    }
    const invested = monthly * months;
    const interest = maturity - invested;
    return { maturity, invested, interest };
  }, [monthly, rate, months]);

  const fmt = (n: number) =>
    new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 }).format(n);

  const pctInvested = (result.invested / result.maturity) * 100;
  const pctInterest = (result.interest / result.maturity) * 100;
  const R = 70, C = 2 * Math.PI * R;
  const s1 = (pctInvested / 100) * C;
  const s2 = (pctInterest / 100) * C;

  return (
    <div className="bg-gray-50 min-h-screen">
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <nav className="text-sm text-gray-500 mb-3">
            <Link href="/" className="hover:text-blue-700">Home</Link>
            <span className="mx-2">/</span>
            <Link href="/calculators" className="hover:text-blue-700">Calculators</Link>
            <span className="mx-2">/</span>
            <span className="text-gray-900 font-medium">RD Calculator</span>
          </nav>
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-br from-fuchsia-500 to-pink-600 rounded-xl flex items-center justify-center">
              <PiggyBank className="w-5 h-5 text-white" />
            </div>
            <div>
              <h1 className="text-2xl sm:text-3xl font-bold text-gray-900">RD Calculator</h1>
              <p className="text-gray-600 mt-0.5">Calculate Recurring Deposit maturity amount and interest earned</p>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid lg:grid-cols-5 gap-6">
          <div className="lg:col-span-3 bg-white rounded-2xl border border-gray-200 shadow-sm overflow-hidden">
            <div className="p-6 sm:p-8 space-y-7">
              <div>
                <div className="flex items-center justify-between mb-3">
                  <label className="text-sm font-semibold text-gray-800">Monthly Deposit</label>
                  <div className="bg-gray-50 border border-gray-200 rounded-lg px-3 py-1.5">
                    <span className="text-xs text-gray-500 mr-1">Rs</span>
                    <input type="text" value={monthly.toLocaleString("en-IN")} onChange={(e) => { const v = Number(e.target.value.replace(/,/g, "")); if (!isNaN(v)) setMonthly(v); }} className="w-24 text-right text-sm font-semibold text-gray-900 bg-transparent focus:outline-none" />
                  </div>
                </div>
                <input type="range" min={500} max={200000} step={500} value={monthly} onChange={(e) => setMonthly(Number(e.target.value))} className="w-full bg-fuchsia-100" />
                <div className="flex justify-between text-xs text-gray-400 mt-1"><span>500</span><span>2L</span></div>
              </div>

              <div>
                <div className="flex items-center justify-between mb-3">
                  <label className="text-sm font-semibold text-gray-800">Interest Rate (p.a.)</label>
                  <div className="bg-gray-50 border border-gray-200 rounded-lg px-3 py-1.5">
                    <input type="number" value={rate} step={0.1} min={1} max={10} onChange={(e) => setRate(Number(e.target.value))} className="w-14 text-right text-sm font-semibold text-gray-900 bg-transparent focus:outline-none" />
                    <span className="text-xs text-gray-500 ml-1">%</span>
                  </div>
                </div>
                <input type="range" min={1} max={10} step={0.1} value={rate} onChange={(e) => setRate(Number(e.target.value))} className="w-full bg-pink-100" />
                <div className="flex justify-between text-xs text-gray-400 mt-1"><span>1%</span><span>10%</span></div>
              </div>

              <div>
                <div className="flex items-center justify-between mb-3">
                  <label className="text-sm font-semibold text-gray-800">Tenure</label>
                  <div className="bg-gray-50 border border-gray-200 rounded-lg px-3 py-1.5">
                    <input type="number" value={months} min={6} max={120} onChange={(e) => setMonths(Number(e.target.value))} className="w-14 text-right text-sm font-semibold text-gray-900 bg-transparent focus:outline-none" />
                    <span className="text-xs text-gray-500 ml-1">Months</span>
                  </div>
                </div>
                <input type="range" min={6} max={120} step={6} value={months} onChange={(e) => setMonths(Number(e.target.value))} className="w-full bg-violet-100" />
                <div className="flex justify-between text-xs text-gray-400 mt-1"><span>6M</span><span>120M (10 Yr)</span></div>
              </div>
            </div>
            <div className="bg-gradient-to-r from-fuchsia-600 to-pink-700 px-6 sm:px-8 py-6">
              <p className="text-fuchsia-100 text-xs font-medium uppercase tracking-wider">Maturity Amount</p>
              <p className="text-white text-3xl sm:text-4xl font-bold mt-1">{fmt(result.maturity)}</p>
              <p className="text-fuchsia-100 text-sm mt-1">{fmt(monthly)}/month for {months} months at {rate}%</p>
            </div>
          </div>

          <div className="lg:col-span-2 space-y-5">
            <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-6">
              <h3 className="text-sm font-semibold text-gray-800 mb-4">RD Breakup</h3>
              <div className="flex justify-center mb-5">
                <div className="relative">
                  <svg width="180" height="180" viewBox="0 0 180 180" className="-rotate-90">
                    <circle cx="90" cy="90" r={R} fill="none" stroke="#f1f5f9" strokeWidth="20" />
                    <circle cx="90" cy="90" r={R} fill="none" stroke="#c026d3" strokeWidth="20" strokeDasharray={`${s1} ${C}`} strokeLinecap="round" className="transition-all duration-500" />
                    <circle cx="90" cy="90" r={R} fill="none" stroke="#f97316" strokeWidth="20" strokeDasharray={`${s2} ${C}`} strokeDashoffset={`-${s1}`} strokeLinecap="round" className="transition-all duration-500" />
                  </svg>
                  <div className="absolute inset-0 flex flex-col items-center justify-center">
                    <p className="text-xs text-gray-500">Maturity</p>
                    <p className="text-base font-bold text-gray-900">{fmt(result.maturity)}</p>
                  </div>
                </div>
              </div>
              <div className="space-y-3">
                <div className="flex items-center justify-between p-3 bg-fuchsia-50 rounded-lg"><div className="flex items-center gap-2"><div className="w-3 h-3 bg-fuchsia-600 rounded-full"></div><span className="text-sm text-gray-700">Total Deposited</span></div><span className="text-sm font-bold">{fmt(result.invested)}</span></div>
                <div className="flex items-center justify-between p-3 bg-orange-50 rounded-lg"><div className="flex items-center gap-2"><div className="w-3 h-3 bg-orange-500 rounded-full"></div><span className="text-sm text-gray-700">Interest Earned</span></div><span className="text-sm font-bold">{fmt(result.interest)}</span></div>
                <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg border border-gray-100"><div className="flex items-center gap-2"><div className="w-3 h-3 bg-gray-800 rounded-full"></div><span className="text-sm font-medium text-gray-800">Maturity Amount</span></div><span className="text-sm font-bold">{fmt(result.maturity)}</span></div>
              </div>
            </div>
            <AdUnit />
            <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-6">
              <h3 className="text-sm font-semibold text-gray-800 mb-3">More Calculators</h3>
              <div className="space-y-2">
                {[{ label: "FD Calculator", href: "/calculators/fd" }, { label: "PPF Calculator", href: "/calculators/ppf" }, { label: "SIP Calculator", href: "/calculators/sip" }, { label: "Lumpsum Calculator", href: "/calculators/lumpsum" }].map(l => (
                  <Link key={l.href} href={l.href} className="flex items-center justify-between p-2.5 rounded-lg hover:bg-gray-50 transition-colors group">
                    <span className="text-sm text-gray-700 group-hover:text-blue-700">{l.label}</span>
                    <ArrowRight className="w-4 h-4 text-gray-400" />
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="mt-10 max-w-4xl">
          <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-6 sm:p-8 space-y-5">
            <h2 className="text-xl font-bold text-gray-900">What is a Recurring Deposit?</h2>
            <p className="text-gray-700 leading-relaxed">A Recurring Deposit (RD) is a savings scheme offered by banks and post offices where you deposit a fixed amount every month for a fixed period and earn interest at a predetermined rate. It is ideal for building a savings habit with modest monthly contributions while earning better returns than a savings account.</p>
            <AdUnit />
            <h2 className="text-xl font-bold text-gray-900">RD vs FD</h2>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead><tr className="border-b border-gray-200"><th className="text-left py-3 px-3 font-semibold">Feature</th><th className="text-left py-3 px-3 font-semibold">RD</th><th className="text-left py-3 px-3 font-semibold">FD</th></tr></thead>
                <tbody className="divide-y divide-gray-100">
                  <tr><td className="py-3 px-3 text-gray-700">Investment</td><td className="py-3 px-3">Monthly installments</td><td className="py-3 px-3">One-time lump sum</td></tr>
                  <tr><td className="py-3 px-3 text-gray-700">Min deposit</td><td className="py-3 px-3">Rs 100/month</td><td className="py-3 px-3">Rs 1,000</td></tr>
                  <tr><td className="py-3 px-3 text-gray-700">Interest rate</td><td className="py-3 px-3">Same as FD (slightly lower)</td><td className="py-3 px-3">Fixed at booking</td></tr>
                  <tr><td className="py-3 px-3 text-gray-700">Flexibility</td><td className="py-3 px-3">Monthly commitment</td><td className="py-3 px-3">Fully flexible one-time</td></tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
