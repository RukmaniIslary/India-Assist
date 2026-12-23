import Link from "next/link";
import { Metadata } from "next";
import { Landmark, ExternalLink } from "lucide-react";
import AdUnit from "@/components/AdUnit";

export const metadata: Metadata = {
  title: "PM Vishwakarma Yojana - Eligibility, Benefits, How to Apply 2025",
  description: "Complete guide to PM Vishwakarma Yojana. Skill training, Rs 15,000 toolkit grant, and collateral-free loans at 5% for traditional artisans. Eligibility, documents, and application.",
  alternates: { canonical: "https://indiaassist.online/schemes/pm-vishwakarma" },
};

const trades = [
  "Carpenter (Suthar)", "Boat Maker", "Armourer", "Blacksmith (Lohar)", "Hammer and Tool Kit Maker",
  "Locksmith", "Goldsmith (Sonar)", "Potter (Kumhaar)", "Sculptor / Stone Carver", "Cobbler (Mochi)",
  "Mason (Raj Mistri)", "Basket / Mat / Broom Maker", "Doll and Toy Maker", "Barber (Naai)",
  "Garland Maker (Malakaar)", "Washerman (Dhobi)", "Tailor (Darzi)", "Fishing Net Maker"
];

export default function PMVishwakarmaPage() {
  return (
    <div className="bg-gray-50 min-h-screen">
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <nav className="text-sm text-gray-500 mb-3">
            <Link href="/" className="hover:text-blue-700">Home</Link>
            <span className="mx-2">/</span>
            <Link href="/schemes" className="hover:text-blue-700">Schemes</Link>
            <span className="mx-2">/</span>
            <span className="text-gray-900 font-medium">PM Vishwakarma Yojana</span>
          </nav>
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-br from-amber-500 to-orange-600 rounded-xl flex items-center justify-center">
              <Landmark className="w-5 h-5 text-white" />
            </div>
            <div>
              <h1 className="text-2xl sm:text-3xl font-bold text-gray-900">PM Vishwakarma Yojana</h1>
              <p className="text-gray-600 mt-0.5">Skill development and financial support for traditional artisans and craftspeople</p>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
        <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-6 sm:p-8">
          <h2 className="text-xl font-bold text-gray-900 mb-4">About PM Vishwakarma Yojana</h2>
          <p className="text-gray-700 leading-relaxed mb-4">PM Vishwakarma Yojana was launched on 17 September 2023 (Vishwakarma Jayanti) with a budget outlay of Rs 13,000 crore over five years. The scheme recognizes and supports artisans and craftspeople who work with their hands and tools — honoring the Vishwakarma tradition of skilled craftsmanship in India.</p>
          <p className="text-gray-700 leading-relaxed">It covers 18 traditional trades and provides a comprehensive support package: skill certification, modern tool support, digital transactions training, collateral-free credit, and market linkage.</p>
          <div className="mt-6">
            <a href="https://pmvishwakarma.gov.in" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 px-4 py-2 bg-amber-600 text-white text-sm font-medium rounded-lg hover:bg-amber-700 transition-colors">Official Portal <ExternalLink className="w-4 h-4" /></a>
          </div>
        </div>

        <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-6 sm:p-8">
          <h2 className="text-xl font-bold text-gray-900 mb-4">Key Benefits</h2>
          <div className="grid sm:grid-cols-2 gap-4">
            {[
              { title: "PM Vishwakarma Certificate", desc: "Official recognition as a Vishwakarma artisan, with a unique identity card and certificate." },
              { title: "Rs 15,000 Toolkit Grant", desc: "One-time incentive of Rs 15,000 to purchase modern, relevant tools for your trade." },
              { title: "Skill Training", desc: "5-day basic training with Rs 500/day stipend. Advanced training (15 days) also available with Rs 500/day." },
              { title: "Collateral-Free Loan", desc: "Rs 1 lakh (1st tranche) at 5% concessional interest. Rs 2 lakh (2nd tranche) for those who repay the first loan." },
              { title: "Digital Transaction Support", desc: "Rs 1 per digital transaction incentive (up to 100 transactions per month) to encourage UPI adoption." },
              { title: "Market Linkage", desc: "Support for GeM portal onboarding, e-commerce platforms, and participation in trade fairs." },
            ].map((b, i) => (
              <div key={i} className="bg-amber-50 rounded-xl border border-amber-100 p-4">
                <h3 className="font-semibold text-gray-900 mb-1">{b.title}</h3>
                <p className="text-sm text-gray-600">{b.desc}</p>
              </div>
            ))}
          </div>
        </div>

        <AdUnit />

        <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-6 sm:p-8">
          <h2 className="text-xl font-bold text-gray-900 mb-4">Eligible Trades (18)</h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
            {trades.map((trade, i) => (
              <div key={i} className="bg-gray-50 rounded-lg px-3 py-2 text-sm text-gray-700">{trade}</div>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-6 sm:p-8">
          <h2 className="text-xl font-bold text-gray-900 mb-4">Eligibility</h2>
          <ul className="space-y-2 text-gray-700">
            <li className="flex items-start gap-2"><span className="w-1.5 h-1.5 bg-amber-600 rounded-full mt-2 flex-shrink-0"></span>Artisan or craftsperson working in one of the 18 eligible trades</li>
            <li className="flex items-start gap-2"><span className="w-1.5 h-1.5 bg-amber-600 rounded-full mt-2 flex-shrink-0"></span>Must be working with hands and tools in an unorganized / self-employed capacity</li>
            <li className="flex items-start gap-2"><span className="w-1.5 h-1.5 bg-amber-600 rounded-full mt-2 flex-shrink-0"></span>Minimum age: 18 years</li>
            <li className="flex items-start gap-2"><span className="w-1.5 h-1.5 bg-amber-600 rounded-full mt-2 flex-shrink-0"></span>Should not have availed PMEGP, PM SVANidhi, or Mudra loans in the past 5 years</li>
            <li className="flex items-start gap-2"><span className="w-1.5 h-1.5 bg-amber-600 rounded-full mt-2 flex-shrink-0"></span>Only one person per family is eligible for the scheme</li>
          </ul>
        </div>

        <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-6 sm:p-8">
          <h2 className="text-xl font-bold text-gray-900 mb-4">How to Register</h2>
          <div className="space-y-4">
            {[
              "Visit the nearest Common Service Centre (CSC) or the official portal pmvishwakarma.gov.in",
              "Complete Aadhaar-based biometric verification at CSC",
              "Fill in details: trade, years of experience, bank account, mobile number",
              "After verification, receive your PM Vishwakarma certificate and ID card",
              "Enroll for skill training at the designated training centre near you",
              "Apply for toolkit incentive and credit after completing basic training"
            ].map((step, i) => (
              <div key={i} className="flex gap-4">
                <div className="w-8 h-8 bg-amber-100 rounded-full flex items-center justify-center flex-shrink-0"><span className="text-sm font-bold text-amber-700">{i + 1}</span></div>
                <p className="text-gray-700 text-sm pt-1">{step}</p>
              </div>
            ))}
          </div>
        </div>

        <AdUnit />

        <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-6 sm:p-8">
          <h2 className="text-xl font-bold text-gray-900 mb-4">Frequently Asked Questions</h2>
          <div className="space-y-4">
            <div><h3 className="font-medium text-gray-900 mb-1">What is the loan interest rate under PM Vishwakarma?</h3><p className="text-sm text-gray-600">The loan is provided at a concessional rate of 5% per annum. The government subsidizes the difference between the actual cost of credit and 5% — currently 8% interest subvention on a Rs 1 lakh (Tier 1) loan.</p></div>
            <div className="border-t border-gray-100 pt-4"><h3 className="font-medium text-gray-900 mb-1">Is there any income limit to avail PM Vishwakarma?</h3><p className="text-sm text-gray-600">No specific income limit has been prescribed. The scheme is intended for self-employed artisans and craftspeople in the 18 eligible trades regardless of income level.</p></div>
          </div>
        </div>
      </div>
    </div>
  );
}
