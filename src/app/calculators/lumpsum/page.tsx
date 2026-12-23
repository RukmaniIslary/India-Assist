"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import { IndianRupee, ArrowRight } from "lucide-react";
import AdUnit from "@/components/AdUnit";

export default function LumpsumCalculatorPage() {
  const [principal, setPrincipal] = useState(500000);
  const [rate, setRate] = useState(12);
  const [years, setYears] = useState(10);

  const result = useMemo(() => {
    const r = rate / 100;
    const amount = principal * Math.pow(1 + r, years);
    const returns = amount - principal;
    return { amount, returns };
  }, [principal, rate, years]);

  const fmt = (n: number) =>
    new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 }).format(n);

  const pctInvested = (principal / result.amount) * 100;
  const pctReturns = (result.returns / result.amount) * 100;
  const R = 70, C = 2 * Math.PI * R;
  const s1 = (pctInvested / 100) * C;
  const s2 = (pctReturns / 100) * C;

  return (
    <div className="bg-gray-50 min-h-screen">
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <nav className="text-sm text-gray-500 mb-3">
            <Link href="/" className="hover:text-blue-700">Home</Link>
            <span className="mx-2">/</span>
            <Link href="/calculators" className="hover:text-blue-700">Calculators</Link>
            <span className="mx-2">/</span>
            <span className="text-gray-900 font-medium">Lumpsum Calculator</span>
          </nav>
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-br from-lime-500 to-green-600 rounded-xl flex items-center justify-center">
              <IndianRupee className="w-5 h-5 text-white" />
            </div>
            <div>
              <h1 className="text-2xl sm:text-3xl font-bold text-gray-900">Lumpsum Investment Calculator</h1>
              <p className="text-gray-600 mt-0.5">Estimate returns on a one-time mutual fund investment</p>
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
                  <label className="text-sm font-semibold text-gray-800">Investment Amount</label>
                  <div className="bg-gray-50 border border-gray-200 rounded-lg px-3 py-1.5">
                    <span className="text-xs text-gray-500 mr-1">Rs</span>
                    <input type="text" value={principal.toLocaleString("en-IN")} onChange={(e) => { const v = Number(e.target.value.replace(/,/g, "")); if (!isNaN(v)) setPrincipal(v); }} className="w-28 text-right text-sm font-semibold text-gray-900 bg-transparent focus:outline-none" />
                  </div>
                </div>
                <input type="range" min={5000} max={50000000} step={5000} value={principal} onChange={(e) => setPrincipal(Number(e.target.value))} className="w-full bg-lime-100" />
                <div className="flex justify-between text-xs text-gray-400 mt-1"><span>5K</span><span>5 Cr</span></div>
              </div>

              <div>
                <div className="flex items-center justify-between mb-3">
                  <label className="text-sm font-semibold text-gray-800">Expected Return (p.a.)</label>
                  <div className="bg-gray-50 border border-gray-200 rounded-lg px-3 py-1.5">
                    <input type="number" value={rate} step={0.5} min={1} max={30} onChange={(e) => setRate(Number(e.target.value))} className="w-14 text-right text-sm font-semibold text-gray-900 bg-transparent focus:outline-none" />
                    <span className="text-xs text-gray-500 ml-1">%</span>
                  </div>
                </div>
                <input type="range" min={1} max={30} step={0.5} value={rate} onChange={(e) => setRate(Number(e.target.value))} className="w-full bg-blue-100" />
                <div className="flex justify-between text-xs text-gray-400 mt-1"><span>1%</span><span>30%</span></div>
              </div>

              <div>
                <div className="flex items-center justify-between mb-3">
                  <label className="text-sm font-semibold text-gray-800">Investment Period</label>
                  <div className="bg-gray-50 border border-gray-200 rounded-lg px-3 py-1.5">
                    <input type="number" value={years} min={1} max={40} onChange={(e) => setYears(Number(e.target.value))} className="w-10 text-right text-sm font-semibold text-gray-900 bg-transparent focus:outline-none" />
                    <span className="text-xs text-gray-500 ml-1">Yrs</span>
                  </div>
                </div>
                <input type="range" min={1} max={40} step={1} value={years} onChange={(e) => setYears(Number(e.target.value))} className="w-full bg-green-100" />
                <div className="flex justify-between text-xs text-gray-400 mt-1"><span>1 Yr</span><span>40 Yrs</span></div>
              </div>
            </div>
            <div className="bg-gradient-to-r from-lime-600 to-green-700 px-6 sm:px-8 py-6">
              <p className="text-lime-100 text-xs font-medium uppercase tracking-wider">Future Value</p>
              <p className="text-white text-3xl sm:text-4xl font-bold mt-1">{fmt(result.amount)}</p>
              <p className="text-lime-100 text-sm mt-1">{fmt(principal)} invested for {years} years at {rate}% return</p>
            </div>
          </div>

          <div className="lg:col-span-2 space-y-5">
            <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-6">
              <h3 className="text-sm font-semibold text-gray-800 mb-4">Investment Breakup</h3>
              <div className="flex justify-center mb-5">
                <div className="relative">
                  <svg width="180" height="180" viewBox="0 0 180 180" className="-rotate-90">
                    <circle cx="90" cy="90" r={R} fill="none" stroke="#f1f5f9" strokeWidth="20" />
                    <circle cx="90" cy="90" r={R} fill="none" stroke="#65a30d" strokeWidth="20" strokeDasharray={`${s1} ${C}`} strokeLinecap="round" className="transition-all duration-500" />
                    <circle cx="90" cy="90" r={R} fill="none" stroke="#10b981" strokeWidth="20" strokeDasharray={`${s2} ${C}`} strokeDashoffset={`-${s1}`} strokeLinecap="round" className="transition-all duration-500" />
                  </svg>
                  <div className="absolute inset-0 flex flex-col items-center justify-center">
                    <p className="text-xs text-gray-500">Future Value</p>
                    <p className="text-base font-bold text-gray-900">{fmt(result.amount)}</p>
                  </div>
                </div>
              </div>
              <div className="space-y-3">
                <div className="flex items-center justify-between p-3 bg-lime-50 rounded-lg"><div className="flex items-center gap-2"><div className="w-3 h-3 bg-lime-600 rounded-full"></div><span className="text-sm text-gray-700">Invested</span></div><span className="text-sm font-bold">{fmt(principal)}</span></div>
                <div className="flex items-center justify-between p-3 bg-emerald-50 rounded-lg"><div className="flex items-center gap-2"><div className="w-3 h-3 bg-emerald-500 rounded-full"></div><span className="text-sm text-gray-700">Est. Returns</span></div><span className="text-sm font-bold">{fmt(result.returns)}</span></div>
                <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg border border-gray-100"><div className="flex items-center gap-2"><div className="w-3 h-3 bg-gray-800 rounded-full"></div><span className="text-sm font-medium text-gray-800">Future Value</span></div><span className="text-sm font-bold">{fmt(result.amount)}</span></div>
              </div>
            </div>
            <AdUnit />
            <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-6">
              <h3 className="text-sm font-semibold text-gray-800 mb-3">Compare With</h3>
              <div className="space-y-2">
                {[{ label: "SIP Calculator", href: "/calculators/sip" }, { label: "PPF Calculator", href: "/calculators/ppf" }, { label: "FD Calculator", href: "/calculators/fd" }, { label: "NPS Calculator", href: "/calculators/nps" }].map(l => (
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
            <h2 className="text-xl font-bold text-gray-900">What is a Lumpsum Investment?</h2>
            <p className="text-gray-700 leading-relaxed">A lumpsum investment means investing a one-time large amount in a mutual fund or other investment vehicle, as opposed to investing through regular SIP installments. It is best suited for investors who have a windfall — such as a bonus, matured FD proceeds, inheritance, or sale of an asset — and want to put that money to work immediately.</p>
            <AdUnit />
            <h2 className="text-xl font-bold text-gray-900">When Lumpsum Works Better Than SIP</h2>
            <ul className="space-y-2 text-gray-700">
              <li className="flex items-start gap-2"><span className="w-1.5 h-1.5 bg-green-600 rounded-full mt-2 flex-shrink-0"></span><span>When markets have just corrected significantly (buy at lower prices for better long-term returns)</span></li>
              <li className="flex items-start gap-2"><span className="w-1.5 h-1.5 bg-green-600 rounded-full mt-2 flex-shrink-0"></span><span>For debt mutual funds where market timing is less critical</span></li>
              <li className="flex items-start gap-2"><span className="w-1.5 h-1.5 bg-green-600 rounded-full mt-2 flex-shrink-0"></span><span>When you have a large sum available immediately and a long investment horizon</span></li>
            </ul>
            <p className="text-gray-600 text-sm bg-amber-50 border border-amber-200 rounded-lg p-4">Note: Mutual fund returns are market-linked and not guaranteed. Historical returns do not guarantee future performance. This calculator is for estimation purposes only.</p>
          </div>
        </div>
      </div>
    </div>
  );
}
