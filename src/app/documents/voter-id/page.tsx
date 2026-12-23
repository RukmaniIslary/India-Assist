import Link from "next/link";
import { Metadata } from "next";
import { FileText, ExternalLink } from "lucide-react";
import AdUnit from "@/components/AdUnit";

export const metadata: Metadata = {
  title: "Voter ID Card (EPIC) - Apply, Correction, Download Online 2025",
  description: "Complete guide to Voter ID card (EPIC) in India. How to apply for new voter ID, correct details, check voter list, download e-EPIC, and transfer voter registration.",
  alternates: { canonical: "https://indiaassist.online/documents/voter-id" },
};

export default function VoterIDPage() {
  return (
    <div className="bg-gray-50 min-h-screen">
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <nav className="text-sm text-gray-500 mb-3">
            <Link href="/" className="hover:text-blue-700">Home</Link>
            <span className="mx-2">/</span>
            <Link href="/documents" className="hover:text-blue-700">Documents</Link>
            <span className="mx-2">/</span>
            <span className="text-gray-900 font-medium">Voter ID Card</span>
          </nav>
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-indigo-700 rounded-xl flex items-center justify-center">
              <FileText className="w-5 h-5 text-white" />
            </div>
            <div>
              <h1 className="text-2xl sm:text-3xl font-bold text-gray-900">Voter ID Card (EPIC)</h1>
              <p className="text-gray-600 mt-0.5">Apply online, correct details, download e-EPIC and check electoral roll</p>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
        <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-6 sm:p-8">
          <div className="grid sm:grid-cols-3 gap-4 mb-6">
            <div className="bg-blue-50 rounded-xl p-4 text-center"><p className="text-xs text-gray-500">Processing Time</p><p className="text-lg font-bold text-gray-900">15–30 days</p></div>
            <div className="bg-green-50 rounded-xl p-4 text-center"><p className="text-xs text-gray-500">Fee</p><p className="text-lg font-bold text-gray-900">Free</p></div>
            <div className="bg-violet-50 rounded-xl p-4 text-center"><p className="text-xs text-gray-500">Eligibility Age</p><p className="text-lg font-bold text-gray-900">18+ years</p></div>
          </div>
          <h2 className="text-xl font-bold text-gray-900 mb-4">What is EPIC?</h2>
          <p className="text-gray-700 leading-relaxed">The Elector Photo Identity Card (EPIC), commonly called Voter ID, is issued by the Election Commission of India to every registered voter. It is mandatory for voting in elections and also widely accepted as address and identity proof for various purposes — opening bank accounts, applying for other documents, and KYC verification.</p>
          <div className="mt-6 flex flex-wrap gap-3">
            <a href="https://voters.eci.gov.in" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 px-4 py-2 bg-blue-700 text-white text-sm font-medium rounded-lg hover:bg-blue-800 transition-colors">Voter Portal (ECI) <ExternalLink className="w-4 h-4" /></a>
            <a href="https://nvsp.in" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 px-4 py-2 border border-blue-700 text-blue-700 text-sm font-medium rounded-lg hover:bg-blue-50 transition-colors">NVSP Portal <ExternalLink className="w-4 h-4" /></a>
          </div>
        </div>

        <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-6 sm:p-8">
          <h2 className="text-xl font-bold text-gray-900 mb-4">Eligibility to Register as a Voter</h2>
          <ul className="space-y-2 text-gray-700">
            <li className="flex items-start gap-2"><span className="w-1.5 h-1.5 bg-blue-600 rounded-full mt-2 flex-shrink-0"></span>Indian citizen aged 18 years or above</li>
            <li className="flex items-start gap-2"><span className="w-1.5 h-1.5 bg-blue-600 rounded-full mt-2 flex-shrink-0"></span>Ordinary resident of the constituency where you wish to register</li>
            <li className="flex items-start gap-2"><span className="w-1.5 h-1.5 bg-blue-600 rounded-full mt-2 flex-shrink-0"></span>Not a declared insolvent, not of unsound mind, and not disqualified under any law</li>
            <li className="flex items-start gap-2"><span className="w-1.5 h-1.5 bg-blue-600 rounded-full mt-2 flex-shrink-0"></span>Turning 18 by 1st January, 1st April, 1st July, or 1st October of the qualifying year (four qualifying dates from 2023)</li>
          </ul>
        </div>

        <AdUnit />

        <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-6 sm:p-8">
          <h2 className="text-xl font-bold text-gray-900 mb-4">How to Apply for New Voter ID</h2>
          <div className="space-y-4">
            {[
              { title: "Online (Recommended)", desc: "Visit voters.eci.gov.in. Register or log in. Select 'New Voter Registration' (Form 6). Fill in personal details and upload documents." },
              { title: "Through Voter Helpline App", desc: "Download the 'Voter Helpline' app (Android/iOS). Fill Form 6 and submit." },
              { title: "Offline at BLO/ERO Office", desc: "Visit your local Booth Level Officer (BLO) or Electoral Registration Officer (ERO) with Form 6 and supporting documents." },
            ].map((step, i) => (
              <div key={i} className="bg-gray-50 rounded-xl p-4">
                <h3 className="font-semibold text-gray-900 mb-1">{step.title}</h3>
                <p className="text-sm text-gray-600">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-6 sm:p-8">
          <h2 className="text-xl font-bold text-gray-900 mb-4">Documents Required</h2>
          <div className="grid sm:grid-cols-2 gap-6">
            <div>
              <h3 className="font-semibold text-gray-800 mb-2">Age Proof (any one)</h3>
              <ul className="space-y-1 text-sm text-gray-700">
                <li>• Birth certificate</li>
                <li>• School leaving certificate / Class 10 mark sheet</li>
                <li>• Passport</li>
                <li>• Aadhaar card</li>
                <li>• PAN card</li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold text-gray-800 mb-2">Address Proof (any one)</h3>
              <ul className="space-y-1 text-sm text-gray-700">
                <li>• Aadhaar card</li>
                <li>• Passport</li>
                <li>• Bank passbook with photo</li>
                <li>• Ration card</li>
                <li>• Latest utility bill (electricity / telephone)</li>
              </ul>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-6 sm:p-8">
          <h2 className="text-xl font-bold text-gray-900 mb-4">Other Services</h2>
          <div className="grid sm:grid-cols-2 gap-4">
            {[
              { title: "Download e-EPIC", desc: "Download digital Voter ID (e-EPIC) as PDF from voters.eci.gov.in. Must have mobile number linked to your voter registration." },
              { title: "Correct Name / Address", desc: "Use Form 8 on the voter portal to correct errors in your name, address, photo, or date of birth." },
              { title: "Transfer to New Constituency", desc: "If you have moved, use Form 8A to transfer your voter registration to your new address / constituency." },
              { title: "Check Electoral Roll", desc: "Search your name in the Electoral Roll on electoralsearch.eci.gov.in using EPIC number or personal details." },
            ].map((item, i) => (
              <div key={i} className="bg-blue-50 rounded-xl border border-blue-100 p-4">
                <h3 className="font-semibold text-gray-900 mb-1">{item.title}</h3>
                <p className="text-sm text-gray-600">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>

        <AdUnit />

        <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-6 sm:p-8">
          <h2 className="text-xl font-bold text-gray-900 mb-4">Frequently Asked Questions</h2>
          <div className="space-y-4">
            <div><h3 className="font-medium text-gray-900 mb-1">What is the cutoff date to register to vote in an election?</h3><p className="text-sm text-gray-600">You must be registered before the last date for submission of nominations for that election. This varies by election. For general elections, the voter roll is typically frozen about 3 months before polling. Check the ECI website for specific timelines.</p></div>
            <div className="border-t border-gray-100 pt-4"><h3 className="font-medium text-gray-900 mb-1">Can I vote with just the e-EPIC (digital Voter ID)?</h3><p className="text-sm text-gray-600">Yes. The Election Commission accepts e-EPIC as valid identification at polling booths. You can download it from the voter portal and use it on your phone or as a printed copy.</p></div>
            <div className="border-t border-gray-100 pt-4"><h3 className="font-medium text-gray-900 mb-1">How do I check if my Voter ID application was approved?</h3><p className="text-sm text-gray-600">Log in to voters.eci.gov.in with the same account used to apply and check the application status. You can also track using the reference number sent to your registered mobile number at the time of application.</p></div>
          </div>
        </div>
      </div>
    </div>
  );
}
