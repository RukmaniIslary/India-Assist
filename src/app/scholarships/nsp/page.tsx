import Link from "next/link";
import { Metadata } from "next";
import { GraduationCap, ExternalLink } from "lucide-react";
import AdUnit from "@/components/AdUnit";

export const metadata: Metadata = {
  title: "National Scholarship Portal (NSP) - Apply, Eligibility & Deadlines 2025",
  description: "Complete guide to National Scholarship Portal. All central and state scholarships on one platform. How to register, apply, check status, and renew NSP scholarships.",
  alternates: { canonical: "https://indiaassist.online/scholarships/nsp" },
};

const schemes = [
  { name: "Post Matric Scholarship for SC", ministry: "MoSJE", amount: "Full tuition + Rs 570–1,200/month maintenance" },
  { name: "Post Matric Scholarship for OBC", ministry: "MoSJE", amount: "Up to Rs 25,000 per year" },
  { name: "Pre Matric Scholarship for SC/ST", ministry: "TRIBAL Affairs", amount: "Rs 150–350/month + book grant" },
  { name: "Central Sector Scholarship (CSSS)", ministry: "MoE", amount: "Rs 10,000–20,000/year" },
  { name: "AICTE Pragati (Girls in Tech)", ministry: "AICTE", amount: "Rs 50,000/year" },
  { name: "AICTE Saksham (Differently Abled)", ministry: "AICTE", amount: "Rs 50,000/year" },
  { name: "PM Scholarship for Ex-Servicemen", ministry: "DESW", amount: "Rs 3,000–3,600/month" },
  { name: "Scholarship for Minorities (Pre-Matric)", ministry: "MoMA", amount: "Rs 1,000–10,700/year" },
  { name: "Scholarship for Minorities (Post-Matric)", ministry: "MoMA", amount: "Up to Rs 25,000/year" },
];

export default function NSPPage() {
  return (
    <div className="bg-gray-50 min-h-screen">
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <nav className="text-sm text-gray-500 mb-3">
            <Link href="/" className="hover:text-blue-700">Home</Link>
            <span className="mx-2">/</span>
            <Link href="/scholarships" className="hover:text-blue-700">Scholarships</Link>
            <span className="mx-2">/</span>
            <span className="text-gray-900 font-medium">National Scholarship Portal</span>
          </nav>
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-indigo-700 rounded-xl flex items-center justify-center">
              <GraduationCap className="w-5 h-5 text-white" />
            </div>
            <div>
              <h1 className="text-2xl sm:text-3xl font-bold text-gray-900">National Scholarship Portal (NSP)</h1>
              <p className="text-gray-600 mt-0.5">Single-window for all central and state government scholarships. Apply October–November.</p>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
        <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-6 sm:p-8">
          <h2 className="text-xl font-bold text-gray-900 mb-4">About NSP</h2>
          <p className="text-gray-700 leading-relaxed mb-4">The National Scholarship Portal (NSP) is a one-stop solution launched in 2015 by the Ministry of Electronics and IT and the National Informatics Centre. It hosts scholarships from multiple central government ministries as well as state governments. Students can apply for all eligible scholarships through a single registration and application process.</p>
          <p className="text-gray-700 leading-relaxed">Scholarships are disbursed directly to Aadhaar-linked bank accounts via DBT (Direct Benefit Transfer), eliminating intermediaries. The portal handles pre-matric, post-matric, merit-based, technical, minority, and category-specific scholarships.</p>
          <div className="mt-6 flex flex-wrap gap-3">
            <a href="https://scholarships.gov.in" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 px-4 py-2 bg-blue-700 text-white text-sm font-medium rounded-lg hover:bg-blue-800 transition-colors">Apply at scholarships.gov.in <ExternalLink className="w-4 h-4" /></a>
          </div>
        </div>

        <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-6 sm:p-8">
          <h2 className="text-xl font-bold text-gray-900 mb-4">Major Schemes on NSP</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead><tr className="bg-gray-50 border-b border-gray-200"><th className="text-left py-3 px-3 font-semibold text-gray-900">Scholarship</th><th className="text-left py-3 px-3 font-semibold text-gray-900">Ministry</th><th className="text-left py-3 px-3 font-semibold text-gray-900">Amount</th></tr></thead>
              <tbody className="divide-y divide-gray-100">
                {schemes.map((s, i) => <tr key={i}><td className="py-3 px-3 text-gray-700">{s.name}</td><td className="py-3 px-3 text-gray-500 text-xs">{s.ministry}</td><td className="py-3 px-3 font-medium text-green-700 text-xs">{s.amount}</td></tr>)}
              </tbody>
            </table>
          </div>
        </div>

        <AdUnit />

        <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-6 sm:p-8">
          <h2 className="text-xl font-bold text-gray-900 mb-4">How to Register and Apply on NSP</h2>
          <div className="space-y-4">
            {["Go to scholarships.gov.in and click 'New Registration'. Select your state and read the instructions.", "Register with your mobile number, Aadhaar, name, and date of birth. An OTP will be sent for verification.", "Log in with your registration ID and password. Complete your profile with academic and bank details.", "Browse available scholarships and check eligibility. Click 'Apply' on the scheme you are eligible for.", "Fill the scholarship-specific form. Upload required documents (income certificate, caste certificate, marks, bonafide letter).", "Submit and note the application ID. Track status under 'Application Status' once institute verifies your details."].map((step, i) => (
              <div key={i} className="flex gap-4">
                <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0"><span className="text-sm font-bold text-blue-700">{i + 1}</span></div>
                <p className="text-gray-700 text-sm pt-1">{step}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-6 sm:p-8">
          <h2 className="text-xl font-bold text-gray-900 mb-4">Frequently Asked Questions</h2>
          <div className="space-y-4">
            <div><h3 className="font-medium text-gray-900 mb-1">When does NSP open every year?</h3><p className="text-sm text-gray-600">NSP typically opens for fresh applications in August–September and closes in October–November. Renewal applications for continuing students open slightly earlier. Check the portal for exact dates as they vary by year and scheme.</p></div>
            <div className="border-t border-gray-100 pt-4"><h3 className="font-medium text-gray-900 mb-1">Can I apply for multiple scholarships?</h3><p className="text-sm text-gray-600">The NSP guidelines generally permit a student to receive only one post-matric scholarship at a time. However, you can apply for multiple scholarships and the system will process eligibility. The institution verifying your application typically ensures no double-benefit.</p></div>
            <div className="border-t border-gray-100 pt-4"><h3 className="font-medium text-gray-900 mb-1">Why is my payment pending even though my application is approved?</h3><p className="text-sm text-gray-600">Most common reasons: Aadhaar not linked to bank account, incorrect IFSC code, name mismatch between Aadhaar and bank, or account dormant. Check under &apos;Payment Status&apos; on NSP and correct the issue through your institution or directly on the portal.</p></div>
          </div>
        </div>
      </div>
    </div>
  );
}
