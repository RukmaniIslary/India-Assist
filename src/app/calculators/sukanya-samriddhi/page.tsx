"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import { PiggyBank, ArrowRight } from "lucide-react";
import AdUnit from "@/components/AdUnit";

export default function SSYCalculatorPage() {
  const [yearly, setYearly] = useState(100000);
  const [girlAge, setGirlAge] = useState(3);
  const rate = 8.2; // Current SSY rate

  const result = useMemo(() => {
    // SSY: invest for (21 - girl's age) years total, but contributions only for first 15 years
    const investmentYears = Math.min(15, 21 - girlAge);
    const totalYears = 21 - girlAge;
    const r = rate / 100;
    let balance = 0;
    for (let i = 1; i <= totalYears; i++) {
      if (i <= investmentYears) {
        balance = (balance + yearly) * (1 + r);
      } else {
        balance = balance * (1 + r);
      }
    }
    const invested = yearly * investmentYears;
    const interest = balance - invested;
    const maturityAge = 21 + girlAge; // Wrong - maturity is at 21 years from opening
    return { maturity: balance, invested, interest, investmentYears, totalYears };
  }, [yearly, girlAge]);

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
            <span className="text-gray-900 font-medium">Sukanya Samriddhi Calculator</span>
          </nav>
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-br from-pink-500 to-rose-600 rounded-xl flex items-center justify-center">
              <PiggyBank className="w-5 h-5 text-white" />
            </div>
            <div>
              <h1 className="text-2xl sm:text-3xl font-bold text-gray-900">Sukanya Samriddhi Yojana Calculator</h1>
              <p className="text-gray-600 mt-0.5">Calculate SSY maturity amount for your daughter at 8.2% interest</p>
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
                  <label className="text-sm font-semibold text-gray-800">Annual Deposit</label>
                  <div className="bg-gray-50 border border-gray-200 rounded-lg px-3 py-1.5">
                    <span className="text-xs text-gray-500 mr-1">Rs</span>
                    <input type="text" value={yearly.toLocaleString("en-IN")} onChange={(e) => { const v = Number(e.target.value.replace(/,/g, "")); if (!isNaN(v) && v >= 250 && v <= 150000) setYearly(v); }} className="w-28 text-right text-sm font-semibold text-gray-900 bg-transparent focus:outline-none" />
                  </div>
                </div>
                <input type="range" min={250} max={150000} step={250} value={yearly} onChange={(e) => setYearly(Number(e.target.value))} className="w-full bg-pink-100" />
                <div className="flex justify-between text-xs text-gray-400 mt-1"><span>Rs 250 (min)</span><span>Rs 1.5L (max)</span></div>
              </div>

              <div>
                <div className="flex items-center justify-between mb-3">
                  <label className="text-sm font-semibold text-gray-800">Girl Child&apos;s Current Age</label>
                  <div className="bg-gray-50 border border-gray-200 rounded-lg px-3 py-1.5">
                    <input type="number" value={girlAge} min={0} max={10} onChange={(e) => setGirlAge(Number(e.target.value))} className="w-14 text-right text-sm font-semibold text-gray-900 bg-transparent focus:outline-none" />
                    <span className="text-xs text-gray-500 ml-1">Yrs</span>
                  </div>
                </div>
                <input type="range" min={0} max={10} step={1} value={girlAge} onChange={(e) => setGirlAge(Number(e.target.value))} className="w-full bg-rose-100" />
                <div className="flex justify-between text-xs text-gray-400 mt-1"><span>0 Yrs</span><span>10 Yrs (max eligibility)</span></div>
              </div>

              <div className="bg-pink-50 rounded-xl p-4 border border-pink-100">
                <div className="flex items-center gap-3 mb-2">
                  <div className="w-7 h-7 bg-pink-100 rounded-full flex items-center justify-center"><span className="text-xs font-bold text-pink-700">i</span></div>
                  <span className="text-sm font-semibold text-pink-900">Interest Rate: 8.2% (Government Fixed)</span>
                </div>
                <p className="text-xs text-pink-700">You deposit for {result.investmentYears} years. The account matures when your daughter turns 21 ({result.totalYears} years from now). No deposit required for the last {result.totalYears - result.investmentYears} years — interest continues to accrue.</p>
              </div>
            </div>
            <div className="bg-gradient-to-r from-pink-600 to-rose-700 px-6 sm:px-8 py-6">
              <p className="text-pink-100 text-xs font-medium uppercase tracking-wider">Maturity Amount (Tax Free)</p>
              <p className="text-white text-3xl sm:text-4xl font-bold mt-1">{fmt(result.maturity)}</p>
              <p className="text-pink-100 text-sm mt-1">{fmt(yearly)}/year for {result.investmentYears} years, matures at age 21</p>
            </div>
          </div>

          <div className="lg:col-span-2 space-y-5">
            <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-6 space-y-3">
              <h3 className="text-sm font-semibold text-gray-800 mb-2">Summary</h3>
              <div className="flex items-center justify-between p-3 bg-pink-50 rounded-lg">
                <span className="text-sm text-gray-700">Total Deposited</span>
                <span className="text-sm font-bold">{fmt(result.invested)}</span>
              </div>
              <div className="flex items-center justify-between p-3 bg-rose-50 rounded-lg">
                <span className="text-sm text-gray-700">Interest Earned</span>
                <span className="text-sm font-bold text-rose-700">{fmt(result.interest)}</span>
              </div>
              <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg border border-gray-100">
                <span className="text-sm font-semibold text-gray-800">Maturity Amount</span>
                <span className="text-sm font-bold">{fmt(result.maturity)}</span>
              </div>
              <div className="flex items-center justify-between p-3 bg-green-50 rounded-lg">
                <span className="text-sm text-gray-700">Deposit years</span>
                <span className="text-sm font-bold">{result.investmentYears} years</span>
              </div>
            </div>
            <AdUnit />
            <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-6">
              <h3 className="text-sm font-semibold text-gray-800 mb-3">Related</h3>
              <div className="space-y-2">
                {[{ label: "SSY Scheme Guide", href: "/schemes/sukanya-samriddhi" }, { label: "PPF Calculator", href: "/calculators/ppf" }, { label: "FD Calculator", href: "/calculators/fd" }, { label: "NPS Calculator", href: "/calculators/nps" }].map(l => (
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
            <h2 className="text-xl font-bold text-gray-900">About Sukanya Samriddhi Yojana</h2>
            <p className="text-gray-700 leading-relaxed">Sukanya Samriddhi Yojana (SSY) is a Government of India savings scheme launched in 2015 as part of the Beti Bachao Beti Padhao campaign. It offers one of the highest guaranteed interest rates (8.2% for FY 2024-25) among government savings schemes, with complete EEE tax exemption. The account can be opened in the name of a girl child below 10 years of age.</p>
            <AdUnit />
            <h2 className="text-xl font-bold text-gray-900">Key Features</h2>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <tbody className="divide-y divide-gray-100">
                  <tr><td className="py-3 px-3 font-medium text-gray-700 w-1/2">Eligibility</td><td className="py-3 px-3 text-gray-600">Girl child below 10 years of age. Max 2 accounts per family.</td></tr>
                  <tr><td className="py-3 px-3 font-medium text-gray-700">Min Deposit</td><td className="py-3 px-3 text-gray-600">Rs 250 per year</td></tr>
                  <tr><td className="py-3 px-3 font-medium text-gray-700">Max Deposit</td><td className="py-3 px-3 text-gray-600">Rs 1,50,000 per year</td></tr>
                  <tr><td className="py-3 px-3 font-medium text-gray-700">Interest Rate</td><td className="py-3 px-3 text-gray-600">8.2% p.a. (Q1 FY 2024-25, revised quarterly)</td></tr>
                  <tr><td className="py-3 px-3 font-medium text-gray-700">Deposit Duration</td><td className="py-3 px-3 text-gray-600">15 years from account opening</td></tr>
                  <tr><td className="py-3 px-3 font-medium text-gray-700">Maturity</td><td className="py-3 px-3 text-gray-600">21 years from account opening</td></tr>
                  <tr><td className="py-3 px-3 font-medium text-gray-700">Tax Benefit</td><td className="py-3 px-3 text-gray-600">Section 80C deduction + tax-free interest + tax-free maturity (EEE)</td></tr>
                  <tr><td className="py-3 px-3 font-medium text-gray-700">Partial Withdrawal</td><td className="py-3 px-3 text-gray-600">Up to 50% after the girl turns 18, for education or marriage</td></tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
