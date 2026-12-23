"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import { TrendingUp, ArrowRight } from "lucide-react";
import AdUnit from "@/components/AdUnit";

export default function CompoundInterestPage() {
  const [principal, setPrincipal] = useState(100000);
  const [rate, setRate] = useState(8.0);
  const [years, setYears] = useState(5);
  const [frequency, setFrequency] = useState(4);

  const result = useMemo(() => {
    const n = frequency;
    const t = years;
    const r = rate / 100;
    const amount = principal * Math.pow(1 + r / n, n * t);
    const interest = amount - principal;
    return { amount, interest };
  }, [principal, rate, years, frequency]);

  const fmt = (n: number) =>
    new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 }).format(n);

  return (
    <div className="bg-gray-50 min-h-screen">
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <nav className="text-sm text-gray-500 mb-3">
            <Link href="/" className="hover:text-blue-700">Home</Link>
            <span className="mx-2">/</span>
            <Link href="/calculators" className="hover:text-blue-700">Calculators</Link>
            <span className="mx-2">/</span>
            <span className="text-gray-900 font-medium">Compound Interest Calculator</span>
          </nav>
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-br from-sky-500 to-cyan-600 rounded-xl flex items-center justify-center">
              <TrendingUp className="w-5 h-5 text-white" />
            </div>
            <div>
              <h1 className="text-2xl sm:text-3xl font-bold text-gray-900">Compound Interest Calculator</h1>
              <p className="text-gray-600 mt-0.5">Calculate compound interest with different compounding frequencies</p>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid md:grid-cols-2 gap-6">
          <div className="bg-white rounded-2xl border border-gray-200 shadow-sm overflow-hidden">
            <div className="p-6 sm:p-8 space-y-7">
              <div>
                <div className="flex items-center justify-between mb-3">
                  <label className="text-sm font-semibold text-gray-800">Principal Amount (P)</label>
                  <div className="bg-gray-50 border border-gray-200 rounded-lg px-3 py-1.5">
                    <span className="text-xs text-gray-500 mr-1">Rs</span>
                    <input type="text" value={principal.toLocaleString("en-IN")} onChange={(e) => { const v = Number(e.target.value.replace(/,/g, "")); if (!isNaN(v)) setPrincipal(v); }} className="w-28 text-right text-sm font-semibold text-gray-900 bg-transparent focus:outline-none" />
                  </div>
                </div>
                <input type="range" min={1000} max={10000000} step={1000} value={principal} onChange={(e) => setPrincipal(Number(e.target.value))} className="w-full bg-sky-100" />
                <div className="flex justify-between text-xs text-gray-400 mt-1"><span>1K</span><span>1 Cr</span></div>
              </div>

              <div>
                <div className="flex items-center justify-between mb-3">
                  <label className="text-sm font-semibold text-gray-800">Rate of Interest (p.a.)</label>
                  <div className="bg-gray-50 border border-gray-200 rounded-lg px-3 py-1.5">
                    <input type="number" value={rate} step={0.1} min={0.1} max={30} onChange={(e) => setRate(Number(e.target.value))} className="w-14 text-right text-sm font-semibold text-gray-900 bg-transparent focus:outline-none" />
                    <span className="text-xs text-gray-500 ml-1">%</span>
                  </div>
                </div>
                <input type="range" min={0.1} max={30} step={0.1} value={rate} onChange={(e) => setRate(Number(e.target.value))} className="w-full bg-blue-100" />
                <div className="flex justify-between text-xs text-gray-400 mt-1"><span>0.1%</span><span>30%</span></div>
              </div>

              <div>
                <div className="flex items-center justify-between mb-3">
                  <label className="text-sm font-semibold text-gray-800">Time Period</label>
                  <div className="bg-gray-50 border border-gray-200 rounded-lg px-3 py-1.5">
                    <input type="number" value={years} min={1} max={40} onChange={(e) => setYears(Number(e.target.value))} className="w-10 text-right text-sm font-semibold text-gray-900 bg-transparent focus:outline-none" />
                    <span className="text-xs text-gray-500 ml-1">Yrs</span>
                  </div>
                </div>
                <input type="range" min={1} max={40} step={1} value={years} onChange={(e) => setYears(Number(e.target.value))} className="w-full bg-green-100" />
                <div className="flex justify-between text-xs text-gray-400 mt-1"><span>1 Yr</span><span>40 Yrs</span></div>
              </div>

              <div>
                <label className="text-sm font-semibold text-gray-800 block mb-3">Compounding Frequency</label>
                <div className="grid grid-cols-2 gap-2">
                  {[{ label: "Monthly", value: 12 }, { label: "Quarterly", value: 4 }, { label: "Half-yearly", value: 2 }, { label: "Yearly", value: 1 }].map(opt => (
                    <button key={opt.value} onClick={() => setFrequency(opt.value)} className={`py-2 px-3 rounded-lg text-xs font-medium border-2 transition-all ${frequency === opt.value ? "border-sky-600 bg-sky-50 text-sky-900" : "border-gray-200 text-gray-600 hover:border-gray-300"}`}>{opt.label}</button>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="space-y-4">
            <div className="bg-gradient-to-br from-sky-600 to-cyan-700 rounded-2xl p-6 text-white">
              <p className="text-sky-200 text-xs uppercase tracking-wider mb-1">Compound Interest</p>
              <p className="text-3xl font-bold">{fmt(result.interest)}</p>
              <div className="mt-4 pt-4 border-t border-sky-500">
                <p className="text-sky-200 text-xs mb-1">Total Amount</p>
                <p className="text-2xl font-bold">{fmt(result.amount)}</p>
              </div>
            </div>
            <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-6 space-y-3">
              <div className="flex justify-between items-center py-2 border-b border-gray-100">
                <span className="text-sm text-gray-600">Principal</span>
                <span className="text-sm font-bold">{fmt(principal)}</span>
              </div>
              <div className="flex justify-between items-center py-2 border-b border-gray-100">
                <span className="text-sm text-gray-600">Compound Interest</span>
                <span className="text-sm font-bold text-green-700">{fmt(result.interest)}</span>
              </div>
              <div className="flex justify-between items-center py-2">
                <span className="text-sm font-semibold text-gray-800">Total Amount</span>
                <span className="text-sm font-bold">{fmt(result.amount)}</span>
              </div>
            </div>
            <AdUnit />
            <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-6">
              <h3 className="text-sm font-semibold text-gray-800 mb-3">More Calculators</h3>
              <div className="space-y-2">
                {[{ label: "Simple Interest", href: "/calculators/simple-interest" }, { label: "FD Calculator", href: "/calculators/fd" }, { label: "SIP Calculator", href: "/calculators/sip" }, { label: "PPF Calculator", href: "/calculators/ppf" }].map(l => (
                  <Link key={l.href} href={l.href} className="flex items-center justify-between p-2.5 rounded-lg hover:bg-gray-50 transition-colors group">
                    <span className="text-sm text-gray-700 group-hover:text-blue-700">{l.label}</span>
                    <ArrowRight className="w-4 h-4 text-gray-400" />
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="mt-8 bg-white rounded-2xl border border-gray-200 shadow-sm p-6 sm:p-8 space-y-5">
          <h2 className="text-xl font-bold text-gray-900">Compound Interest Formula</h2>
          <div className="bg-gray-50 rounded-lg p-4 border border-gray-100">
            <code className="text-sm text-blue-700">A = P × (1 + r/n)^(n×t)</code>
            <p className="text-sm text-gray-600 mt-2">Where A = final amount, P = principal, r = annual rate / 100, n = compounding frequency per year, t = time in years. Compound Interest = A − P.</p>
          </div>
          <AdUnit />
          <h2 className="text-xl font-bold text-gray-900">Why Compounding Frequency Matters</h2>
          <p className="text-gray-700 leading-relaxed">The more frequently interest is compounded, the higher the effective return. For Rs 1 lakh at 8% over 10 years: yearly compounding gives Rs 2.16 lakh, quarterly gives Rs 2.21 lakh, and monthly gives Rs 2.22 lakh. The difference may seem small but becomes significant for large amounts or long tenures.</p>
          <h2 className="text-xl font-bold text-gray-900">The Rule of 72</h2>
          <p className="text-gray-700 leading-relaxed">A quick mental shortcut: divide 72 by the annual interest rate to estimate how many years it takes to double your money. At 8%, it takes approximately 9 years (72 ÷ 8 = 9). At 12%, about 6 years. This works reasonably well for rates between 6% and 15%.</p>
        </div>
      </div>
    </div>
  );
}
