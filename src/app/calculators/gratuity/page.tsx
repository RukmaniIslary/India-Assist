"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import { Landmark, ArrowRight } from "lucide-react";
import AdUnit from "@/components/AdUnit";

export default function GratuityCalculatorPage() {
  const [lastSalary, setLastSalary] = useState(50000);
  const [yearsOfService, setYearsOfService] = useState(10);
  const [employeeType, setEmployeeType] = useState<"gratuity-act" | "non-gratuity-act">("gratuity-act");

  const result = useMemo(() => {
    // For employees covered under Payment of Gratuity Act:
    // Gratuity = (Last drawn salary × 15/26) × Number of completed years of service
    // For employees NOT covered:
    // Gratuity = (Last drawn salary × 15/30) × Number of completed years of service
    const divisor = employeeType === "gratuity-act" ? 26 : 30;
    const gratuity = (lastSalary * 15 * yearsOfService) / divisor;
    return { gratuity };
  }, [lastSalary, yearsOfService, employeeType]);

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
            <span className="text-gray-900 font-medium">Gratuity Calculator</span>
          </nav>
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-br from-emerald-500 to-teal-600 rounded-xl flex items-center justify-center">
              <Landmark className="w-5 h-5 text-white" />
            </div>
            <div>
              <h1 className="text-2xl sm:text-3xl font-bold text-gray-900">Gratuity Calculator</h1>
              <p className="text-gray-600 mt-0.5">Calculate your gratuity amount after completing 5 or more years of service</p>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid md:grid-cols-2 gap-6">
          <div className="bg-white rounded-2xl border border-gray-200 shadow-sm overflow-hidden">
            <div className="p-6 sm:p-8 space-y-7">
              <div>
                <label className="text-sm font-semibold text-gray-800 block mb-3">Employee Type</label>
                <div className="space-y-2">
                  <button onClick={() => setEmployeeType("gratuity-act")} className={`w-full p-3 rounded-xl border-2 text-left text-sm transition-all ${employeeType === "gratuity-act" ? "border-emerald-600 bg-emerald-50 text-emerald-900" : "border-gray-200 text-gray-700 hover:border-gray-300"}`}>
                    <span className="font-medium">Covered under Payment of Gratuity Act</span>
                    <span className="block text-xs text-gray-500 mt-0.5">Organisation with 10+ employees (most private sector)</span>
                  </button>
                  <button onClick={() => setEmployeeType("non-gratuity-act")} className={`w-full p-3 rounded-xl border-2 text-left text-sm transition-all ${employeeType === "non-gratuity-act" ? "border-emerald-600 bg-emerald-50 text-emerald-900" : "border-gray-200 text-gray-700 hover:border-gray-300"}`}>
                    <span className="font-medium">Not covered (or government employee)</span>
                    <span className="block text-xs text-gray-500 mt-0.5">Small organisations, government, PSU</span>
                  </button>
                </div>
              </div>

              <div>
                <div className="flex items-center justify-between mb-3">
                  <label className="text-sm font-semibold text-gray-800">Last Drawn Basic + DA</label>
                  <div className="bg-gray-50 border border-gray-200 rounded-lg px-3 py-1.5">
                    <span className="text-xs text-gray-500 mr-1">Rs</span>
                    <input type="text" value={lastSalary.toLocaleString("en-IN")} onChange={(e) => { const v = Number(e.target.value.replace(/,/g, "")); if (!isNaN(v)) setLastSalary(v); }} className="w-24 text-right text-sm font-semibold text-gray-900 bg-transparent focus:outline-none" />
                    <span className="text-xs text-gray-500 ml-1">/mo</span>
                  </div>
                </div>
                <input type="range" min={5000} max={500000} step={1000} value={lastSalary} onChange={(e) => setLastSalary(Number(e.target.value))} className="w-full bg-emerald-100" />
                <div className="flex justify-between text-xs text-gray-400 mt-1"><span>5K</span><span>5L</span></div>
              </div>

              <div>
                <div className="flex items-center justify-between mb-3">
                  <label className="text-sm font-semibold text-gray-800">Years of Service</label>
                  <div className="bg-gray-50 border border-gray-200 rounded-lg px-3 py-1.5">
                    <input type="number" value={yearsOfService} min={5} max={40} onChange={(e) => setYearsOfService(Number(e.target.value))} className="w-14 text-right text-sm font-semibold text-gray-900 bg-transparent focus:outline-none" />
                    <span className="text-xs text-gray-500 ml-1">Yrs</span>
                  </div>
                </div>
                <input type="range" min={5} max={40} step={1} value={yearsOfService} onChange={(e) => setYearsOfService(Number(e.target.value))} className="w-full bg-teal-100" />
                <div className="flex justify-between text-xs text-gray-400 mt-1"><span>5 Yrs</span><span>40 Yrs</span></div>
              </div>
            </div>
          </div>

          <div className="space-y-4">
            <div className="bg-gradient-to-br from-emerald-600 to-teal-700 rounded-2xl p-6 text-white">
              <p className="text-emerald-200 text-xs uppercase tracking-wider mb-1">Gratuity Amount</p>
              <p className="text-3xl sm:text-4xl font-bold">{fmt(result.gratuity)}</p>
              <div className="mt-4 pt-4 border-t border-emerald-500 text-sm text-emerald-200 space-y-1">
                <p>Basic + DA: {fmt(lastSalary)}/month</p>
                <p>Service: {yearsOfService} years</p>
                <p>Formula: (Salary × 15 × Years) / {employeeType === "gratuity-act" ? "26" : "30"}</p>
              </div>
            </div>

            <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-5">
              <p className="text-xs text-gray-500 leading-relaxed">Gratuity is tax-free up to Rs 20 lakh for private sector employees (Rs 25 lakh for government employees post 2024 revision). Any amount above this is taxable. Gratuity is payable on resignation, retirement, or death after completing 5 years of continuous service.</p>
            </div>
            <AdUnit />
            <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-6">
              <h3 className="text-sm font-semibold text-gray-800 mb-3">More Calculators</h3>
              <div className="space-y-2">
                {[{ label: "NPS Calculator", href: "/calculators/nps" }, { label: "PPF Calculator", href: "/calculators/ppf" }, { label: "EMI Calculator", href: "/calculators/emi" }, { label: "Loan Eligibility", href: "/calculators/loan-eligibility" }].map(l => (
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
          <h2 className="text-xl font-bold text-gray-900">What is Gratuity?</h2>
          <p className="text-gray-700 leading-relaxed">Gratuity is a one-time benefit paid by an employer to an employee as a token of appreciation for their continuous service, upon leaving the organization (retirement, resignation, or death). It is governed by the Payment of Gratuity Act, 1972 for organizations with 10 or more employees.</p>
          <AdUnit />
          <h2 className="text-xl font-bold text-gray-900">Gratuity Formula</h2>
          <div className="grid md:grid-cols-2 gap-4">
            <div className="bg-gray-50 rounded-lg p-4">
              <p className="text-sm font-semibold text-gray-900 mb-2">Under Gratuity Act</p>
              <code className="text-sm text-blue-700">Gratuity = (Basic + DA × 15 × Years) / 26</code>
              <p className="text-xs text-gray-500 mt-2">26 working days in a month as per the Act</p>
            </div>
            <div className="bg-gray-50 rounded-lg p-4">
              <p className="text-sm font-semibold text-gray-900 mb-2">Not under Gratuity Act</p>
              <code className="text-sm text-blue-700">Gratuity = (Basic + DA × 15 × Years) / 30</code>
              <p className="text-xs text-gray-500 mt-2">30 calendar days in a month</p>
            </div>
          </div>
          <h2 className="text-xl font-bold text-gray-900">Frequently Asked Questions</h2>
          <div className="space-y-4">
            <div><h3 className="font-medium text-gray-900 mb-1">Is 5 years of service mandatory?</h3><p className="text-sm text-gray-600">Yes, under the Payment of Gratuity Act, the employee must have completed at least 5 continuous years of service. However, in case of death or disablement, gratuity is payable even before completing 5 years.</p></div>
            <div className="border-t border-gray-100 pt-4"><h3 className="font-medium text-gray-900 mb-1">How is "last drawn salary" defined?</h3><p className="text-sm text-gray-600">For the purpose of gratuity calculation, "last drawn salary" means the basic salary plus dearness allowance (DA) at the time of leaving. Other allowances like HRA, special allowances, and bonuses are not included.</p></div>
          </div>
        </div>
      </div>
    </div>
  );
}
