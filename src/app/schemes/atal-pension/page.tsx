import Link from "next/link";
import { Metadata } from "next";
import { Shield, ExternalLink } from "lucide-react";
import AdUnit from "@/components/AdUnit";

export const metadata: Metadata = {
  title: "Atal Pension Yojana (APY) - Eligibility, Pension Amount, How to Apply",
  description: "Complete guide to Atal Pension Yojana. Guaranteed monthly pension of Rs 1,000 to Rs 5,000 for unorganized sector workers after age 60. Check eligibility, contribution table, and how to enroll.",
  alternates: { canonical: "https://indiaassist.online/schemes/atal-pension" },
};

const contributionTable = [
  { age: 18, p1000: 42, p2000: 84, p3000: 126, p4000: 168, p5000: 210 },
  { age: 20, p1000: 50, p2000: 100, p3000: 150, p4000: 198, p5000: 248 },
  { age: 25, p1000: 76, p2000: 151, p3000: 226, p4000: 301, p5000: 376 },
  { age: 30, p1000: 116, p2000: 231, p3000: 347, p4000: 462, p5000: 577 },
  { age: 35, p1000: 181, p2000: 362, p3000: 543, p4000: 722, p5000: 902 },
  { age: 40, p1000: 291, p2000: 582, p3000: 873, p4000: 1164, p5000: 1454 },
];

