import Link from "next/link";
import { Metadata } from "next";
import { GraduationCap, ExternalLink } from "lucide-react";
import AdUnit from "@/components/AdUnit";

export const metadata: Metadata = {
  title: "Post Matric Scholarship for SC/ST - Eligibility, Amount & Apply 2025",
  description: "Complete guide to Post Matric Scholarship for SC and ST students. Full tuition + maintenance allowance, book grant. Apply on National Scholarship Portal by November deadline.",
  alternates: { canonical: "https://indiaassist.online/scholarships/post-matric-sc-st" },
};

const maintenanceRates = [
  { level: "Hostellers — Degree / Post-Graduate", sc: "Rs 1,200/month", st: "Rs 1,200/month" },
  { level: "Day Scholars — Degree / Post-Graduate", sc: "Rs 550/month", st: "Rs 550/month" },
  { level: "Hostellers — ITI / Polytechnic", sc: "Rs 1,200/month", st: "Rs 1,200/month" },
  { level: "Day Scholars — ITI / Polytechnic", sc: "Rs 550/month", st: "Rs 550/month" },
  { level: "Hostellers — Class 11–12", sc: "Rs 380/month", st: "Rs 380/month" },
  { level: "Day Scholars — Class 11–12", sc: "Rs 230/month", st: "Rs 230/month" },
];

