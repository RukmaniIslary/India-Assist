import Link from "next/link";
import { Metadata } from "next";
import { Landmark, ExternalLink } from "lucide-react";
import AdUnit from "@/components/AdUnit";

export const metadata: Metadata = {
  title: "PM Jan Dhan Yojana - Zero Balance Account, Benefits & How to Open",
  description: "Complete guide to Pradhan Mantri Jan Dhan Yojana. Zero balance account with Rs 2 lakh accident cover, Rs 30,000 life insurance, RuPay debit card and overdraft facility.",
  alternates: { canonical: "https://indiaassist.online/schemes/jan-dhan" },
};

export default function JanDhanPage() {
  return (
    <div className="bg-gray-50 min-h-screen">
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <nav className="text-sm text-gray-500 mb-3">
            <Link href="/" className="hover:text-blue-700">Home</Link>
            <span className="mx-2">/</span>
            <Link href="/schemes" className="hover:text-blue-700">Schemes</Link>
            <span className="mx-2">/</span>
            <span className="text-gray-900 font-medium">PM Jan Dhan Yojana</span>
          </nav>
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-cyan-700 rounded-xl flex items-center justify-center">
              <Landmark className="w-5 h-5 text-white" />
            </div>
            <div>
              <h1 className="text-2xl sm:text-3xl font-bold text-gray-900">PM Jan Dhan Yojana (PMJDY)</h1>
              <p className="text-gray-600 mt-0.5">Financial inclusion through zero-balance bank accounts with built-in insurance benefits</p>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
        <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-6 sm:p-8">
          <h2 className="text-xl font-bold text-gray-900 mb-4">About PM Jan Dhan Yojana</h2>
          <p className="text-gray-700 leading-relaxed mb-4">Pradhan Mantri Jan Dhan Yojana (PMJDY) was launched on 28 August 2014 as India's national mission for financial inclusion. It aims to ensure access to financial services for every Indian household — banking, savings, remittances, credit, insurance, and pension — especially those in rural and underserved areas. As of 2025, over 54 crore Jan Dhan accounts have been opened across the country.</p>
          <p className="text-gray-700 leading-relaxed">Jan Dhan accounts serve as the foundational infrastructure for all Direct Benefit Transfers (DBT) — including PM Kisan, PM Ujjwala subsidy, scholarship payments, MGNREGA wages, and other government scheme payments.</p>
          <div className="mt-6">
            <a href="https://pmjdy.gov.in" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 px-4 py-2 bg-blue-700 text-white text-sm font-medium rounded-lg hover:bg-blue-800 transition-colors">Official Portal <ExternalLink className="w-4 h-4" /></a>
          </div>
        </div>

        <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-6 sm:p-8">
          <h2 className="text-xl font-bold text-gray-900 mb-6">Benefits at a Glance</h2>
          <div className="grid sm:grid-cols-2 gap-4">
            {[
              { title: "Zero Balance Account", desc: "Open and maintain your bank account with zero minimum balance. No penalty for zero balance." },
              { title: "RuPay Debit Card", desc: "Free RuPay debit card for all PMJDY account holders. Use for ATM withdrawals, online payments, and POS transactions." },
              { title: "Rs 2 Lakh Accident Insurance", desc: "Accidental death and permanent disability cover of Rs 2 lakh (Rs 1 lakh for accounts opened before 28 Aug 2018) through RuPay card." },
              { title: "Rs 30,000 Life Insurance", desc: "Built-in life insurance of Rs 30,000 for eligible accounts opened between 15 Aug 2014 to 31 Jan 2015 (now discontinued for new accounts but existing covers are active)." },
              { title: "Overdraft Facility", desc: "Up to Rs 10,000 overdraft on the account after satisfactory operations for 6 months. Rs 2,000 without any conditions." },
              { title: "DBT for Government Schemes", desc: "Receive subsidy and benefit payments from PM Kisan, PM Ujjwala, Ayushman Bharat, scholarships, and all other government schemes directly to this account." },
            ].map((b, i) => (
              <div key={i} className="bg-blue-50 rounded-xl border border-blue-100 p-4">
                <h3 className="font-semibold text-gray-900 mb-1">{b.title}</h3>
                <p className="text-sm text-gray-600">{b.desc}</p>
              </div>
            ))}
          </div>
        </div>

        <AdUnit />

        <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-6 sm:p-8">
          <h2 className="text-xl font-bold text-gray-900 mb-4">Eligibility</h2>
          <ul className="space-y-2 text-gray-700">
            <li className="flex items-start gap-2"><span className="w-1.5 h-1.5 bg-blue-600 rounded-full mt-2 flex-shrink-0"></span>Any Indian citizen aged 10 years and above</li>
            <li className="flex items-start gap-2"><span className="w-1.5 h-1.5 bg-blue-600 rounded-full mt-2 flex-shrink-0"></span>No prior bank account required — this is a first-time banking access scheme</li>
            <li className="flex items-start gap-2"><span className="w-1.5 h-1.5 bg-blue-600 rounded-full mt-2 flex-shrink-0"></span>Existing account holders can transfer their account to PMJDY status at their bank</li>
          </ul>
        </div>

        <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-6 sm:p-8">
          <h2 className="text-xl font-bold text-gray-900 mb-4">Documents to Open a Jan Dhan Account</h2>
          <div className="grid sm:grid-cols-2 gap-4">
            <div>
              <h3 className="font-semibold text-gray-800 mb-2">If you have Aadhaar:</h3>
              <ul className="space-y-1 text-sm text-gray-700">
                <li>• Aadhaar card (address + identity proof)</li>
                <li>• Passport size photograph</li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold text-gray-800 mb-2">If you don&apos;t have Aadhaar:</h3>
              <ul className="space-y-1 text-sm text-gray-700">
                <li>• Voter ID, Passport, Driving Licence, or NREGA Job Card</li>
                <li>• Address proof (utility bill, bank statement)</li>
                <li>• Passport size photograph</li>
              </ul>
            </div>
          </div>
          <p className="text-sm text-gray-600 mt-4 bg-blue-50 border border-blue-200 rounded-lg p-3">If you have no documents at all, a &quot;Small Account&quot; can be opened with just a photograph and self-certification. Small accounts have restrictions: Rs 50,000 max balance, Rs 10,000 monthly credit limit. These restrictions can be removed by submitting official identity documents within 12 months.</p>
        </div>

        <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-6 sm:p-8">
          <h2 className="text-xl font-bold text-gray-900 mb-4">How to Open a Jan Dhan Account</h2>
          <div className="space-y-4">
            {["Visit any bank branch (public sector bank, regional rural bank, or cooperative bank) or Business Correspondent (BC) in your village or area.", "Ask for the PMJDY account opening form.", "Fill in personal details, nominee details, and submit with required documents.", "Get your passbook and RuPay debit card — card is typically issued within 10 working days.", "Link your Aadhaar to the account to receive government scheme DBT payments."].map((step, i) => (
              <div key={i} className="flex gap-4">
                <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0"><span className="text-sm font-bold text-blue-700">{i + 1}</span></div>
                <p className="text-gray-700 text-sm pt-1">{step}</p>
              </div>
            ))}
          </div>
        </div>

        <AdUnit />

        <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-6 sm:p-8">
          <h2 className="text-xl font-bold text-gray-900 mb-4">Frequently Asked Questions</h2>
          <div className="space-y-4">
            <div><h3 className="font-medium text-gray-900 mb-1">How does the Rs 2 lakh accident insurance work?</h3><p className="text-sm text-gray-600">The Rs 2 lakh accidental death and permanent disability cover is linked to the RuPay debit card. The card holder must have performed at least one successful financial or non-financial transaction (at ATM, POS, or online) within 90 days prior to the accident. The claim is submitted through the bank.</p></div>
            <div className="border-t border-gray-100 pt-4"><h3 className="font-medium text-gray-900 mb-1">Can I have a Jan Dhan account AND a regular account?</h3><p className="text-sm text-gray-600">Yes. You can maintain a regular savings account and also have a PMJDY account. However, you can only have one PMJDY account.</p></div>
            <div className="border-t border-gray-100 pt-4"><h3 className="font-medium text-gray-900 mb-1">How is the Jan Dhan overdraft different from a regular loan?</h3><p className="text-sm text-gray-600">The Jan Dhan overdraft (up to Rs 10,000) is not a loan — it&apos;s an overdraft facility on your existing account. No collateral, no lengthy process. The first Rs 2,000 can be withdrawn without any conditions after 6 months of maintaining the account satisfactorily. Interest is charged at a nominal rate on the amount used.</p></div>
          </div>
        </div>
      </div>
    </div>
  );
}
