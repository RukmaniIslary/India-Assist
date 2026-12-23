import Link from "next/link";
import { Metadata } from "next";
import { GraduationCap, ExternalLink } from "lucide-react";
import AdUnit from "@/components/AdUnit";

export const metadata: Metadata = {
  title: "INSPIRE Scholarship - Rs 80,000/year for Science Students 2025",
  description: "INSPIRE SHE Scholarship by DST gives Rs 80,000/year to top 1% Class 12 science students. Eligibility, documents, application on inspire-dst.gov.in.",
  alternates: { canonical: "https://indiaassist.online/scholarships/inspire" },
};

export default function INSPIREPage() {
  return (
    <div className="bg-gray-50 min-h-screen">
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <nav className="text-sm text-gray-500 mb-3">
            <Link href="/" className="hover:text-blue-700">Home</Link>
            <span className="mx-2">/</span>
            <Link href="/scholarships" className="hover:text-blue-700">Scholarships</Link>
            <span className="mx-2">/</span>
            <span className="text-gray-900 font-medium">INSPIRE Scholarship</span>
          </nav>
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-cyan-700 rounded-xl flex items-center justify-center">
              <GraduationCap className="w-5 h-5 text-white" />
            </div>
            <div>
              <h1 className="text-2xl sm:text-3xl font-bold text-gray-900">INSPIRE Scholarship (SHE)</h1>
              <p className="text-gray-600 mt-0.5">Scholarship for Higher Education in Science — Rs 80,000/year for 5 years for top 1% Class 12 students</p>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
        <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-6 sm:p-8">
          <div className="grid sm:grid-cols-3 gap-4 mb-6">
            <div className="bg-blue-50 rounded-xl p-4 text-center"><p className="text-xs text-gray-500">Annual Award</p><p className="text-lg font-bold text-gray-900">Rs 80,000</p></div>
            <div className="bg-cyan-50 rounded-xl p-4 text-center"><p className="text-xs text-gray-500">Duration</p><p className="text-lg font-bold text-gray-900">5 years</p></div>
            <div className="bg-sky-50 rounded-xl p-4 text-center"><p className="text-xs text-gray-500">Administered by</p><p className="text-lg font-bold text-gray-900">DST India</p></div>
          </div>
          <h2 className="text-xl font-bold text-gray-900 mb-4">About INSPIRE SHE</h2>
          <p className="text-gray-700 leading-relaxed mb-4">The INSPIRE (Innovation in Science Pursuit for Inspired Research) Scholarship for Higher Education (SHE) is a flagship program of the Department of Science and Technology (DST), Government of India. It identifies the top 1% performers in Class 12 from each state/central board and encourages them to pursue BSc, BS, B.Stat, B.Math, or Integrated MSc/MS courses in natural and basic sciences.</p>
          <p className="text-gray-700 leading-relaxed">The scholarship provides Rs 80,000 per year for up to 5 years of study. It was significantly expanded after the discontinuation of KVPY (2023) and is now one of the most important undergraduate science scholarships in India.</p>
          <div className="mt-6"><a href="https://inspire-dst.gov.in" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 px-4 py-2 bg-blue-700 text-white text-sm font-medium rounded-lg hover:bg-blue-800 transition-colors">Apply at inspire-dst.gov.in <ExternalLink className="w-4 h-4" /></a></div>
        </div>

        <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-6 sm:p-8">
          <h2 className="text-xl font-bold text-gray-900 mb-4">Eligibility</h2>
          <ul className="space-y-2 text-gray-700">
            <li className="flex items-start gap-2"><span className="w-1.5 h-1.5 bg-blue-600 rounded-full mt-2 flex-shrink-0"></span>Scored in the top 1% of students in Class 12 from their state/central education board in the science stream</li>
            <li className="flex items-start gap-2"><span className="w-1.5 h-1.5 bg-blue-600 rounded-full mt-2 flex-shrink-0"></span>Enrolled in a BSc, BS, B.Stat, B.Math, or Integrated MSc/MS program in natural/basic sciences at a recognized Indian college or university</li>
            <li className="flex items-start gap-2"><span className="w-1.5 h-1.5 bg-blue-600 rounded-full mt-2 flex-shrink-0"></span>Eligible science subjects: Physics, Chemistry, Mathematics, Biology, Statistics, Geology, Astrophysics, Astronomy, Electronics, Botany, Zoology, Biochemistry, Anthropology, Microbiology, Geophysics</li>
            <li className="flex items-start gap-2"><span className="w-1.5 h-1.5 bg-blue-600 rounded-full mt-2 flex-shrink-0"></span>Also eligible: JEE Advanced top rankers joining IITs for natural science BS programs; NEET top scorers joining AIIMS / JIPMER for BSc (Hons)</li>
            <li className="flex items-start gap-2"><span className="w-1.5 h-1.5 bg-blue-600 rounded-full mt-2 flex-shrink-0"></span>Not eligible for students in professional/applied science courses like B.Tech, MBBS, B.Pharma, etc.</li>
          </ul>
        </div>

        <AdUnit />

        <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-6 sm:p-8">
          <h2 className="text-xl font-bold text-gray-900 mb-4">Scholarship Amount Breakup</h2>
          <div className="bg-blue-50 rounded-xl border border-blue-100 p-5">
            <p className="text-2xl font-bold text-blue-800 mb-2">Rs 80,000 per year</p>
            <div className="grid sm:grid-cols-2 gap-4 text-sm">
              <div>
                <p className="font-medium text-gray-800">Rs 60,000</p>
                <p className="text-gray-600">Annual scholarship stipend</p>
              </div>
              <div>
                <p className="font-medium text-gray-800">Rs 20,000</p>
                <p className="text-gray-600">Annual contingency/book grant</p>
              </div>
            </div>
            <p className="text-sm text-gray-600 mt-3">Total over 5 years: Rs 4 lakh. Scholarship continues till postgraduate (5-year Int. MSc programs are covered fully). For 3-year BSc, the scholarship continues into MSc if the student enrolls in natural sciences.</p>
          </div>
        </div>

        <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-6 sm:p-8">
          <h2 className="text-xl font-bold text-gray-900 mb-4">How to Apply</h2>
          <div className="space-y-4">
            {["Check if you are in the top 1% of your board — DST publishes board-wise cut-off marks on inspire-dst.gov.in after Class 12 results (usually August).", "Enroll in an eligible BSc/BS/Int. MSc science course at a recognized institution.", "Register on inspire-dst.gov.in. Create an account with Aadhaar-linked mobile number.", "Fill the scholarship application with Class 12 marks, board details, and current course enrollment details.", "Upload required documents: Class 12 mark sheet, college enrollment letter, Aadhaar, bank account details.", "Applications are verified by DST. Scholarship credited directly to bank account per semester."].map((step, i) => (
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
            <div><h3 className="font-medium text-gray-900 mb-1">Can I apply if I didn&apos;t know about INSPIRE when I joined?</h3><p className="text-sm text-gray-600">Yes. Students can apply even after enrolling — typically up to the end of the first year of their BSc/BS program. The DST portal usually allows late applications for a certain window. Apply as soon as possible once you discover you are eligible.</p></div>
            <div className="border-t border-gray-100 pt-4"><h3 className="font-medium text-gray-900 mb-1">What is the continuation requirement?</h3><p className="text-sm text-gray-600">To continue receiving the INSPIRE scholarship in subsequent years, students must maintain a minimum of 60% marks overall in their annual examinations. Students who fail to meet this criterion in any year may have their scholarship suspended for that year.</p></div>
          </div>
        </div>
      </div>
    </div>
  );
}
