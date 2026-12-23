import Link from "next/link";
import { Metadata } from "next";
import { Landmark, ExternalLink } from "lucide-react";
import AdUnit from "@/components/AdUnit";

export const metadata: Metadata = {
  title: "PM Ujjwala Yojana - Free LPG Connection Eligibility & Application 2025",
  description: "Complete guide to Pradhan Mantri Ujjwala Yojana (PMUY). Free LPG gas connection for BPL women, eligibility, documents required, how to apply, and subsidy details.",
  alternates: { canonical: "https://indiaassist.online/schemes/pm-ujjwala" },
};

export default function PMUjjwalaPage() {
  return (
    <div className="bg-gray-50 min-h-screen">
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <nav className="text-sm text-gray-500 mb-3">
            <Link href="/" className="hover:text-blue-700">Home</Link>
            <span className="mx-2">/</span>
            <Link href="/schemes" className="hover:text-blue-700">Schemes</Link>
            <span className="mx-2">/</span>
            <span className="text-gray-900 font-medium">PM Ujjwala Yojana</span>
          </nav>
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-br from-orange-500 to-red-600 rounded-xl flex items-center justify-center">
              <Landmark className="w-5 h-5 text-white" />
            </div>
            <div>
              <h1 className="text-2xl sm:text-3xl font-bold text-gray-900">PM Ujjwala Yojana (PMUY)</h1>
              <p className="text-gray-600 mt-0.5">Free LPG gas connection for women from BPL and underprivileged families</p>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
        <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-6 sm:p-8">
          <h2 className="text-xl font-bold text-gray-900 mb-4">About PM Ujjwala Yojana</h2>
          <p className="text-gray-700 leading-relaxed mb-4">Pradhan Mantri Ujjwala Yojana (PMUY) was launched on 1 May 2016 with the goal of replacing unclean cooking fuels — wood, coal, kerosene — with clean LPG across rural India. The scheme provides a free LPG connection (covering the deposit, stove, and first refill) to women from BPL and other underprivileged categories. As of 2025, over 10 crore connections have been provided.</p>
          <p className="text-gray-700 leading-relaxed">Ujjwala 2.0, launched in August 2021, extended the scheme to include migrant workers and other categories not covered in the original, allowing applications without a permanent address.</p>
          <div className="mt-6">
            <a href="https://www.pmuy.gov.in" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 px-4 py-2 bg-orange-600 text-white text-sm font-medium rounded-lg hover:bg-orange-700 transition-colors">Official Portal <ExternalLink className="w-4 h-4" /></a>
          </div>
        </div>

        <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-6 sm:p-8">
          <h2 className="text-xl font-bold text-gray-900 mb-4">Benefits Under the Scheme</h2>
          <div className="grid sm:grid-cols-2 gap-4">
            {[
              { title: "Free LPG Connection", desc: "No deposit required for the cylinder and pressure regulator. The cost is borne by the government." },
              { title: "Free First Refill", desc: "The first LPG refill is free, allowing immediate use upon connection installation." },
              { title: "Free Hot Plate / Stove", desc: "A free gas stove is provided along with the connection. Alternatively, a loan can be taken for a stove of your choice." },
              { title: "LPG Subsidy (Pradhan Mantri Garib Kalyan)", desc: "PMUY beneficiaries also receive 12 subsidized refills per year at reduced prices under applicable subsidy schemes." },
            ].map((b, i) => (
              <div key={i} className="bg-orange-50 rounded-xl border border-orange-100 p-4">
                <h3 className="font-semibold text-gray-900 mb-1">{b.title}</h3>
                <p className="text-sm text-gray-600">{b.desc}</p>
              </div>
            ))}
          </div>
        </div>

        <AdUnit />

        <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-6 sm:p-8">
          <h2 className="text-xl font-bold text-gray-900 mb-4">Eligibility</h2>
          <div className="space-y-3">
            <h3 className="font-semibold text-gray-800">Who is eligible (Ujjwala 2.0):</h3>
            <ul className="space-y-2 text-gray-700">
              {["Women from BPL households as per SECC 2011 data", "SC/ST households", "Women from PM Awas Yojana (Gramin) beneficiary households", "Residents of forest areas under Forest Rights Act", "Women from tea garden tribes of Assam", "People from most backward classes (MBC) and EWS categories", "Migrants and families from other states without permanent local address (Ujjwala 2.0 addition)"].map((item, i) => (
                <li key={i} className="flex items-start gap-2"><span className="w-1.5 h-1.5 bg-orange-500 rounded-full mt-2 flex-shrink-0"></span><span>{item}</span></li>
              ))}
            </ul>
            <p className="text-sm text-gray-600 mt-4 bg-amber-50 border border-amber-200 rounded-lg p-3">The applicant must be an adult woman (18+ years). There should be no existing LPG connection in the household under any family member&apos;s name.</p>
          </div>
        </div>

        <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-6 sm:p-8">
          <h2 className="text-xl font-bold text-gray-900 mb-4">Documents Required</h2>
          <ul className="space-y-2 text-gray-700">
            {["Aadhaar card of the applicant woman", "Ration card or BPL list entry as proof of family income category", "Bank account passbook (Aadhaar-linked, for DBT subsidy)", "Passport size photograph", "Address proof (For Ujjwala 2.0 migrants: self-declaration is accepted in lieu of permanent address proof)"].map((doc, i) => (
              <li key={i} className="flex items-start gap-2"><span className="w-1.5 h-1.5 bg-orange-500 rounded-full mt-2 flex-shrink-0"></span><span>{doc}</span></li>
            ))}
          </ul>
        </div>

        <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-6 sm:p-8">
          <h2 className="text-xl font-bold text-gray-900 mb-4">How to Apply</h2>
          <div className="space-y-4">
            {["Visit your nearest LPG distributor (IndianOil, HP Gas, or Bharat Gas) or apply online at pmuy.gov.in.", "Fill in the PMUY application form with your personal and family details.", "Submit required documents: Aadhaar, bank passbook, BPL/ration card.", "Upon verification, the connection is installed at your home free of charge.", "To receive LPG subsidy on refills, ensure your Aadhaar is linked to your bank account for direct benefit transfer (DBT)."].map((step, i) => (
              <div key={i} className="flex gap-4">
                <div className="w-8 h-8 bg-orange-100 rounded-full flex items-center justify-center flex-shrink-0"><span className="text-sm font-bold text-orange-700">{i + 1}</span></div>
                <p className="text-gray-700 text-sm pt-1">{step}</p>
              </div>
            ))}
          </div>
        </div>

        <AdUnit />

        <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-6 sm:p-8">
          <h2 className="text-xl font-bold text-gray-900 mb-4">Frequently Asked Questions</h2>
          <div className="space-y-4">
            <div><h3 className="font-medium text-gray-900 mb-1">Can I apply if my husband already has an LPG connection?</h3><p className="text-sm text-gray-600">No. The rule is that there should be no existing LPG connection in the household. If your husband has an active LPG connection registered at the same address, you are not eligible for Ujjwala.</p></div>
            <div className="border-t border-gray-100 pt-4"><h3 className="font-medium text-gray-900 mb-1">What is the KYC process for PMUY?</h3><p className="text-sm text-gray-600">You need to link your Aadhaar with the LPG connection and your bank account for receiving DBT (Direct Benefit Transfer) subsidy on refills. This can be done at the LPG distributor or online through your oil company&apos;s app.</p></div>
          </div>
        </div>
      </div>
    </div>
  );
}
