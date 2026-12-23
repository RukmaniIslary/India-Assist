import Link from "next/link";
import { Metadata } from "next";
import { Shield, ExternalLink } from "lucide-react";
import AdUnit from "@/components/AdUnit";

export const metadata: Metadata = {
  title: "National Pension System (NPS) - Benefits, Tax Savings, How to Open Account",
  description: "Complete guide to NPS. Market-linked retirement corpus, Rs 50,000 extra tax deduction under 80CCD(1B), 60% tax-free withdrawal. Eligibility, Tier 1 vs Tier 2, and how to enroll.",
  alternates: { canonical: "https://indiaassist.online/schemes/nps" },
};

export default function NPSSchemePage() {
  return (
    <div className="bg-gray-50 min-h-screen">
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <nav className="text-sm text-gray-500 mb-3">
            <Link href="/" className="hover:text-blue-700">Home</Link>
            <span className="mx-2">/</span>
            <Link href="/schemes" className="hover:text-blue-700">Schemes</Link>
            <span className="mx-2">/</span>
            <span className="text-gray-900 font-medium">National Pension System</span>
          </nav>
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-br from-cyan-600 to-blue-700 rounded-xl flex items-center justify-center">
              <Shield className="w-5 h-5 text-white" />
            </div>
            <div>
              <h1 className="text-2xl sm:text-3xl font-bold text-gray-900">National Pension System (NPS)</h1>
              <p className="text-gray-600 mt-0.5">Market-linked retirement scheme with Rs 50,000 exclusive tax deduction and 60% tax-free lump sum</p>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
        <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-6 sm:p-8">
          <h2 className="text-xl font-bold text-gray-900 mb-4">About NPS</h2>
          <p className="text-gray-700 leading-relaxed mb-4">The National Pension System (NPS) is a voluntary, long-term retirement savings scheme regulated by PFRDA (Pension Fund Regulatory and Development Authority). It is available to all Indian citizens between 18 and 70 years of age. Contributions are invested in market-linked instruments (equity, corporate bonds, government securities) chosen by you, with the goal of building a retirement corpus. NPS was mandatory for central government employees joining after January 2004, and was opened to the general public in 2009.</p>
          <div className="mt-6 flex flex-wrap gap-3">
            <a href="https://npscra.nsdl.co.in" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 px-4 py-2 bg-blue-700 text-white text-sm font-medium rounded-lg hover:bg-blue-800 transition-colors">NPS CRA Portal <ExternalLink className="w-4 h-4" /></a>
            <Link href="/calculators/nps" className="inline-flex items-center gap-2 px-4 py-2 border border-blue-700 text-blue-700 text-sm font-medium rounded-lg hover:bg-blue-50 transition-colors">NPS Calculator</Link>
          </div>
        </div>

        <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-6 sm:p-8">
          <h2 className="text-xl font-bold text-gray-900 mb-4">Tax Benefits</h2>
          <div className="space-y-4">
            {[
              { section: "Section 80CCD(1)", benefit: "Up to 10% of gross income deductible (within the overall Rs 1.5 lakh 80C limit)" },
              { section: "Section 80CCD(1B)", benefit: "Additional Rs 50,000 deduction exclusively for NPS, over and above the Rs 1.5 lakh 80C limit" },
              { section: "Section 80CCD(2)", benefit: "Employer contribution up to 10% of basic+DA (14% for central govt) — deductible with no upper limit" },
              { section: "At Maturity (Age 60)", benefit: "60% lump sum withdrawal is completely tax-free. Only the annuity pension income is taxable." },
            ].map((item, i) => (
              <div key={i} className="flex gap-4 p-4 bg-cyan-50 rounded-xl border border-cyan-100">
                <div className="bg-cyan-100 rounded-lg px-2 py-1 h-fit"><span className="text-xs font-bold text-cyan-800">{item.section}</span></div>
                <p className="text-sm text-gray-700">{item.benefit}</p>
              </div>
            ))}
          </div>
          <p className="text-sm text-green-700 font-medium mt-4 bg-green-50 rounded-lg p-3">Total potential annual deduction: Rs 2 lakh (Rs 1.5L under 80C + Rs 50K under 80CCD(1B)) — saving up to Rs 62,400 in tax for someone in the 30% bracket.</p>
        </div>

        <AdUnit />

        <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-6 sm:p-8">
          <h2 className="text-xl font-bold text-gray-900 mb-4">Tier 1 vs Tier 2 Account</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead><tr className="bg-gray-50 border-b border-gray-200"><th className="text-left py-3 px-3 font-semibold text-gray-900">Feature</th><th className="text-left py-3 px-3 font-semibold text-gray-900">Tier 1 (Pension Account)</th><th className="text-left py-3 px-3 font-semibold text-gray-900">Tier 2 (Investment Account)</th></tr></thead>
              <tbody className="divide-y divide-gray-100">
                <tr><td className="py-3 px-3 text-gray-700">Purpose</td><td className="py-3 px-3">Long-term retirement savings</td><td className="py-3 px-3">Flexible investment, no lock-in</td></tr>
                <tr><td className="py-3 px-3 text-gray-700">Minimum contribution</td><td className="py-3 px-3">Rs 500/transaction, Rs 1,000/year</td><td className="py-3 px-3">Rs 250/transaction</td></tr>
                <tr><td className="py-3 px-3 text-gray-700">Withdrawal</td><td className="py-3 px-3">Only at 60 (or partial after 3 years)</td><td className="py-3 px-3">Anytime, no restrictions</td></tr>
                <tr><td className="py-3 px-3 text-gray-700">Tax benefit</td><td className="py-3 px-3">Full tax benefits under 80C/80CCD</td><td className="py-3 px-3">No tax benefits (except govt employees)</td></tr>
              </tbody>
            </table>
          </div>
        </div>

        <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-6 sm:p-8">
          <h2 className="text-xl font-bold text-gray-900 mb-4">Investment Choices</h2>
          <p className="text-gray-600 text-sm mb-4">You can choose between two investment approaches:</p>
          <div className="grid sm:grid-cols-2 gap-4">
            <div className="bg-gray-50 rounded-xl p-4">
              <h3 className="font-semibold text-gray-900 mb-2">Auto Choice (Lifecycle Fund)</h3>
              <p className="text-sm text-gray-600">Equity allocation starts high (up to 75%) in early years and automatically reduces as you approach retirement. Best for investors who prefer not to monitor their portfolio.</p>
            </div>
            <div className="bg-gray-50 rounded-xl p-4">
              <h3 className="font-semibold text-gray-900 mb-2">Active Choice</h3>
              <p className="text-sm text-gray-600">You choose your own allocation among equity (E), corporate bonds (C), government securities (G), and alternative investments (A). Maximum equity: 75% (50% after age 50).</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-6 sm:p-8">
          <h2 className="text-xl font-bold text-gray-900 mb-4">How to Open an NPS Account</h2>
          <div className="space-y-3 text-sm text-gray-700">
            {["Online via eNPS at enps.nsdl.com using Aadhaar OTP or PAN and net banking", "Through your bank's branch (most major banks offer NPS enrollment)", "Via any Point of Presence (POP) registered with PFRDA — most banks and some post offices"].map((step, i) => (
              <div key={i} className="flex gap-3">
                <div className="w-6 h-6 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5"><span className="text-xs font-bold text-blue-700">{i + 1}</span></div>
                <p>{step}</p>
              </div>
            ))}
          </div>
          <p className="text-sm text-gray-600 mt-4">Documents needed: PAN card, Aadhaar, bank account details, and a photograph. The process takes 10–15 minutes online.</p>
        </div>

        <AdUnit />

        <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-6 sm:p-8">
          <h2 className="text-xl font-bold text-gray-900 mb-4">Frequently Asked Questions</h2>
          <div className="space-y-4">
            <div><h3 className="font-medium text-gray-900 mb-1">Can I withdraw from NPS before 60?</h3><p className="text-sm text-gray-600">Yes, but with restrictions. After 3 years, you can make partial withdrawals (up to 25% of your contributions) for specific purposes: children's education, marriage, medical treatment, home purchase, or starting a business. Only 3 withdrawals are allowed over the entire tenure.</p></div>
            <div className="border-t border-gray-100 pt-4"><h3 className="font-medium text-gray-900 mb-1">What if I exit NPS before age 60?</h3><p className="text-sm text-gray-600">If you exit before 60 (after 5 years), you can withdraw only 20% of the corpus as a lump sum. The remaining 80% must be used to purchase an annuity. If the total corpus is less than Rs 2.5 lakh, you can withdraw the entire amount.</p></div>
          </div>
        </div>
      </div>
    </div>
  );
}
