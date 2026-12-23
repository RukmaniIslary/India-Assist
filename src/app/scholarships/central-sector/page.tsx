import Link from "next/link";
import { Metadata } from "next";
import { GraduationCap, ExternalLink } from "lucide-react";
import AdUnit from "@/components/AdUnit";

export const metadata: Metadata = {
  title: "Central Sector Scholarship (CSSS) - Eligibility, Rs 10,000-20,000/year 2025",
  description: "Central Sector Scheme of Scholarships (CSSS) for Class 12 students above 80th percentile. Rs 10,000/year for UG and Rs 20,000/year for PG. Apply on NSP.",
  alternates: { canonical: "https://indiaassist.online/scholarships/central-sector" },
};

export default function CentralSectorPage() {
  return (
    <div className="bg-gray-50 min-h-screen">
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <nav className="text-sm text-gray-500 mb-3">
            <Link href="/" className="hover:text-blue-700">Home</Link>
            <span className="mx-2">/</span>
            <Link href="/scholarships" className="hover:text-blue-700">Scholarships</Link>
            <span className="mx-2">/</span>
            <span className="text-gray-900 font-medium">Central Sector Scholarship</span>
          </nav>
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-br from-amber-500 to-orange-600 rounded-xl flex items-center justify-center">
              <GraduationCap className="w-5 h-5 text-white" />
            </div>
            <div>
              <h1 className="text-2xl sm:text-3xl font-bold text-gray-900">Central Sector Scholarship (CSSS)</h1>
              <p className="text-gray-600 mt-0.5">Rs 10,000–20,000/year for merit students above 80th percentile in Class 12 from all boards</p>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
        <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-6 sm:p-8">
          <div className="grid sm:grid-cols-3 gap-4 mb-6">
            <div className="bg-amber-50 rounded-xl p-4 text-center"><p className="text-xs text-gray-500">UG Scholarship</p><p className="text-lg font-bold text-gray-900">Rs 10,000/year</p></div>
            <div className="bg-orange-50 rounded-xl p-4 text-center"><p className="text-xs text-gray-500">PG Scholarship</p><p className="text-lg font-bold text-gray-900">Rs 20,000/year</p></div>
            <div className="bg-yellow-50 rounded-xl p-4 text-center"><p className="text-xs text-gray-500">Annual Seats</p><p className="text-lg font-bold text-gray-900">82,000</p></div>
          </div>
          <h2 className="text-xl font-bold text-gray-900 mb-4">About CSSS</h2>
          <p className="text-gray-700 leading-relaxed mb-4">The Central Sector Scheme of Scholarships (CSSS) is administered by the Ministry of Education and aims to support meritorious students from families with annual income below Rs 8 lakh. The scheme recognizes top-performing Class 12 students (above 80th percentile in their state board / central board) and provides scholarship for their undergraduate and postgraduate studies.</p>
          <p className="text-gray-700 leading-relaxed">82,000 scholarships are awarded per year — distributed proportionally across all state and central education boards based on the number of students who pass Class 12 from each board.</p>
          <div className="mt-6"><a href="https://scholarships.gov.in" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 px-4 py-2 bg-amber-600 text-white text-sm font-medium rounded-lg hover:bg-amber-700 transition-colors">Apply on NSP <ExternalLink className="w-4 h-4" /></a></div>
        </div>

        <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-6 sm:p-8">
          <h2 className="text-xl font-bold text-gray-900 mb-4">Eligibility</h2>
          <ul className="space-y-2 text-gray-700">
            <li className="flex items-start gap-2"><span className="w-1.5 h-1.5 bg-amber-600 rounded-full mt-2 flex-shrink-0"></span>Scored above the 80th percentile cut-off in Class 12 from your state / central board (CBSE, ICSE, or state board)</li>
            <li className="flex items-start gap-2"><span className="w-1.5 h-1.5 bg-amber-600 rounded-full mt-2 flex-shrink-0"></span>Parental income not exceeding Rs 8 lakh per annum from all sources</li>
            <li className="flex items-start gap-2"><span className="w-1.5 h-1.5 bg-amber-600 rounded-full mt-2 flex-shrink-0"></span>Pursuing regular (not correspondence) degree-level courses at recognized Indian colleges / universities</li>
            <li className="flex items-start gap-2"><span className="w-1.5 h-1.5 bg-amber-600 rounded-full mt-2 flex-shrink-0"></span>Not availing any other central government scholarship for the same course</li>
            <li className="flex items-start gap-2"><span className="w-1.5 h-1.5 bg-amber-600 rounded-full mt-2 flex-shrink-0"></span>Minimum 50% marks in previous annual examination for renewal</li>
          </ul>
          <p className="text-sm text-gray-500 mt-4 bg-gray-50 rounded-lg p-3">The 80th percentile cut-off varies by board each year and is calculated by the Ministry of Education after Class 12 results. Check the NSP portal or your state board&apos;s official cut-off list to verify your eligibility.</p>
        </div>

        <AdUnit />

        <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-6 sm:p-8">
          <h2 className="text-xl font-bold text-gray-900 mb-4">Scholarship Amount</h2>
          <div className="grid sm:grid-cols-2 gap-4">
            <div className="bg-amber-50 rounded-xl p-4">
              <h3 className="font-semibold text-gray-900 mb-2">Undergraduate (Year 1–3)</h3>
              <p className="text-2xl font-bold text-amber-700">Rs 10,000/year</p>
              <p className="text-sm text-gray-600 mt-1">Paid in two installments of Rs 5,000 per semester</p>
            </div>
            <div className="bg-orange-50 rounded-xl p-4">
              <h3 className="font-semibold text-gray-900 mb-2">Postgraduate (Year 1–2)</h3>
              <p className="text-2xl font-bold text-orange-700">Rs 20,000/year</p>
              <p className="text-sm text-gray-600 mt-1">Paid in two installments of Rs 10,000 per semester</p>
            </div>
          </div>
          <p className="text-sm text-gray-600 mt-4">Total potential benefit: Rs 70,000 (3 years UG + 2 years PG). Scholarship does not cover professional courses (engineering, medicine, law) separately — a separate CSSS provision exists for technical courses.</p>
        </div>

        <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-6 sm:p-8">
          <h2 className="text-xl font-bold text-gray-900 mb-4">Documents Required</h2>
          <ul className="space-y-2 text-gray-700 text-sm">
            {["Aadhaar card", "Class 12 mark sheet (above 80th percentile)", "Income certificate from competent authority (Rs 8 lakh limit)", "Current institution enrollment / bonafide certificate", "Bank account passbook (Aadhaar-linked)", "Passport size photograph"].map((doc, i) => (
              <li key={i} className="flex items-start gap-2"><span className="w-1.5 h-1.5 bg-amber-500 rounded-full mt-2 flex-shrink-0"></span><span>{doc}</span></li>
            ))}
          </ul>
        </div>

        <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-6 sm:p-8">
          <h2 className="text-xl font-bold text-gray-900 mb-4">Frequently Asked Questions</h2>
          <div className="space-y-4">
            <div><h3 className="font-medium text-gray-900 mb-1">How do I know if I am above the 80th percentile?</h3><p className="text-sm text-gray-600">The Ministry of Education publishes board-wise and category-wise cut-off marks for the 80th percentile on the NSP portal after Class 12 results. These are typically released in July–August. If your marks are at or above the published cut-off for your board and category (General / SC / ST / OBC / PwD), you are eligible.</p></div>
            <div className="border-t border-gray-100 pt-4"><h3 className="font-medium text-gray-900 mb-1">Can I apply for CSSS if I am studying engineering?</h3><p className="text-sm text-gray-600">Yes, students in professional courses (B.Tech, MBBS, B.Arch, etc.) are also eligible for CSSS, provided they meet the income and merit criteria. However, there is no distinction in the scholarship amount between general degree and professional degree programs under the central sector scheme.</p></div>
          </div>
        </div>
      </div>
    </div>
  );
}
