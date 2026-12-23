import Link from "next/link";
import { Metadata } from "next";
import { GraduationCap, ExternalLink } from "lucide-react";
import AdUnit from "@/components/AdUnit";

export const metadata: Metadata = {
  title: "AICTE Pragati Scholarship for Girls - Eligibility, Rs 50,000 & Apply 2025",
  description: "AICTE Pragati Scholarship gives Rs 50,000/year to girl students in AICTE-approved technical courses. 5,000 seats annually. Eligibility, documents, and application on NSP.",
  alternates: { canonical: "https://indiaassist.online/scholarships/aicte-pragati" },
};

export default function AICTEPragatiPage() {
  return (
    <div className="bg-gray-50 min-h-screen">
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <nav className="text-sm text-gray-500 mb-3">
            <Link href="/" className="hover:text-blue-700">Home</Link>
            <span className="mx-2">/</span>
            <Link href="/scholarships" className="hover:text-blue-700">Scholarships</Link>
            <span className="mx-2">/</span>
            <span className="text-gray-900 font-medium">AICTE Pragati Scholarship</span>
          </nav>
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-br from-pink-500 to-rose-600 rounded-xl flex items-center justify-center">
              <GraduationCap className="w-5 h-5 text-white" />
            </div>
            <div>
              <h1 className="text-2xl sm:text-3xl font-bold text-gray-900">AICTE Pragati Scholarship for Girls</h1>
              <p className="text-gray-600 mt-0.5">Rs 50,000 per year for girl students in AICTE-approved technical institutions — 5,000 seats annually</p>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
        <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-6 sm:p-8">
          <div className="grid sm:grid-cols-3 gap-4 mb-6">
            <div className="bg-pink-50 rounded-xl p-4 text-center"><p className="text-xs text-gray-500">Annual Award</p><p className="text-lg font-bold text-gray-900">Rs 50,000</p></div>
            <div className="bg-rose-50 rounded-xl p-4 text-center"><p className="text-xs text-gray-500">Seats Per Year</p><p className="text-lg font-bold text-gray-900">5,000</p></div>
            <div className="bg-purple-50 rounded-xl p-4 text-center"><p className="text-xs text-gray-500">Income Limit</p><p className="text-lg font-bold text-gray-900">Rs 8 Lakh/year</p></div>
          </div>
          <h2 className="text-xl font-bold text-gray-900 mb-4">About AICTE Pragati</h2>
          <p className="text-gray-700 leading-relaxed mb-4">The AICTE Pragati Scholarship is awarded by the All India Council for Technical Education (AICTE) to girl students in the first year of technical courses at AICTE-approved institutions. The scholarship aims to increase female enrollment in technical education by providing financial support for tuition fees and other educational expenses. 5,000 fresh scholarships are awarded every year on a merit-cum-means basis.</p>
          <div className="mt-6"><a href="https://scholarships.gov.in" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 px-4 py-2 bg-pink-600 text-white text-sm font-medium rounded-lg hover:bg-pink-700 transition-colors">Apply on NSP <ExternalLink className="w-4 h-4" /></a></div>
        </div>

        <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-6 sm:p-8">
          <h2 className="text-xl font-bold text-gray-900 mb-4">Eligibility</h2>
          <ul className="space-y-2 text-gray-700">
            <li className="flex items-start gap-2"><span className="w-1.5 h-1.5 bg-pink-600 rounded-full mt-2 flex-shrink-0"></span>Female student admitted to 1st year of Degree or Diploma level technical program in an AICTE-approved institution</li>
            <li className="flex items-start gap-2"><span className="w-1.5 h-1.5 bg-pink-600 rounded-full mt-2 flex-shrink-0"></span>Lateral entry students in 2nd year are also eligible</li>
            <li className="flex items-start gap-2"><span className="w-1.5 h-1.5 bg-pink-600 rounded-full mt-2 flex-shrink-0"></span>Family income not exceeding Rs 8 lakh per annum from all sources</li>
            <li className="flex items-start gap-2"><span className="w-1.5 h-1.5 bg-pink-600 rounded-full mt-2 flex-shrink-0"></span>Not availing any other scholarship from central / state government</li>
            <li className="flex items-start gap-2"><span className="w-1.5 h-1.5 bg-pink-600 rounded-full mt-2 flex-shrink-0"></span>Eligible courses: B.E./B.Tech, B.Arch, B.Pharma, B.Plan, HMCT, MCA, MBA (from AICTE-approved institutions), and Diploma level technical courses</li>
          </ul>
        </div>

        <AdUnit />

        <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-6 sm:p-8">
          <h2 className="text-xl font-bold text-gray-900 mb-4">Scholarship Amount</h2>
          <div className="bg-pink-50 rounded-xl border border-pink-200 p-5">
            <p className="text-lg font-bold text-gray-900 mb-2">Rs 50,000 per year</p>
            <p className="text-sm text-gray-600">The Rs 50,000 covers tuition fees (actual fee or Rs 30,000, whichever is lower) and incidental charges (Rs 20,000). Scholarship is renewed each year for the entire duration of the course, subject to satisfactory academic performance (60% marks or passing with grace).</p>
          </div>
        </div>

        <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-6 sm:p-8">
          <h2 className="text-xl font-bold text-gray-900 mb-4">Documents Required</h2>
          <ul className="space-y-2 text-gray-700 text-sm">
            {["Aadhaar card", "Income certificate from competent authority (not older than 1 year)", "Class 12 or Diploma mark sheet", "Current year enrollment / bonafide certificate from institution", "Bank account passbook (Aadhaar-linked)", "Admission fee receipt", "Passport size photograph"].map((doc, i) => (
              <li key={i} className="flex items-start gap-2"><span className="w-1.5 h-1.5 bg-pink-600 rounded-full mt-2 flex-shrink-0"></span><span>{doc}</span></li>
            ))}
          </ul>
        </div>

        <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-6 sm:p-8">
          <h2 className="text-xl font-bold text-gray-900 mb-4">Frequently Asked Questions</h2>
          <div className="space-y-4">
            <div><h3 className="font-medium text-gray-900 mb-1">What is the application deadline?</h3><p className="text-sm text-gray-600">AICTE Pragati applications are processed through the NSP portal, typically open from September to December each year. Check scholarships.gov.in for the exact current year deadline.</p></div>
            <div className="border-t border-gray-100 pt-4"><h3 className="font-medium text-gray-900 mb-1">Can I apply if I didn&apos;t get the scholarship in 1st year?</h3><p className="text-sm text-gray-600">The Pragati scholarship is primarily for 1st year students (or lateral entry 2nd year). If you missed the application in your 1st year, you may not be eligible as a continuing student. However, check the current year NSP guidelines as AICTE occasionally updates eligibility criteria.</p></div>
          </div>
        </div>
      </div>
    </div>
  );
}
