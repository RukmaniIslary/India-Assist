"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import { Briefcase, ArrowRight } from "lucide-react";
import AdUnit from "@/components/AdUnit";

export default function PersonalLoanEMIPage() {
  const [principal, setPrincipal] = useState(500000);
  const [rate, setRate] = useState(11.0);
  const [tenure, setTenure] = useState(3);

  const result = useMemo(() => {
    const r = rate / 12 / 100;
    const n = tenure * 12;
    const emi = (principal * r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1);
    const total = emi * n;
    const interest = total - principal;
    return { emi, total, interest, months: n };
  }, [principal, rate, tenure]);

  const fmt = (n: number) =>
    new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 }).format(n);

  const pctPrincipal = (principal / result.total) * 100;
  const pctInterest = (result.interest / result.total) * 100;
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
            <span className="text-gray-900 font-medium">Personal Loan EMI Calculator</span>
          </nav>
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-br from-orange-500 to-amber-600 rounded-xl flex items-center justify-center">
              <Briefcase className="w-5 h-5 text-white" />
            </div>
            <div>
              <h1 className="text-2xl sm:text-3xl font-bold text-gray-900">Personal Loan EMI Calculator</h1>
              <p className="text-gray-600 mt-0.5">Calculate monthly EMI and total interest for personal loans</p>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid lg:grid-cols-5 gap-6">
          <div className="lg:col-span-3 bg-white rounded-2xl border border-gray-200 shadow-sm overflow-hidden">
            <div className="p-6 sm:p-8 space-y-8">
              <div>
                <div className="flex items-center justify-between mb-3">
                  <label className="text-sm font-semibold text-gray-800">Loan Amount</label>
                  <div className="bg-gray-50 border border-gray-200 rounded-lg px-3 py-1.5">
                    <span className="text-xs text-gray-500 mr-1">Rs</span>
                    <input type="text" value={principal.toLocaleString("en-IN")} onChange={(e) => { const v = Number(e.target.value.replace(/,/g, "")); if (!isNaN(v)) setPrincipal(v); }} className="w-28 text-right text-sm font-semibold text-gray-900 bg-transparent focus:outline-none" />
                  </div>
                </div>
                <input type="range" min={50000} max={5000000} step={50000} value={principal} onChange={(e) => setPrincipal(Number(e.target.value))} className="w-full bg-orange-100" />
                <div className="flex justify-between text-xs text-gray-400 mt-1"><span>50K</span><span>50L</span></div>
              </div>

              <div>
                <div className="flex items-center justify-between mb-3">
                  <label className="text-sm font-semibold text-gray-800">Interest Rate (p.a.)</label>
                  <div className="bg-gray-50 border border-gray-200 rounded-lg px-3 py-1.5">
                    <input type="number" value={rate} step={0.1} min={8} max={36} onChange={(e) => setRate(Number(e.target.value))} className="w-14 text-right text-sm font-semibold text-gray-900 bg-transparent focus:outline-none" />
                    <span className="text-xs text-gray-500 ml-1">%</span>
                  </div>
                </div>
                <input type="range" min={8} max={36} step={0.1} value={rate} onChange={(e) => setRate(Number(e.target.value))} className="w-full bg-blue-100" />
                <div className="flex justify-between text-xs text-gray-400 mt-1"><span>8%</span><span>36%</span></div>
              </div>

              <div>
                <div className="flex items-center justify-between mb-3">
                  <label className="text-sm font-semibold text-gray-800">Loan Tenure</label>
                  <div className="bg-gray-50 border border-gray-200 rounded-lg px-3 py-1.5">
                    <input type="number" value={tenure} min={1} max={7} onChange={(e) => setTenure(Number(e.target.value))} className="w-10 text-right text-sm font-semibold text-gray-900 bg-transparent focus:outline-none" />
                    <span className="text-xs text-gray-500 ml-1">Yrs</span>
                  </div>
                </div>
                <input type="range" min={1} max={7} step={1} value={tenure} onChange={(e) => setTenure(Number(e.target.value))} className="w-full bg-violet-100" />
                <div className="flex justify-between text-xs text-gray-400 mt-1"><span>1 Yr</span><span>7 Yrs</span></div>
              </div>
            </div>
            <div className="bg-gradient-to-r from-orange-600 to-amber-700 px-6 sm:px-8 py-6">
              <p className="text-orange-100 text-xs font-medium uppercase tracking-wider">Monthly EMI</p>
              <p className="text-white text-3xl sm:text-4xl font-bold mt-1">{fmt(result.emi)}</p>
              <p className="text-orange-100 text-sm mt-1">{result.months} payments at {rate}% for {tenure} year{tenure > 1 ? "s" : ""}</p>
            </div>
          </div>

          <div className="lg:col-span-2 space-y-5">
            <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-6">
              <h3 className="text-sm font-semibold text-gray-800 mb-4">Payment Breakup</h3>
              <div className="flex justify-center mb-5">
                <div className="relative">
                  <svg width="180" height="180" viewBox="0 0 180 180" className="-rotate-90">
                    <circle cx="90" cy="90" r={R} fill="none" stroke="#f1f5f9" strokeWidth="20" />
                    <circle cx="90" cy="90" r={R} fill="none" stroke="#ea580c" strokeWidth="20" strokeDasharray={`${s1} ${C}`} strokeLinecap="round" className="transition-all duration-500" />
                    <circle cx="90" cy="90" r={R} fill="none" stroke="#f97316" strokeWidth="20" strokeDasharray={`${s2} ${C}`} strokeDashoffset={`-${s1}`} strokeLinecap="round" className="transition-all duration-500" />
                  </svg>
                  <div className="absolute inset-0 flex flex-col items-center justify-center">
                    <p className="text-xs text-gray-500">Total</p>
                    <p className="text-base font-bold text-gray-900">{fmt(result.total)}</p>
                  </div>
                </div>
              </div>
              <div className="space-y-3">
                <div className="flex items-center justify-between p-3 bg-orange-50 rounded-lg"><div className="flex items-center gap-2"><div className="w-3 h-3 bg-orange-600 rounded-full"></div><span className="text-sm text-gray-700">Principal</span></div><span className="text-sm font-bold">{fmt(principal)}</span></div>
                <div className="flex items-center justify-between p-3 bg-amber-50 rounded-lg"><div className="flex items-center gap-2"><div className="w-3 h-3 bg-amber-500 rounded-full"></div><span className="text-sm text-gray-700">Interest</span></div><span className="text-sm font-bold">{fmt(result.interest)}</span></div>
                <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg border border-gray-100"><div className="flex items-center gap-2"><div className="w-3 h-3 bg-gray-800 rounded-full"></div><span className="text-sm font-medium text-gray-800">Total Amount</span></div><span className="text-sm font-bold">{fmt(result.total)}</span></div>
              </div>
            </div>
            <AdUnit />
            <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-6">
              <h3 className="text-sm font-semibold text-gray-800 mb-3">Related Tools</h3>
              <div className="space-y-2">
                {[{ label: "EMI Calculator", href: "/calculators/emi" }, { label: "Loan Eligibility", href: "/calculators/loan-eligibility" }, { label: "Personal Loan Rates", href: "/loans/personal-loan" }, { label: "Car Loan EMI", href: "/calculators/car-loan-emi" }].map(l => (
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
            <h2 className="text-xl font-bold text-gray-900">Personal Loan Interest Rates 2025</h2>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead><tr className="border-b border-gray-200"><th className="text-left py-3 px-3 font-semibold text-gray-900">Bank / NBFC</th><th className="text-left py-3 px-3 font-semibold text-gray-900">Interest Rate</th><th className="text-left py-3 px-3 font-semibold text-gray-900">Max Amount</th></tr></thead>
                <tbody className="divide-y divide-gray-100">
                  <tr><td className="py-3 px-3 text-gray-700">SBI</td><td className="py-3 px-3 font-medium text-green-700">11.00% onwards</td><td className="py-3 px-3">Rs 20 lakh</td></tr>
                  <tr><td className="py-3 px-3 text-gray-700">HDFC Bank</td><td className="py-3 px-3 font-medium text-green-700">10.50% onwards</td><td className="py-3 px-3">Rs 40 lakh</td></tr>
                  <tr><td className="py-3 px-3 text-gray-700">ICICI Bank</td><td className="py-3 px-3 font-medium text-green-700">10.65% onwards</td><td className="py-3 px-3">Rs 50 lakh</td></tr>
                  <tr><td className="py-3 px-3 text-gray-700">Axis Bank</td><td className="py-3 px-3 font-medium text-green-700">10.49% onwards</td><td className="py-3 px-3">Rs 40 lakh</td></tr>
                  <tr><td className="py-3 px-3 text-gray-700">Bajaj Finserv</td><td className="py-3 px-3 font-medium text-green-700">11.00% onwards</td><td className="py-3 px-3">Rs 40 lakh</td></tr>
                </tbody>
              </table>
            </div>
            <AdUnit />
            <h2 className="text-xl font-bold text-gray-900">Frequently Asked Questions</h2>
            <div className="space-y-4">
              <div><h3 className="font-medium text-gray-900 mb-1">What is the maximum personal loan amount I can get?</h3><p className="text-sm text-gray-600">Most banks offer personal loans up to Rs 20–50 lakh for salaried individuals with good credit scores. The actual amount depends on your monthly income, existing obligations, employer category, and CIBIL score. Generally, banks approve EMIs up to 50–60% of your net take-home salary.</p></div>
              <div className="border-t border-gray-100 pt-4"><h3 className="font-medium text-gray-900 mb-1">How quickly is a personal loan disbursed?</h3><p className="text-sm text-gray-600">Personal loans are among the fastest to process. Many banks disburse within 24–48 hours for pre-approved customers. For regular applications with all documents ready, it typically takes 3–7 working days from application to disbursement.</p></div>
              <div className="border-t border-gray-100 pt-4"><h3 className="font-medium text-gray-900 mb-1">What CIBIL score do I need for a personal loan?</h3><p className="text-sm text-gray-600">Most banks require a minimum CIBIL score of 700–750 for personal loan approval at standard rates. A score above 750 gets you the best rates. Scores below 650 may result in rejection or very high interest rates from NBFCs.</p></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
