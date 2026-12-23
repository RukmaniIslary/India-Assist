import Link from "next/link";
import { Metadata } from "next";
import { GraduationCap, ExternalLink } from "lucide-react";
import AdUnit from "@/components/AdUnit";

export const metadata: Metadata = {
  title: "PM Scholarship Scheme (PMSS) - For Ex-Servicemen Wards 2025",
  description: "PM Scholarship Scheme gives Rs 3,000–3,600/month to wards and widows of ex-servicemen, CAPF, and RPF. Eligibility, application on KSB portal, documents required.",
  alternates: { canonical: "https://indiaassist.online/scholarships/pm-scholarship" },
};

export default function PMScholarshipPage() {
  return (
    <div className="bg-gray-50 min-h-screen">
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <nav className="text-sm text-gray-500 mb-3">
            <Link href="/" className="hover:text-blue-700">Home</Link>
            <span className="mx-2">/</span>
            <Link href="/scholarships" className="hover:text-blue-700">Scholarships</Link>
            <span className="mx-2">/</span>
            <span className="text-gray-900 font-medium">PM Scholarship Scheme</span>
          </nav>
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-br from-blue-800 to-indigo-800 rounded-xl flex items-center justify-center">
              <GraduationCap className="w-5 h-5 text-white" />
            </div>
            <div>
              <h1 className="text-2xl sm:text-3xl font-bold text-gray-900">PM Scholarship Scheme (PMSS)</h1>
              <p className="text-gray-600 mt-0.5">Rs 3,000–3,600/month for wards and widows of ex-servicemen, CAPF and RPF personnel</p>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
        <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-6 sm:p-8">
          <div className="grid sm:grid-cols-3 gap-4 mb-6">
            <div className="bg-blue-50 rounded-xl p-4 text-center"><p className="text-xs text-gray-500">Boys</p><p className="text-lg font-bold text-gray-900">Rs 3,000/month</p></div>
            <div className="bg-indigo-50 rounded-xl p-4 text-center"><p className="text-xs text-gray-500">Girls</p><p className="text-lg font-bold text-gray-900">Rs 3,600/month</p></div>
            <div className="bg-violet-50 rounded-xl p-4 text-center"><p className="text-xs text-gray-500">Annual Seats</p><p className="text-lg font-bold text-gray-900">5,500</p></div>
          </div>
          <h2 className="text-xl font-bold text-gray-900 mb-4">About the Scheme</h2>
          <p className="text-gray-700 leading-relaxed mb-4">The Prime Minister&apos;s Scholarship Scheme (PMSS) is administered by the Kendriya Sainik Board (KSB), Ministry of Defence. It provides financial support for professional degree courses to wards and widows of Ex-Servicemen (ESM) and Ex-Coast Guardsmen of the Indian Armed Forces, as well as wards of Central Armed Police Forces (CAPF) and Railway Protection Force (RPF) personnel who died or were disabled in service.</p>
          <div className="mt-6 flex flex-wrap gap-3">
            <a href="https://ksb.gov.in" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 px-4 py-2 bg-blue-800 text-white text-sm font-medium rounded-lg hover:bg-blue-900 transition-colors">KSB Portal <ExternalLink className="w-4 h-4" /></a>
          </div>
        </div>

        <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-6 sm:p-8">
          <h2 className="text-xl font-bold text-gray-900 mb-4">Eligibility</h2>
          <div className="space-y-4">
            <div>
              <h3 className="font-semibold text-gray-800 mb-2">Who is eligible to apply:</h3>
              <ul className="space-y-2 text-gray-700 text-sm">
                <li className="flex items-start gap-2"><span className="w-1.5 h-1.5 bg-blue-600 rounded-full mt-2 flex-shrink-0"></span>Wards (sons and daughters) of Ex-Servicemen / Ex-Coastguardsmen</li>
                <li className="flex items-start gap-2"><span className="w-1.5 h-1.5 bg-blue-600 rounded-full mt-2 flex-shrink-0"></span>Widows of Ex-Servicemen</li>
                <li className="flex items-start gap-2"><span className="w-1.5 h-1.5 bg-blue-600 rounded-full mt-2 flex-shrink-0"></span>Wards of CAPF / RPF personnel killed or permanently disabled in service</li>
                <li className="flex items-start gap-2"><span className="w-1.5 h-1.5 bg-blue-600 rounded-full mt-2 flex-shrink-0"></span>Minimum 60% marks in Class 12 / Diploma for initial application</li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold text-gray-800 mb-2">Eligible Courses:</h3>
              <p className="text-sm text-gray-600">BE/B.Tech, BDS, MBBS, BPharm, BHM, B.Sc (Agriculture/Nursing/Hospitality), MBA, MCA, B.Ed, LLB, and other professional courses. Regular courses (not correspondence / distance) only.</p>
            </div>
          </div>
        </div>

        <AdUnit />

        <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-6 sm:p-8">
          <h2 className="text-xl font-bold text-gray-900 mb-4">Documents Required</h2>
          <ul className="space-y-2 text-gray-700 text-sm">
            {["PPO (Pension Payment Order) or service particulars of ex-serviceman", "Discharge book / service record", "Aadhaar card of applicant", "Class 12 / last qualifying exam mark sheet", "College admission letter / bonafide certificate", "Income certificate (family income)", "Bank account details (applicant's account)", "Photograph"].map((doc, i) => (
              <li key={i} className="flex items-start gap-2"><span className="w-1.5 h-1.5 bg-blue-600 rounded-full mt-2 flex-shrink-0"></span><span>{doc}</span></li>
            ))}
          </ul>
        </div>

        <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-6 sm:p-8">
          <h2 className="text-xl font-bold text-gray-900 mb-4">How to Apply</h2>
          <p className="text-gray-700 text-sm mb-4">Applications for PMSS are submitted through the KSB portal (ksb.gov.in) during the application window, which typically opens in June and closes in October. Fresh applications and renewals are submitted separately.</p>
          <div className="space-y-3">
            {["Register on ksb.gov.in. ESM must register first with their service details.", "Log in and fill the PMSS application form for ward / widow.", "Upload all required documents as per the portal guidelines.", "Submit before the deadline. The ZSB (Zila Sainik Board) of your district verifies the application.", "Scholarship is credited to the applicant's bank account per semester."].map((step, i) => (
              <div key={i} className="flex gap-3">
                <div className="w-6 h-6 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5"><span className="text-xs font-bold text-blue-700">{i + 1}</span></div>
                <p className="text-sm text-gray-700">{step}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-6 sm:p-8">
          <h2 className="text-xl font-bold text-gray-900 mb-4">Frequently Asked Questions</h2>
          <div className="space-y-4">
            <div><h3 className="font-medium text-gray-900 mb-1">Can I apply if my parent served in paramilitary (CRPF, BSF, etc.)?</h3><p className="text-sm text-gray-600">The PMSS under KSB covers only wards of Armed Forces (Army, Navy, Air Force) and Coast Guard personnel. Wards of CAPF (CRPF, BSF, ITBP, CISF, SSB) personnel killed or disabled in service are eligible under a separate component with 2,000 seats annually.</p></div>
            <div className="border-t border-gray-100 pt-4"><h3 className="font-medium text-gray-900 mb-1">Is there an income limit?</h3><p className="text-sm text-gray-600">There is no strict income cap, but preference is given to applicants from lower-income ESM families, children of deceased / disabled ESM, and those with higher academic merit. The selection is merit-cum-means based.</p></div>
          </div>
        </div>
      </div>
    </div>
  );
}
