"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import { Percent, ArrowRight } from "lucide-react";
import AdUnit from "@/components/AdUnit";

export default function SimpleInterestPage() {
  const [principal, setPrincipal] = useState(100000);
  const [rate, setRate] = useState(8.0);
  const [years, setYears] = useState(3);

  const result = useMemo(() => {
    const interest = (principal * rate * years) / 100;
    const total = principal + interest;
    return { interest, total };
  }, [principal, rate, years]);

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
            <span className="text-gray-900 font-medium">Simple Interest Calculator</span>
          </nav>
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-br from-gray-600 to-gray-700 rounded-xl flex items-center justify-center">
              <Percent className="w-5 h-5 text-white" />
            </div>
            <div>
              <h1 className="text-2xl sm:text-3xl font-bold text-gray-900">Simple Interest Calculator</h1>
              <p className="text-gray-600 mt-0.5">Calculate interest and maturity amount using the simple interest formula</p>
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
                <input type="range" min={1000} max={10000000} step={1000} value={principal} onChange={(e) => setPrincipal(Number(e.target.value))} className="w-full bg-gray-200" />
                <div className="flex justify-between text-xs text-gray-400 mt-1"><span>1K</span><span>1 Cr</span></div>
              </div>

              <div>
                <div className="flex items-center justify-between mb-3">
                  <label className="text-sm font-semibold text-gray-800">Rate of Interest (R) p.a.</label>
                  <div className="bg-gray-50 border border-gray-200 rounded-lg px-3 py-1.5">
                    <input type="number" value={rate} step={0.1} min={0.1} max={36} onChange={(e) => setRate(Number(e.target.value))} className="w-14 text-right text-sm font-semibold text-gray-900 bg-transparent focus:outline-none" />
                    <span className="text-xs text-gray-500 ml-1">%</span>
                  </div>
                </div>
                <input type="range" min={0.1} max={36} step={0.1} value={rate} onChange={(e) => setRate(Number(e.target.value))} className="w-full bg-blue-100" />
                <div className="flex justify-between text-xs text-gray-400 mt-1"><span>0.1%</span><span>36%</span></div>
              </div>

              <div>
                <div className="flex items-center justify-between mb-3">
                  <label className="text-sm font-semibold text-gray-800">Time Period (T)</label>
                  <div className="bg-gray-50 border border-gray-200 rounded-lg px-3 py-1.5">
                    <input type="number" value={years} min={1} max={30} onChange={(e) => setYears(Number(e.target.value))} className="w-10 text-right text-sm font-semibold text-gray-900 bg-transparent focus:outline-none" />
                    <span className="text-xs text-gray-500 ml-1">Yrs</span>
                  </div>
                </div>
                <input type="range" min={1} max={30} step={1} value={years} onChange={(e) => setYears(Number(e.target.value))} className="w-full bg-green-100" />
                <div className="flex justify-between text-xs text-gray-400 mt-1"><span>1 Yr</span><span>30 Yrs</span></div>
              </div>
            </div>
          </div>

          <div className="space-y-4">
            <div className="bg-gradient-to-br from-gray-700 to-gray-900 rounded-2xl p-6 text-white">
              <p className="text-gray-300 text-xs uppercase tracking-wider mb-1">Simple Interest (SI)</p>
              <p className="text-3xl font-bold">{fmt(result.interest)}</p>
              <p className="text-gray-400 text-sm mt-1">SI = (P × R × T) / 100</p>
            </div>
            <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-6 space-y-3">
              <div className="flex justify-between items-center py-2 border-b border-gray-100">
                <span className="text-sm text-gray-600">Principal (P)</span>
                <span className="text-sm font-bold text-gray-900">{fmt(principal)}</span>
              </div>
              <div className="flex justify-between items-center py-2 border-b border-gray-100">
                <span className="text-sm text-gray-600">Interest (SI)</span>
                <span className="text-sm font-bold text-green-700">{fmt(result.interest)}</span>
              </div>
              <div className="flex justify-between items-center py-2">
                <span className="text-sm font-semibold text-gray-800">Total Amount (A)</span>
                <span className="text-sm font-bold text-gray-900">{fmt(result.total)}</span>
              </div>
            </div>
            <AdUnit />
            <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-6">
              <h3 className="text-sm font-semibold text-gray-800 mb-3">More Calculators</h3>
              <div className="space-y-2">
                {[{ label: "Compound Interest", href: "/calculators/compound-interest" }, { label: "FD Calculator", href: "/calculators/fd" }, { label: "RD Calculator", href: "/calculators/rd" }, { label: "EMI Calculator", href: "/calculators/emi" }].map(l => (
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
          <h2 className="text-xl font-bold text-gray-900">What is Simple Interest?</h2>
          <p className="text-gray-700 leading-relaxed">Simple Interest (SI) is a method of calculating interest where the interest is computed only on the original principal amount, not on any accumulated interest. It is used for short-term loans, car loans, some personal loans, and certain types of bonds.</p>
          <div className="bg-gray-50 rounded-lg p-4 border border-gray-100">
            <p className="text-sm font-semibold text-gray-900 mb-1">Formula</p>
            <code className="text-sm text-blue-700">SI = (P × R × T) / 100</code>
            <p className="text-sm text-gray-600 mt-2">Where P = Principal, R = Rate per annum, T = Time in years. Total Amount A = P + SI.</p>
          </div>
          <AdUnit />
          <h2 className="text-xl font-bold text-gray-900">Simple Interest vs Compound Interest</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead><tr className="border-b border-gray-200"><th className="text-left py-3 px-3 font-semibold text-gray-900">Parameter</th><th className="text-left py-3 px-3 font-semibold text-gray-900">Simple Interest</th><th className="text-left py-3 px-3 font-semibold text-gray-900">Compound Interest</th></tr></thead>
              <tbody className="divide-y divide-gray-100">
                <tr><td className="py-3 px-3 text-gray-700">Interest on</td><td className="py-3 px-3">Principal only</td><td className="py-3 px-3">Principal + accumulated interest</td></tr>
                <tr><td className="py-3 px-3 text-gray-700">Returns over time</td><td className="py-3 px-3">Linear growth</td><td className="py-3 px-3">Exponential growth</td></tr>
                <tr><td className="py-3 px-3 text-gray-700">Common use</td><td className="py-3 px-3">Short-term loans, car loans</td><td className="py-3 px-3">FDs, PPF, SIP, home loans</td></tr>
                <tr><td className="py-3 px-3 text-gray-700">Calculation</td><td className="py-3 px-3">Simpler</td><td className="py-3 px-3">More complex</td></tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
