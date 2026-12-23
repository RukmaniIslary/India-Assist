import Link from "next/link";
import { Metadata } from "next";
import { FileText } from "lucide-react";
import AdUnit from "@/components/AdUnit";

export const metadata: Metadata = {
  title: "Domicile Certificate - How to Apply, Documents & State Links 2025",
  description: "Complete guide to domicile (residence) certificate in India. Required documents, application process via e-District portals, when it is needed, and state-wise application links.",
  alternates: { canonical: "https://indiaassist.online/documents/domicile-certificate" },
};

export default function DomicileCertificatePage() {
  return (
    <div className="bg-gray-50 min-h-screen">
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <nav className="text-sm text-gray-500 mb-3">
            <Link href="/" className="hover:text-blue-700">Home</Link>
            <span className="mx-2">/</span>
            <Link href="/documents" className="hover:text-blue-700">Documents</Link>
            <span className="mx-2">/</span>
            <span className="text-gray-900 font-medium">Domicile Certificate</span>
          </nav>
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-br from-teal-600 to-cyan-700 rounded-xl flex items-center justify-center">
              <FileText className="w-5 h-5 text-white" />
            </div>
            <div>
              <h1 className="text-2xl sm:text-3xl font-bold text-gray-900">Domicile Certificate</h1>
              <p className="text-gray-600 mt-0.5">Proof of permanent residence in a state, required for state-specific reservations and schemes</p>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
        <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-6 sm:p-8">
          <div className="grid sm:grid-cols-3 gap-4 mb-6">
            <div className="bg-teal-50 rounded-xl p-4 text-center"><p className="text-xs text-gray-500">Processing Time</p><p className="text-lg font-bold text-gray-900">7–21 days</p></div>
            <div className="bg-green-50 rounded-xl p-4 text-center"><p className="text-xs text-gray-500">Fee</p><p className="text-lg font-bold text-gray-900">Rs 10–50</p></div>
            <div className="bg-blue-50 rounded-xl p-4 text-center"><p className="text-xs text-gray-500">Validity</p><p className="text-lg font-bold text-gray-900">Usually permanent</p></div>
          </div>
          <h2 className="text-xl font-bold text-gray-900 mb-4">What is a Domicile Certificate?</h2>
          <p className="text-gray-700 leading-relaxed mb-4">A Domicile Certificate (also called a Residence Certificate or Bonafide Resident Certificate) is an official document issued by the state government certifying that you are a permanent resident of that state. Each state has its own rules for what qualifies a person as a domicile — typically residence for a specified number of years (3–10 years depending on the state).</p>
          <p className="text-gray-700 leading-relaxed">Domicile requirements and rules vary significantly between states. Some states have strong domicile policies that prioritize state residents for government jobs and educational seats, while others do not.</p>
        </div>

        <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-6 sm:p-8">
          <h2 className="text-xl font-bold text-gray-900 mb-4">When is a Domicile Certificate Required?</h2>
          <ul className="space-y-2 text-gray-700">
            {["State government job applications — many states require domicile proof for state cadre posts", "Admission to state universities, medical colleges, and engineering colleges under state quota", "State scholarship applications and fee concessions in state institutions", "State-specific government scheme benefits (ration card, housing, etc.)", "Marriage registration in certain states", "Purchasing agricultural land in some states (e.g., Himachal Pradesh, Uttarakhand)"].map((item, i) => (
              <li key={i} className="flex items-start gap-2"><span className="w-1.5 h-1.5 bg-teal-600 rounded-full mt-2 flex-shrink-0"></span><span>{item}</span></li>
            ))}
          </ul>
        </div>

        <AdUnit />

        <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-6 sm:p-8">
          <h2 className="text-xl font-bold text-gray-900 mb-4">Documents Required</h2>
          <div className="grid sm:grid-cols-2 gap-6">
            <div>
              <h3 className="font-semibold text-gray-800 mb-2">Identity Proof</h3>
              <ul className="space-y-1 text-sm text-gray-700">
                <li>• Aadhaar card</li>
                <li>• Voter ID card</li>
                <li>• PAN card</li>
                <li>• Passport</li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold text-gray-800 mb-2">Residence / Stay Proof</h3>
              <ul className="space-y-1 text-sm text-gray-700">
                <li>• Aadhaar card (with current address)</li>
                <li>• Ration card</li>
                <li>• Voter ID with current address</li>
                <li>• Property records / house tax receipt</li>
                <li>• Electricity / water bill (minimum 3–5 years old)</li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold text-gray-800 mb-2">Proof of Length of Residence</h3>
              <ul className="space-y-1 text-sm text-gray-700">
                <li>• School / college certificates showing state address over the years</li>
                <li>• Bank statements showing state address</li>
                <li>• Employment records</li>
                <li>• Parent&apos;s domicile (if applying as son / daughter)</li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold text-gray-800 mb-2">Other</h3>
              <ul className="space-y-1 text-sm text-gray-700">
                <li>• Passport size photograph</li>
                <li>• Self-declaration affidavit (most states require)</li>
                <li>• Application form</li>
              </ul>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-6 sm:p-8">
          <h2 className="text-xl font-bold text-gray-900 mb-4">How to Apply</h2>
          <div className="space-y-4">
            {[
              "Visit your state's e-District portal or search '[state name] domicile certificate online' to find the official application page.",
              "Register with your Aadhaar-linked mobile number and log in.",
              "Find 'Domicile Certificate' or 'Residence Certificate' under Revenue or General Administration department.",
              "Fill the form with personal details, residential history, and upload supporting documents.",
              "Pay the fee online (Rs 10–50 depending on state).",
              "After verification (which may include a Patwari or police report in some states), the certificate is issued — download digitally or collect from office."
            ].map((step, i) => (
              <div key={i} className="flex gap-4">
                <div className="w-8 h-8 bg-teal-100 rounded-full flex items-center justify-center flex-shrink-0"><span className="text-sm font-bold text-teal-700">{i + 1}</span></div>
                <p className="text-gray-700 text-sm pt-1">{step}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-6 sm:p-8">
          <h2 className="text-xl font-bold text-gray-900 mb-4">State-wise Residence Requirements</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead><tr className="bg-gray-50 border-b border-gray-200"><th className="text-left py-3 px-3 font-semibold text-gray-900">State</th><th className="text-left py-3 px-3 font-semibold text-gray-900">Minimum Residence Required</th></tr></thead>
              <tbody className="divide-y divide-gray-100">
                <tr><td className="py-3 px-3 text-gray-700">Uttar Pradesh</td><td className="py-3 px-3">Born in UP, or residing for 3+ years; or parent is permanent resident</td></tr>
                <tr><td className="py-3 px-3 text-gray-700">Maharashtra</td><td className="py-3 px-3">15 years of continuous residence in Maharashtra</td></tr>
                <tr><td className="py-3 px-3 text-gray-700">Rajasthan</td><td className="py-3 px-3">Born in Rajasthan, or residing for 10+ years</td></tr>
                <tr><td className="py-3 px-3 text-gray-700">Karnataka</td><td className="py-3 px-3">Born in Karnataka, or residing for 15 years</td></tr>
                <tr><td className="py-3 px-3 text-gray-700">Himachal Pradesh</td><td className="py-3 px-3">Born in HP, or 10 years of residence. Specific rules for land purchase.</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-gray-500 mt-3">Rules vary significantly and change over time. Always verify current requirements with your state revenue department or tehsil office.</p>
        </div>

        <AdUnit />

        <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-6 sm:p-8">
          <h2 className="text-xl font-bold text-gray-900 mb-4">Frequently Asked Questions</h2>
          <div className="space-y-4">
            <div><h3 className="font-medium text-gray-900 mb-1">Can I have domicile certificates from two states?</h3><p className="text-sm text-gray-600">Technically, a person can have domicile in only one state at a time. However, in practice, since there is no central database, some people hold certificates from multiple states. This is not legally permissible and can result in cancellation if discovered during document verification.</p></div>
            <div className="border-t border-gray-100 pt-4"><h3 className="font-medium text-gray-900 mb-1">Is a domicile certificate the same as a residential certificate?</h3><p className="text-sm text-gray-600">The terms are often used interchangeably in India. A residential certificate typically proves current residence for a short period, while a domicile certificate proves permanent residence in a state over a longer period. The specific document required depends on the institution or scheme asking for it.</p></div>
          </div>
        </div>
      </div>
    </div>
  );
}
