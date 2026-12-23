"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import { IndianRupee, ArrowRight } from "lucide-react";
import AdUnit from "@/components/AdUnit";
import type { Metadata } from "next";

export default function FDCalculatorPage() {
  const [principal, setPrincipal] = useState(100000);
  const [rate, setRate] = useState(7.0);
  const [years, setYears] = useState(3);
  const [compounding, setCompounding] = useState(4); // quarterly

  const result = useMemo(() => {
    const n = compounding;
    const t = years;
    const r = rate / 100;
    const maturity = principal * Math.pow(1 + r / n, n * t);
    const interest = maturity - principal;
    return { maturity, interest };
  }, [principal, rate, years, compounding]);

  const fmt = (n: number) =>
    new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 }).format(n);

  const pctPrincipal = (principal / result.maturity) * 100;
  const pctInterest = (result.interest / result.maturity) * 100;
  const R = 70, C = 2 * Math.PI * R;
  const s1 = (pctPrincipal / 100) * C;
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
            <span className="text-gray-900 font-medium">FD Calculator</span>
          </nav>
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-br from-violet-500 to-purple-600 rounded-xl flex items-center justify-center">
              <IndianRupee className="w-5 h-5 text-white" />
            </div>
            <div>
              <h1 className="text-2xl sm:text-3xl font-bold text-gray-900">FD Calculator</h1>
              <p className="text-gray-600 mt-0.5">Calculate Fixed Deposit maturity amount and interest earned</p>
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
                  <label className="text-sm font-semibold text-gray-800">Principal Amount</label>
                  <div className="bg-gray-50 border border-gray-200 rounded-lg px-3 py-1.5">
                    <span className="text-xs text-gray-500 mr-1">Rs</span>
                    <input type="text" value={principal.toLocaleString("en-IN")} onChange={(e) => { const v = Number(e.target.value.replace(/,/g, "")); if (!isNaN(v)) setPrincipal(v); }} className="w-28 text-right text-sm font-semibold text-gray-900 bg-transparent focus:outline-none" />
                  </div>
                </div>
                <input type="range" min={5000} max={10000000} step={5000} value={principal} onChange={(e) => setPrincipal(Number(e.target.value))} className="w-full bg-violet-100" />
                <div className="flex justify-between text-xs text-gray-400 mt-1"><span>5K</span><span>1 Cr</span></div>
              </div>

              <div>
                <div className="flex items-center justify-between mb-3">
                  <label className="text-sm font-semibold text-gray-800">Interest Rate (p.a.)</label>
                  <div className="bg-gray-50 border border-gray-200 rounded-lg px-3 py-1.5">
                    <input type="number" value={rate} step={0.1} min={1} max={15} onChange={(e) => setRate(Number(e.target.value))} className="w-14 text-right text-sm font-semibold text-gray-900 bg-transparent focus:outline-none" />
                    <span className="text-xs text-gray-500 ml-1">%</span>
                  </div>
                </div>
                <input type="range" min={1} max={15} step={0.1} value={rate} onChange={(e) => setRate(Number(e.target.value))} className="w-full bg-blue-100" />
                <div className="flex justify-between text-xs text-gray-400 mt-1"><span>1%</span><span>15%</span></div>
              </div>

              <div>
                <div className="flex items-center justify-between mb-3">
                  <label className="text-sm font-semibold text-gray-800">Tenure</label>
                  <div className="bg-gray-50 border border-gray-200 rounded-lg px-3 py-1.5">
                    <input type="number" value={years} min={1} max={10} onChange={(e) => setYears(Number(e.target.value))} className="w-10 text-right text-sm font-semibold text-gray-900 bg-transparent focus:outline-none" />
                    <span className="text-xs text-gray-500 ml-1">Yrs</span>
                  </div>
                </div>
                <input type="range" min={1} max={10} step={1} value={years} onChange={(e) => setYears(Number(e.target.value))} className="w-full bg-green-100" />
                <div className="flex justify-between text-xs text-gray-400 mt-1"><span>1 Yr</span><span>10 Yrs</span></div>
              </div>

              <div>
                <label className="text-sm font-semibold text-gray-800 block mb-3">Compounding Frequency</label>
                <div className="grid grid-cols-4 gap-2">
                  {[{ label: "Monthly", value: 12 }, { label: "Quarterly", value: 4 }, { label: "Half-yearly", value: 2 }, { label: "Yearly", value: 1 }].map(opt => (
                    <button key={opt.value} onClick={() => setCompounding(opt.value)} className={`py-2 px-2 rounded-lg text-xs font-medium border-2 transition-all ${compounding === opt.value ? "border-violet-600 bg-violet-50 text-violet-900" : "border-gray-200 text-gray-600 hover:border-gray-300"}`}>{opt.label}</button>
                  ))}
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-r from-violet-600 to-purple-700 px-6 sm:px-8 py-6">
              <p className="text-violet-100 text-xs font-medium uppercase tracking-wider">Maturity Amount</p>
              <p className="text-white text-3xl sm:text-4xl font-bold mt-1">{fmt(result.maturity)}</p>
              <p className="text-violet-100 text-sm mt-1">{fmt(principal)} at {rate}% for {years} year{years > 1 ? "s" : ""}</p>
            </div>
          </div>

          <div className="lg:col-span-2 space-y-5">
            <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-6">
              <h3 className="text-sm font-semibold text-gray-800 mb-4">FD Breakup</h3>
              <div className="flex justify-center mb-5">
                <div className="relative">
                  <svg width="180" height="180" viewBox="0 0 180 180" className="-rotate-90">
                    <circle cx="90" cy="90" r={R} fill="none" stroke="#f1f5f9" strokeWidth="20" />
                    <circle cx="90" cy="90" r={R} fill="none" stroke="#7c3aed" strokeWidth="20" strokeDasharray={`${s1} ${C}`} strokeLinecap="round" className="transition-all duration-500" />
                    <circle cx="90" cy="90" r={R} fill="none" stroke="#f97316" strokeWidth="20" strokeDasharray={`${s2} ${C}`} strokeDashoffset={`-${s1}`} strokeLinecap="round" className="transition-all duration-500" />
                  </svg>
                  <div className="absolute inset-0 flex flex-col items-center justify-center">
                    <p className="text-xs text-gray-500">Maturity</p>
                    <p className="text-base font-bold text-gray-900">{fmt(result.maturity)}</p>
                  </div>
                </div>
              </div>
              <div className="space-y-3">
                <div className="flex items-center justify-between p-3 bg-violet-50 rounded-lg"><div className="flex items-center gap-2"><div className="w-3 h-3 bg-violet-600 rounded-full"></div><span className="text-sm text-gray-700">Principal</span></div><span className="text-sm font-bold">{fmt(principal)}</span></div>
                <div className="flex items-center justify-between p-3 bg-orange-50 rounded-lg"><div className="flex items-center gap-2"><div className="w-3 h-3 bg-orange-500 rounded-full"></div><span className="text-sm text-gray-700">Interest Earned</span></div><span className="text-sm font-bold">{fmt(result.interest)}</span></div>
                <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg border border-gray-100"><div className="flex items-center gap-2"><div className="w-3 h-3 bg-gray-800 rounded-full"></div><span className="text-sm font-medium text-gray-800">Maturity Amount</span></div><span className="text-sm font-bold">{fmt(result.maturity)}</span></div>
              </div>
            </div>
            <AdUnit />
            <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-6">
              <h3 className="text-sm font-semibold text-gray-800 mb-3">More Calculators</h3>
              <div className="space-y-2">
                {[{ label: "RD Calculator", href: "/calculators/rd" }, { label: "PPF Calculator", href: "/calculators/ppf" }, { label: "SIP Calculator", href: "/calculators/sip" }, { label: "EMI Calculator", href: "/calculators/emi" }].map(l => (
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
          <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-6 sm:p-8 space-y-6">
            <h2 className="text-xl font-bold text-gray-900">What is a Fixed Deposit?</h2>
            <p className="text-gray-700 leading-relaxed">A Fixed Deposit (FD) is a financial instrument offered by banks and NBFCs that provides a higher rate of interest than a regular savings account for a fixed period. It is one of the most popular investment options in India due to its guaranteed returns, capital protection, and simplicity. The interest rate is locked in at the time of booking and does not change with market movements.</p>
            <AdUnit />
            <h2 className="text-xl font-bold text-gray-900">FD Interest Rates 2025</h2>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead><tr className="border-b border-gray-200"><th className="text-left py-3 px-3 font-semibold text-gray-900">Bank</th><th className="text-left py-3 px-3 font-semibold text-gray-900">1 Year</th><th className="text-left py-3 px-3 font-semibold text-gray-900">3 Years</th><th className="text-left py-3 px-3 font-semibold text-gray-900">5 Years</th></tr></thead>
                <tbody className="divide-y divide-gray-100">
                  <tr><td className="py-3 px-3 text-gray-700">SBI</td><td className="py-3 px-3 font-medium">6.80%</td><td className="py-3 px-3">6.75%</td><td className="py-3 px-3">6.50%</td></tr>
                  <tr><td className="py-3 px-3 text-gray-700">HDFC Bank</td><td className="py-3 px-3 font-medium">6.60%</td><td className="py-3 px-3">7.00%</td><td className="py-3 px-3">7.00%</td></tr>
                  <tr><td className="py-3 px-3 text-gray-700">ICICI Bank</td><td className="py-3 px-3 font-medium">6.70%</td><td className="py-3 px-3">7.00%</td><td className="py-3 px-3">7.00%</td></tr>
                  <tr><td className="py-3 px-3 text-gray-700">Axis Bank</td><td className="py-3 px-3 font-medium">6.70%</td><td className="py-3 px-3">7.10%</td><td className="py-3 px-3">7.00%</td></tr>
                  <tr><td className="py-3 px-3 text-gray-700">Post Office (POTD)</td><td className="py-3 px-3 font-medium">6.90%</td><td className="py-3 px-3">7.10%</td><td className="py-3 px-3">7.50%</td></tr>
                </tbody>
              </table>
            </div>
            <h2 className="text-xl font-bold text-gray-900">Frequently Asked Questions</h2>
            <div className="space-y-4">
              <div><h3 className="font-medium text-gray-900 mb-1">Is FD interest taxable?</h3><p className="text-sm text-gray-600">Yes. FD interest is added to your total income and taxed at your applicable income tax slab rate. Banks deduct TDS at 10% if annual interest exceeds Rs 40,000 (Rs 50,000 for senior citizens). You can submit Form 15G/15H to avoid TDS if your income is below the taxable limit.</p></div>
              <div className="border-t border-gray-100 pt-4"><h3 className="font-medium text-gray-900 mb-1">Can I break an FD before maturity?</h3><p className="text-sm text-gray-600">Yes, most banks allow premature withdrawal with a penalty of 0.5% to 1% reduction in the applicable interest rate. Tax-saving FDs (5-year) have a mandatory lock-in and cannot be broken prematurely.</p></div>
              <div className="border-t border-gray-100 pt-4"><h3 className="font-medium text-gray-900 mb-1">Is FD safe?</h3><p className="text-sm text-gray-600">FDs in scheduled commercial banks are insured by DICGC (Deposit Insurance and Credit Guarantee Corporation) up to Rs 5 lakh per depositor per bank. Post Office FDs are fully backed by the Government of India with no upper limit.</p></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