export default function PostMatricSCSTPage() {
  return (
    <div className="bg-gray-50 min-h-screen">
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <nav className="text-sm text-gray-500 mb-3">
            <Link href="/" className="hover:text-blue-700">Home</Link>
            <span className="mx-2">/</span>
            <Link href="/scholarships" className="hover:text-blue-700">Scholarships</Link>
            <span className="mx-2">/</span>
            <span className="text-gray-900 font-medium">Post Matric SC/ST Scholarship</span>
          </nav>
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-br from-green-600 to-teal-700 rounded-xl flex items-center justify-center">
              <GraduationCap className="w-5 h-5 text-white" />
            </div>
            <div>
              <h1 className="text-2xl sm:text-3xl font-bold text-gray-900">Post Matric Scholarship for SC / ST</h1>
              <p className="text-gray-600 mt-0.5">Full tuition + maintenance allowance for SC and ST students in Class 11 and above</p>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
        <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-6 sm:p-8">
          <h2 className="text-xl font-bold text-gray-900 mb-4">About the Scholarship</h2>
          <p className="text-gray-700 leading-relaxed mb-4">The Post Matric Scholarship for Scheduled Castes (PMS-SC) and Scheduled Tribes (PMS-ST) is one of India's largest scholarship schemes, funded by the central government and implemented by state governments. It covers tuition fees, maintenance allowance, book grant, and other study expenses for SC/ST students studying in Class 11, Class 12, undergraduate, postgraduate, professional, and technical courses.</p>
          <p className="text-gray-700 leading-relaxed">SC scholarships are administered by the Ministry of Social Justice and Empowerment. ST scholarships are administered by the Ministry of Tribal Affairs.</p>
          <div className="mt-6"><a href="https://scholarships.gov.in" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 px-4 py-2 bg-green-700 text-white text-sm font-medium rounded-lg hover:bg-green-800 transition-colors">Apply on NSP <ExternalLink className="w-4 h-4" /></a></div>
        </div>

        <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-6 sm:p-8">
          <h2 className="text-xl font-bold text-gray-900 mb-4">Eligibility</h2>
          <ul className="space-y-2 text-gray-700">
            <li className="flex items-start gap-2"><span className="w-1.5 h-1.5 bg-green-600 rounded-full mt-2 flex-shrink-0"></span>Must belong to SC (for PMS-SC) or ST (for PMS-ST) community</li>
            <li className="flex items-start gap-2"><span className="w-1.5 h-1.5 bg-green-600 rounded-full mt-2 flex-shrink-0"></span>Studying in a recognized institution after Class 10 (post-matriculation)</li>
            <li className="flex items-start gap-2"><span className="w-1.5 h-1.5 bg-green-600 rounded-full mt-2 flex-shrink-0"></span>Parental income limit: Up to Rs 2.5 lakh/year (for PMS-SC); varies by state for PMS-ST</li>
            <li className="flex items-start gap-2"><span className="w-1.5 h-1.5 bg-green-600 rounded-full mt-2 flex-shrink-0"></span>Must not be availing any other central government scholarship for the same course</li>
          </ul>
        </div>

        <AdUnit />

        <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-6 sm:p-8">
          <h2 className="text-xl font-bold text-gray-900 mb-4">Scholarship Benefits</h2>
          <div className="space-y-4">
            <div className="bg-green-50 rounded-xl p-4">
              <h3 className="font-semibold text-gray-900 mb-1">Tuition Fees</h3>
              <p className="text-sm text-gray-600">Full actual tuition fee and other mandatory non-refundable fees as charged by the institution. For self-financing institutions, fees are reimbursed up to the government fee caps.</p>
            </div>
            <h3 className="font-semibold text-gray-800 mt-2">Maintenance Allowance</h3>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead><tr className="bg-gray-50 border-b border-gray-200"><th className="text-left py-3 px-3 font-semibold text-gray-900">Student Category</th><th className="text-left py-3 px-3 font-semibold text-gray-900">SC Students</th><th className="text-left py-3 px-3 font-semibold text-gray-900">ST Students</th></tr></thead>
                <tbody className="divide-y divide-gray-100">
                  {maintenanceRates.map((r, i) => <tr key={i}><td className="py-3 px-3 text-gray-700 text-xs">{r.level}</td><td className="py-3 px-3 font-medium text-green-700 text-xs">{r.sc}</td><td className="py-3 px-3 font-medium text-green-700 text-xs">{r.st}</td></tr>)}
                </tbody>
              </table>
            </div>
            <div className="bg-blue-50 rounded-xl p-4 mt-2">
              <h3 className="font-semibold text-gray-900 mb-1">Additional Components</h3>
              <ul className="space-y-1 text-sm text-gray-600">
                <li>• Book grant: Rs 1,500–2,500 per year depending on level</li>
                <li>• Study tour charges (if applicable)</li>
                <li>• Thesis charges for research scholars</li>
              </ul>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-6 sm:p-8">
          <h2 className="text-xl font-bold text-gray-900 mb-4">How to Apply</h2>
          <div className="space-y-3">
            {["Register at scholarships.gov.in with Aadhaar-linked mobile number", "Complete your profile with academic and income details", "Select the PMS-SC or PMS-ST scheme and fill the application", "Upload: caste certificate, income certificate, institution bonafide letter, marks/pass certificates, Aadhaar, bank passbook", "Submit before the state deadline (usually October–November)", "Institution verifies and forwards to state for processing. Scholarship credited directly to your bank account."].map((step, i) => (
              <div key={i} className="flex gap-3">
                <div className="w-6 h-6 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5"><span className="text-xs font-bold text-green-700">{i + 1}</span></div>
                <p className="text-sm text-gray-700">{step}</p>
              </div>
            ))}
          </div>
        </div>

        <AdUnit />

        <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-6 sm:p-8">
          <h2 className="text-xl font-bold text-gray-900 mb-4">Frequently Asked Questions</h2>
          <div className="space-y-4">
            <div><h3 className="font-medium text-gray-900 mb-1">Can I apply if I am studying in a private college?</h3><p className="text-sm text-gray-600">Yes, students in government-recognized private colleges and universities are eligible. For private self-financing institutions, the fees reimbursed are capped at government college fee levels in many states. Check with your state scholarship authority for the exact fee cap applicable.</p></div>
            <div className="border-t border-gray-100 pt-4"><h3 className="font-medium text-gray-900 mb-1">What if I miss the NSP deadline?</h3><p className="text-sm text-gray-600">Late applications are generally not accepted once the portal closes for a particular year. Some states extend the deadline once — check the NSP portal regularly in September–October. Missing the deadline means forgoing the scholarship for that academic year entirely.</p></div>
          </div>
        </div>
      </div>
    </div>
  );
}
