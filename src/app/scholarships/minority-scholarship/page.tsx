import Link from "next/link";
import { Metadata } from "next";
import { GraduationCap, ExternalLink } from "lucide-react";
import AdUnit from "@/components/AdUnit";

export const metadata: Metadata = {
  title: "Minority Community Scholarship - Pre & Post Matric 2025",
  description: "Complete guide to central scholarships for minority communities — Muslim, Christian, Sikh, Buddhist, Jain, Parsi. Pre-matric, post-matric amounts, eligibility, and NSP application.",
  alternates: { canonical: "https://indiaassist.online/scholarships/minority-scholarship" },
};

export default function MinorityScholarshipPage() {
  return (
    <div className="bg-gray-50 min-h-screen">
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <nav className="text-sm text-gray-500 mb-3">
            <Link href="/" className="hover:text-blue-700">Home</Link>
            <span className="mx-2">/</span>
            <Link href="/scholarships" className="hover:text-blue-700">Scholarships</Link>
            <span className="mx-2">/</span>
            <span className="text-gray-900 font-medium">Minority Scholarship</span>
          </nav>
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-br from-teal-600 to-green-700 rounded-xl flex items-center justify-center">
              <GraduationCap className="w-5 h-5 text-white" />
            </div>
            <div>
              <h1 className="text-2xl sm:text-3xl font-bold text-gray-900">Minority Community Scholarships</h1>
              <p className="text-gray-600 mt-0.5">Pre-matric, post-matric, and merit-based scholarships for Muslim, Christian, Sikh, Buddhist, Jain, and Parsi students</p>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
        <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-6 sm:p-8">
          <h2 className="text-xl font-bold text-gray-900 mb-4">About Minority Scholarships</h2>
          <p className="text-gray-700 leading-relaxed mb-4">The Ministry of Minority Affairs, Government of India, runs three scholarship schemes for students from the six notified minority communities: Muslim, Christian, Sikh, Buddhist, Jain, and Zoroastrian (Parsi). These scholarships are part of India&apos;s inclusive education policy to improve educational outcomes for economically weaker sections of minority communities.</p>
          <div className="mt-6"><a href="https://scholarships.gov.in" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 px-4 py-2 bg-teal-700 text-white text-sm font-medium rounded-lg hover:bg-teal-800 transition-colors">Apply on NSP <ExternalLink className="w-4 h-4" /></a></div>
        </div>

        <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-6 sm:p-8">
          <h2 className="text-xl font-bold text-gray-900 mb-4">The Three Schemes</h2>
          <div className="space-y-5">
            <div className="bg-teal-50 rounded-xl border border-teal-100 p-5">
              <div className="flex items-start justify-between mb-2">
                <h3 className="font-bold text-gray-900">1. Pre-Matric Scholarship</h3>
                <span className="text-sm font-medium text-teal-700 bg-teal-100 px-2 py-0.5 rounded">Class 1–10</span>
              </div>
              <p className="text-sm text-gray-600 mb-3">For students studying in Class 1 to Class 10 from minority communities. Income limit: Rs 1 lakh/year.</p>
              <div className="text-sm text-gray-700">
                <p><strong>Amount:</strong> Rs 1,000–10,700 per year (varies by class and hostel/day scholar status)</p>
                <p className="mt-1"><strong>Deadline:</strong> September–October on NSP</p>
              </div>
            </div>

            <div className="bg-green-50 rounded-xl border border-green-100 p-5">
              <div className="flex items-start justify-between mb-2">
                <h3 className="font-bold text-gray-900">2. Post-Matric Scholarship</h3>
                <span className="text-sm font-medium text-green-700 bg-green-100 px-2 py-0.5 rounded">Class 11 and above</span>
              </div>
              <p className="text-sm text-gray-600 mb-3">For students in Class 11, 12, undergraduate, and postgraduate courses. Income limit: Rs 2 lakh/year.</p>
              <div className="text-sm text-gray-700">
                <p><strong>Amount:</strong> Rs 7,000–25,000 per year</p>
                <p className="mt-1"><strong>Deadline:</strong> October–November on NSP</p>
              </div>
            </div>

            <div className="bg-blue-50 rounded-xl border border-blue-100 p-5">
              <div className="flex items-start justify-between mb-2">
                <h3 className="font-bold text-gray-900">3. Merit-cum-Means Scholarship</h3>
                <span className="text-sm font-medium text-blue-700 bg-blue-100 px-2 py-0.5 rounded">Technical / Professional</span>
              </div>
              <p className="text-sm text-gray-600 mb-3">For undergraduate-level technical and professional courses (BE/B.Tech, MBBS, B.Arch, MBA, MCA, etc.). Income limit: Rs 2.5 lakh/year.</p>
              <div className="text-sm text-gray-700">
                <p><strong>Amount:</strong> Rs 20,000/year (tuition) + Rs 10,000/year (maintenance) = Rs 30,000/year</p>
                <p className="mt-1"><strong>Deadline:</strong> October–November on NSP</p>
              </div>
            </div>
          </div>
        </div>

        <AdUnit />

        <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-6 sm:p-8">
          <h2 className="text-xl font-bold text-gray-900 mb-4">Common Eligibility Criteria</h2>
          <ul className="space-y-2 text-gray-700 text-sm">
            {["Must belong to one of the six notified minority communities: Muslim, Christian, Sikh, Buddhist, Jain, or Zoroastrian (Parsi)", "Minimum 50% marks in the previous examination for fresh applications", "Income limit varies by scheme (Rs 1 lakh to Rs 2.5 lakh per year)", "Must be studying in a government-recognized institution", "Must not be availing another central scholarship for the same course", "30% of the scholarship slots are reserved for girl students in each scheme"].map((item, i) => (
              <li key={i} className="flex items-start gap-2"><span className="w-1.5 h-1.5 bg-teal-600 rounded-full mt-2 flex-shrink-0"></span><span>{item}</span></li>
            ))}
          </ul>
        </div>

        <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-6 sm:p-8">
          <h2 className="text-xl font-bold text-gray-900 mb-4">Documents Required</h2>
          <div className="grid sm:grid-cols-2 gap-4 text-sm">
            <ul className="space-y-2 text-gray-700">
              <li>• Aadhaar card</li>
              <li>• Community / religion certificate from competent authority</li>
              <li>• Income certificate (annual family income)</li>
              <li>• Previous year mark sheet / result</li>
            </ul>
            <ul className="space-y-2 text-gray-700">
              <li>• Bonafide / enrollment certificate from current institution</li>
              <li>• Bank account passbook (Aadhaar-linked)</li>
              <li>• Admission fee receipt (for merit-cum-means)</li>
              <li>• Passport size photograph</li>
            </ul>
          </div>
        </div>

        <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-6 sm:p-8">
          <h2 className="text-xl font-bold text-gray-900 mb-4">Frequently Asked Questions</h2>
          <div className="space-y-4">
            <div><h3 className="font-medium text-gray-900 mb-1">What is the community certificate required?</h3><p className="text-sm text-gray-600">You need a certificate from a gazetted officer, local body chairman, religious head of the community, or any other person specified by the state government confirming that you belong to one of the six notified minority communities. This is not the same as a caste certificate — it confirms religious minority status, not caste.</p></div>
            <div className="border-t border-gray-100 pt-4"><h3 className="font-medium text-gray-900 mb-1">Can I apply for both minority scholarship and NSP general scholarships?</h3><p className="text-sm text-gray-600">You can apply for minority scholarships alongside state scholarships, but the NSP guidelines state that you cannot receive two central government post-matric scholarships for the same course. If you are from SC/ST/OBC and also from a minority community, you should check which scheme gives higher benefit and apply for that one.</p></div>
          </div>
        </div>
      </div>
    </div>
  );
}