export default function AtalPensionPage() {
  return (
    <div className="bg-gray-50 min-h-screen">
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <nav className="text-sm text-gray-500 mb-3">
            <Link href="/" className="hover:text-blue-700">Home</Link>
            <span className="mx-2">/</span>
            <Link href="/schemes" className="hover:text-blue-700">Schemes</Link>
            <span className="mx-2">/</span>
            <span className="text-gray-900 font-medium">Atal Pension Yojana</span>
          </nav>
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-indigo-700 rounded-xl flex items-center justify-center">
              <Shield className="w-5 h-5 text-white" />
            </div>
            <div>
              <h1 className="text-2xl sm:text-3xl font-bold text-gray-900">Atal Pension Yojana (APY)</h1>
              <p className="text-gray-600 mt-0.5">Guaranteed monthly pension of Rs 1,000 to Rs 5,000 for unorganized sector workers</p>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
        <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-6 sm:p-8">
          <h2 className="text-xl font-bold text-gray-900 mb-4">About Atal Pension Yojana</h2>
          <p className="text-gray-700 leading-relaxed mb-4">Atal Pension Yojana (APY) is a government-backed pension scheme launched in May 2015, primarily targeting workers in the unorganized sector — daily wage labourers, domestic workers, farmers, small traders, and others who lack formal retirement benefits. Under APY, subscribers receive a guaranteed monthly pension between Rs 1,000 and Rs 5,000 from age 60, depending on the pension amount chosen and the age at enrollment.</p>
          <p className="text-gray-700 leading-relaxed mb-4">The scheme is administered by the Pension Fund Regulatory and Development Authority (PFRDA) and operated through all banks and post offices. As of 2025, over 6.5 crore subscribers have enrolled.</p>
          <div className="mt-6 flex flex-wrap gap-3">
            <a href="https://npscra.nsdl.co.in/scheme-details.php" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 px-4 py-2 bg-blue-700 text-white text-sm font-medium rounded-lg hover:bg-blue-800 transition-colors">APY Portal <ExternalLink className="w-4 h-4" /></a>
          </div>
        </div>

        <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-6 sm:p-8">
          <h2 className="text-xl font-bold text-gray-900 mb-4">Monthly Contribution Table</h2>
          <p className="text-gray-600 text-sm mb-4">Contribution varies by entry age and pension amount chosen. The earlier you join, the lower your monthly contribution.</p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-gray-50 border-b border-gray-200">
                  <th className="text-left py-3 px-3 font-semibold text-gray-900">Entry Age</th>
                  <th className="text-center py-3 px-3 font-semibold text-gray-900">Rs 1,000/mo</th>
                  <th className="text-center py-3 px-3 font-semibold text-gray-900">Rs 2,000/mo</th>
                  <th className="text-center py-3 px-3 font-semibold text-gray-900">Rs 3,000/mo</th>
                  <th className="text-center py-3 px-3 font-semibold text-gray-900">Rs 4,000/mo</th>
                  <th className="text-center py-3 px-3 font-semibold text-gray-900">Rs 5,000/mo</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {contributionTable.map(row => (
                  <tr key={row.age}>
                    <td className="py-3 px-3 font-medium text-gray-900">{row.age} years</td>
                    <td className="py-3 px-3 text-center text-gray-700">Rs {row.p1000}</td>
                    <td className="py-3 px-3 text-center text-gray-700">Rs {row.p2000}</td>
                    <td className="py-3 px-3 text-center text-gray-700">Rs {row.p3000}</td>
                    <td className="py-3 px-3 text-center text-gray-700">Rs {row.p4000}</td>
                    <td className="py-3 px-3 text-center text-gray-700">Rs {row.p5000}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-gray-500 mt-3">Monthly contributions shown. For quarterly/half-yearly contributions, multiply by 3 or 6 respectively.</p>
        </div>

        <AdUnit />

        <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-6 sm:p-8">
          <h2 className="text-xl font-bold text-gray-900 mb-4">Eligibility Criteria</h2>
          <ul className="space-y-2 text-gray-700">
            <li className="flex items-start gap-2"><span className="w-1.5 h-1.5 bg-blue-600 rounded-full mt-2 flex-shrink-0"></span>Indian citizen between 18 and 40 years of age</li>
            <li className="flex items-start gap-2"><span className="w-1.5 h-1.5 bg-blue-600 rounded-full mt-2 flex-shrink-0"></span>Must have a savings bank account or post office savings account</li>
            <li className="flex items-start gap-2"><span className="w-1.5 h-1.5 bg-blue-600 rounded-full mt-2 flex-shrink-0"></span>Not an income taxpayer (from 1 October 2022, taxpayers are no longer eligible to subscribe to APY)</li>
            <li className="flex items-start gap-2"><span className="w-1.5 h-1.5 bg-blue-600 rounded-full mt-2 flex-shrink-0"></span>Not covered by EPFO, ESIC, or NPS (Government sector)</li>
          </ul>
        </div>

        <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-6 sm:p-8">
          <h2 className="text-xl font-bold text-gray-900 mb-4">How to Enroll</h2>
          <div className="space-y-4">
            {["Visit your savings bank branch or post office and ask for the APY enrollment form.", "Fill in personal details, nominee details, and choose your monthly pension amount (Rs 1,000 / 2,000 / 3,000 / 4,000 / 5,000).", "Provide your Aadhaar number and mobile number for linking.", "Auto-debit will be set up from your savings account on the contribution due date.", "You will receive a PRAN (Permanent Retirement Account Number) which is your APY account identifier."].map((step, i) => (
              <div key={i} className="flex gap-4">
                <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0"><span className="text-sm font-bold text-blue-700">{i + 1}</span></div>
                <p className="text-gray-700 text-sm pt-1">{step}</p>
              </div>
            ))}
          </div>
          <p className="text-sm text-gray-600 mt-4">You can also enroll online via net banking of most major banks by searching for APY in the services menu.</p>
        </div>

        <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-6 sm:p-8">
          <h2 className="text-xl font-bold text-gray-900 mb-4">Frequently Asked Questions</h2>
          <div className="space-y-4">
            <div><h3 className="font-medium text-gray-900 mb-1">What happens to APY on the subscriber&apos;s death?</h3><p className="text-sm text-gray-600">If the subscriber dies before 60: the spouse can continue the account or receive the accumulated corpus. If the subscriber dies after 60: the spouse receives the same monthly pension for life, and after both pass, the nominee receives the guaranteed corpus as a lump sum.</p></div>
            <div className="border-t border-gray-100 pt-4"><h3 className="font-medium text-gray-900 mb-1">Can I increase my pension amount later?</h3><p className="text-sm text-gray-600">Yes, subscribers can upgrade or downgrade their pension amount once per year (April to March). The contribution will be adjusted accordingly.</p></div>
            <div className="border-t border-gray-100 pt-4"><h3 className="font-medium text-gray-900 mb-1">What is the tax benefit for APY contributions?</h3><p className="text-sm text-gray-600">APY contributions are eligible for Section 80CCD(1) deduction up to 10% of gross income, within the overall Rs 1.5 lakh limit under Section 80C.</p></div>
          </div>
        </div>
      </div>
    </div>
  );
}
