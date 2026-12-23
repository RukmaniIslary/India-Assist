import Link from "next/link";
import { Metadata } from "next";
import { GraduationCap, ExternalLink } from "lucide-react";
import AdUnit from "@/components/AdUnit";

export const metadata: Metadata = {
  title: "KVPY Fellowship - Eligibility, Amount, Exam Pattern 2025",
  description: "Kishore Vaigyanik Protsahan Yojana (KVPY) fellowship for science students. Rs 5,000–7,000/month stipend + annual contingency grant. Exam eligibility, streams, and application.",
  alternates: { canonical: "https://indiaassist.online/scholarships/kvpy" },
};

export default function KVPYPage() {
  return (
    <div className="bg-gray-50 min-h-screen">
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <nav className="text-sm text-gray-500 mb-3">
            <Link href="/" className="hover:text-blue-700">Home</Link>
            <span className="mx-2">/</span>
            <Link href="/scholarships" className="hover:text-blue-700">Scholarships</Link>
            <span className="mx-2">/</span>
            <span className="text-gray-900 font-medium">KVPY Fellowship</span>
          </nav>
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-br from-indigo-600 to-blue-700 rounded-xl flex items-center justify-center">
              <GraduationCap className="w-5 h-5 text-white" />
            </div>
            <div>
              <h1 className="text-2xl sm:text-3xl font-bold text-gray-900">KVPY Fellowship</h1>
              <p className="text-gray-600 mt-0.5">Kishore Vaigyanik Protsahan Yojana — prestigious science fellowship with Rs 5,000–7,000/month stipend</p>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
        <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-6 sm:p-8">
          <h2 className="text-xl font-bold text-gray-900 mb-4">About KVPY</h2>
          <p className="text-gray-700 leading-relaxed mb-4">The Kishore Vaigyanik Protsahan Yojana (KVPY) was a highly prestigious national science fellowship program funded by the Department of Science and Technology (DST), Government of India, and administered by the Indian Institute of Science (IISc), Bengaluru. It was designed to identify and nurture talented students with a strong aptitude for basic sciences research.</p>
          <div className="bg-amber-50 border border-amber-200 rounded-xl p-4 mb-4">
            <p className="text-amber-800 text-sm"><strong>Important Note (2025):</strong> The KVPY fellowship program was discontinued by DST in 2023. Students currently receiving KVPY fellowships that were awarded before 2023 continue to receive their stipends through the duration of their courses. The fellowship is no longer accepting new applications. Aspirants for science fellowships are encouraged to consider INSPIRE SHE (scholarship for Higher Education) and other alternatives.</p>
          </div>
          <div className="mt-4"><a href="https://inspire-dst.gov.in" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 px-4 py-2 bg-indigo-700 text-white text-sm font-medium rounded-lg hover:bg-indigo-800 transition-colors">INSPIRE Fellowship (Alternative) <ExternalLink className="w-4 h-4" /></a></div>
        </div>

        <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-6 sm:p-8">
          <h2 className="text-xl font-bold text-gray-900 mb-4">KVPY Fellowship Overview (Historical)</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead><tr className="bg-gray-50 border-b border-gray-200"><th className="text-left py-3 px-3 font-semibold">Stream</th><th className="text-left py-3 px-3 font-semibold">Eligibility</th><th className="text-left py-3 px-3 font-semibold">Stipend</th><th className="text-left py-3 px-3 font-semibold">Annual Grant</th></tr></thead>
              <tbody className="divide-y divide-gray-100">
                <tr><td className="py-3 px-3 font-medium text-gray-700">SA</td><td className="py-3 px-3 text-gray-600 text-xs">Class 11 students (science)</td><td className="py-3 px-3 text-green-700">Rs 5,000/month (after joining BSc)</td><td className="py-3 px-3">Rs 20,000</td></tr>
                <tr><td className="py-3 px-3 font-medium text-gray-700">SX</td><td className="py-3 px-3 text-gray-600 text-xs">Class 12 students (science)</td><td className="py-3 px-3 text-green-700">Rs 5,000/month (after joining BSc)</td><td className="py-3 px-3">Rs 20,000</td></tr>
                <tr><td className="py-3 px-3 font-medium text-gray-700">SB</td><td className="py-3 px-3 text-gray-600 text-xs">1st year BSc / BS / B.Stat / B.Math / Int MSc students</td><td className="py-3 px-3 text-green-700">Rs 7,000/month</td><td className="py-3 px-3">Rs 28,000</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-gray-500 mt-3">KVPY stipends continued until completion of M.Sc. / 5-year Int. MSc, subject to minimum academic performance.</p>
        </div>

        <AdUnit />

        <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-6 sm:p-8">
          <h2 className="text-xl font-bold text-gray-900 mb-4">Alternative Science Scholarships (2025)</h2>
          <div className="space-y-4">
            {[
              { name: "INSPIRE SHE Fellowship", by: "DST India", amount: "Rs 80,000/year for 5 years", link: "https://inspire-dst.gov.in", desc: "For top 1% students in Class 12 pursuing natural/basic sciences at BSc/BS/Int. MSc level. KVPY&apos;s primary replacement." },
              { name: "IISER Aptitude Test Fellowship", by: "IISER System", amount: "Stipend during M.Sc. phase of Int. BSc-MSc", link: "https://iiseradmission.in", desc: "Students who clear IISER entrance and join the Int. BS-MS program get monthly fellowship during their MSc years." },
              { name: "JEST Fellowship", by: "Various institutions", amount: "Project-based stipend", link: "https://jest.org.in", desc: "Joint Entrance Screening Test for Physics and Theoretical Computer Science — gateway to PhD fellowships at TIFR, IIA, etc." },
            ].map((s, i) => (
              <div key={i} className="bg-indigo-50 rounded-xl border border-indigo-100 p-4">
                <div className="flex items-start justify-between mb-1">
                  <h3 className="font-semibold text-gray-900">{s.name}</h3>
                  <span className="text-xs text-indigo-600 font-medium">{s.by}</span>
                </div>
                <p className="text-sm text-gray-600 mb-2">{s.desc}</p>
                <p className="text-sm font-medium text-green-700">{s.amount}</p>
                <a href={s.link} target="_blank" rel="noopener noreferrer" className="text-xs text-indigo-600 hover:underline mt-1 inline-block">{s.link} ↗</a>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-6 sm:p-8">
          <h2 className="text-xl font-bold text-gray-900 mb-4">Frequently Asked Questions</h2>
          <div className="space-y-4">
            <div><h3 className="font-medium text-gray-900 mb-1">Why was KVPY discontinued?</h3><p className="text-sm text-gray-600">DST discontinued KVPY in 2023 due to a policy review and consolidation of science promotion activities. The government cited the existence of INSPIRE SHE and other fellowship programs as sufficient support for science students at the undergraduate level. The IISc (which administered KVPY) now conducts other selection activities.</p></div>
            <div className="border-t border-gray-100 pt-4"><h3 className="font-medium text-gray-900 mb-1">I received KVPY before 2023. Will I continue getting the fellowship?</h3><p className="text-sm text-gray-600">Yes. Students who received KVPY fellowship before the discontinuation continue to receive stipends for the duration for which they were originally awarded, as long as they maintain the required academic standards and are pursuing the qualifying course.</p></div>
          </div>
        </div>
      </div>
    </div>
  );
}
