"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import { Shield, ArrowRight } from "lucide-react";
import AdUnit from "@/components/AdUnit";

export default function NPSCalculatorPage() {
  const [monthly, setMonthly] = useState(5000);
  const [currentAge, setCurrentAge] = useState(30);
  const [retirementAge] = useState(60);
  const [expectedReturn, setExpectedReturn] = useState(10);
  const [annuityRate, setAnnuityRate] = useState(6);
  const [annuityPercent] = useState(40);

  const result = useMemo(() => {
    const years = retirementAge - currentAge;
    const n = years * 12;
    const r = expectedReturn / 12 / 100;
    const corpus = monthly * ((Math.pow(1 + r, n) - 1) / r) * (1 + r);
    const invested = monthly * n;
    const totalReturns = corpus - invested;
    const lumpsum = corpus * 0.6;
    const annuityCorpus = corpus * (annuityPercent / 100);
    const monthlyPension = (annuityCorpus * annuityRate) / 100 / 12;
    return { corpus, invested, totalReturns, lumpsum, monthlyPension, years };
  }, [monthly, currentAge, retirementAge, expectedReturn, annuityRate]);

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
            <span className="text-gray-900 font-medium">NPS Calculator</span>
          </nav>
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-br from-cyan-500 to-blue-600 rounded-xl flex items-center justify-center">
              <Shield className="w-5 h-5 text-white" />
            </div>
            <div>
              <h1 className="text-2xl sm:text-3xl font-bold text-gray-900">NPS Calculator</h1>
              <p className="text-gray-600 mt-0.5">Estimate your National Pension System corpus and monthly pension at retirement</p>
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
                  <label className="text-sm font-semibold text-gray-800">Monthly Contribution</label>
                  <div className="bg-gray-50 border border-gray-200 rounded-lg px-3 py-1.5">
                    <span className="text-xs text-gray-500 mr-1">Rs</span>
                    <input type="text" value={monthly.toLocaleString("en-IN")} onChange={(e) => { const v = Number(e.target.value.replace(/,/g, "")); if (!isNaN(v)) setMonthly(v); }} className="w-24 text-right text-sm font-semibold text-gray-900 bg-transparent focus:outline-none" />
                  </div>
                </div>
                <input type="range" min={500} max={100000} step={500} value={monthly} onChange={(e) => setMonthly(Number(e.target.value))} className="w-full bg-cyan-100" />
                <div className="flex justify-between text-xs text-gray-400 mt-1"><span>500</span><span>1L</span></div>
              </div>

              <div>
                <div className="flex items-center justify-between mb-3">
                  <label className="text-sm font-semibold text-gray-800">Your Current Age</label>
                  <div className="bg-gray-50 border border-gray-200 rounded-lg px-3 py-1.5">
                    <input type="number" value={currentAge} min={18} max={59} onChange={(e) => setCurrentAge(Number(e.target.value))} className="w-14 text-right text-sm font-semibold text-gray-900 bg-transparent focus:outline-none" />
                    <span className="text-xs text-gray-500 ml-1">Yrs</span>
                  </div>
                </div>
                <input type="range" min={18} max={59} step={1} value={currentAge} onChange={(e) => setCurrentAge(Number(e.target.value))} className="w-full bg-blue-100" />
                <div className="flex justify-between text-xs text-gray-400 mt-1"><span>18</span><span>59</span></div>
                <p className="text-xs text-gray-500 mt-1">Retirement age fixed at 60. Investment period: {result.years} years.</p>
              </div>

              <div>
                <div className="flex items-center justify-between mb-3">
                  <label className="text-sm font-semibold text-gray-800">Expected Return (p.a.)</label>
                  <div className="bg-gray-50 border border-gray-200 rounded-lg px-3 py-1.5">
                    <input type="number" value={expectedReturn} step={0.5} min={6} max={16} onChange={(e) => setExpectedReturn(Number(e.target.value))} className="w-14 text-right text-sm font-semibold text-gray-900 bg-transparent focus:outline-none" />
                    <span className="text-xs text-gray-500 ml-1">%</span>
                  </div>
                </div>
                <input type="range" min={6} max={16} step={0.5} value={expectedReturn} onChange={(e) => setExpectedReturn(Number(e.target.value))} className="w-full bg-green-100" />
                <div className="flex justify-between text-xs text-gray-400 mt-1"><span>6%</span><span>16%</span></div>
              </div>

              <div>
                <div className="flex items-center justify-between mb-3">
                  <label className="text-sm font-semibold text-gray-800">Annuity Rate (for pension)</label>
                  <div className="bg-gray-50 border border-gray-200 rounded-lg px-3 py-1.5">
                    <input type="number" value={annuityRate} step={0.5} min={4} max={9} onChange={(e) => setAnnuityRate(Number(e.target.value))} className="w-14 text-right text-sm font-semibold text-gray-900 bg-transparent focus:outline-none" />
                    <span className="text-xs text-gray-500 ml-1">%</span>
                  </div>
                </div>
                <input type="range" min={4} max={9} step={0.5} value={annuityRate} onChange={(e) => setAnnuityRate(Number(e.target.value))} className="w-full bg-violet-100" />
                <div className="flex justify-between text-xs text-gray-400 mt-1"><span>4%</span><span>9%</span></div>
              </div>
            </div>
            <div className="bg-gradient-to-r from-cyan-700 to-blue-800 px-6 sm:px-8 py-6">
              <p className="text-cyan-200 text-xs font-medium uppercase tracking-wider">Total NPS Corpus at 60</p>
              <p className="text-white text-3xl sm:text-4xl font-bold mt-1">{fmt(result.corpus)}</p>
              <p className="text-cyan-200 text-sm mt-1">{fmt(monthly)}/month for {result.years} years at {expectedReturn}%</p>
            </div>
          </div>

          <div className="lg:col-span-2 space-y-5">
            <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-6 space-y-3">
              <h3 className="text-sm font-semibold text-gray-800 mb-2">At Retirement (Age 60)</h3>
              <div className="flex items-center justify-between p-3 bg-cyan-50 rounded-lg">
                <span className="text-sm text-gray-700">Total Corpus</span>
                <span className="text-sm font-bold">{fmt(result.corpus)}</span>
              </div>
              <div className="flex items-center justify-between p-3 bg-blue-50 rounded-lg">
                <span className="text-sm text-gray-700">Lumpsum (60% withdrawal)</span>
                <span className="text-sm font-bold">{fmt(result.lumpsum)}</span>
              </div>
              <div className="flex items-center justify-between p-3 bg-green-50 rounded-lg">
                <span className="text-sm font-semibold text-green-800">Monthly Pension (est.)</span>
                <span className="text-sm font-bold text-green-800">{fmt(result.monthlyPension)}</span>
              </div>
              <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                <span className="text-sm text-gray-700">Total Invested</span>
                <span className="text-sm font-bold">{fmt(result.invested)}</span>
              </div>
              <div className="flex items-center justify-between p-3 bg-orange-50 rounded-lg">
                <span className="text-sm text-gray-700">Total Returns</span>
                <span className="text-sm font-bold text-orange-700">{fmt(result.totalReturns)}</span>
              </div>
            </div>
            <AdUnit />
            <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-6">
              <h3 className="text-sm font-semibold text-gray-800 mb-3">More Calculators</h3>
              <div className="space-y-2">
                {[{ label: "PPF Calculator", href: "/calculators/ppf" }, { label: "SIP Calculator", href: "/calculators/sip" }, { label: "Lumpsum Calculator", href: "/calculators/lumpsum" }, { label: "Gratuity Calculator", href: "/calculators/gratuity" }].map(l => (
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
            <h2 className="text-xl font-bold text-gray-900">What is NPS?</h2>
            <p className="text-gray-700 leading-relaxed">The National Pension System (NPS) is a voluntary, long-term retirement savings scheme regulated by the Pension Fund Regulatory and Development Authority (PFRDA). It is available to all Indian citizens between 18 and 70 years of age. Contributions grow through market-linked investments and upon retirement, you can withdraw up to 60% as a lump sum (tax-free) and must use at least 40% to purchase an annuity that provides a monthly pension.</p>
            <AdUnit />
            <h2 className="text-xl font-bold text-gray-900">NPS Tax Benefits</h2>
            <ul className="space-y-2 text-gray-700">
              <li className="flex items-start gap-2"><span className="w-1.5 h-1.5 bg-cyan-600 rounded-full mt-2 flex-shrink-0"></span><span><strong>Section 80CCD(1):</strong> Up to Rs 1.5 lakh deduction as part of the overall 80C limit</span></li>
              <li className="flex items-start gap-2"><span className="w-1.5 h-1.5 bg-cyan-600 rounded-full mt-2 flex-shrink-0"></span><span><strong>Section 80CCD(1B):</strong> Additional Rs 50,000 deduction exclusively for NPS, over and above the 80C limit — total potential deduction Rs 2 lakh</span></li>
              <li className="flex items-start gap-2"><span className="w-1.5 h-1.5 bg-cyan-600 rounded-full mt-2 flex-shrink-0"></span><span><strong>Section 80CCD(2):</strong> Employer's contribution up to 10% of basic salary (14% for central government) is deductible with no upper limit</span></li>
              <li className="flex items-start gap-2"><span className="w-1.5 h-1.5 bg-cyan-600 rounded-full mt-2 flex-shrink-0"></span><span><strong>Withdrawal:</strong> 60% lump sum at maturity is completely tax-free</span></li>
            </ul>
            <p className="text-gray-500 text-xs">Note: NPS returns are market-linked and not guaranteed. This calculator provides estimates only. Actual results may vary.</p>
          </div>
        </div>
      </div>
    </div>
  );
}
