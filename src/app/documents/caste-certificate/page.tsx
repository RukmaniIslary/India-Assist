import Link from "next/link";
import { Metadata } from "next";
import { FileText } from "lucide-react";
import AdUnit from "@/components/AdUnit";

export const metadata: Metadata = {
  title: "Caste Certificate (SC/ST/OBC) - Apply Online, Documents & Process 2025",
  description: "Guide to applying for SC, ST, and OBC caste certificate in India. Documents required, application process via e-District portals, validity, and when caste certificate is needed.",
  alternates: { canonical: "https://indiaassist.online/documents/caste-certificate" },
};

export default function CasteCertificatePage() {
  return (
    <div className="bg-gray-50 min-h-screen">
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <nav className="text-sm text-gray-500 mb-3">
            <Link href="/" className="hover:text-blue-700">Home</Link>
            <span className="mx-2">/</span>
            <Link href="/documents" className="hover:text-blue-700">Documents</Link>
            <span className="mx-2">/</span>
            <span className="text-gray-900 font-medium">Caste Certificate</span>
          </nav>
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-br from-indigo-500 to-blue-600 rounded-xl flex items-center justify-center">
              <FileText className="w-5 h-5 text-white" />
            </div>
            <div>
              <h1 className="text-2xl sm:text-3xl font-bold text-gray-900">Caste Certificate (SC / ST / OBC)</h1>
              <p className="text-gray-600 mt-0.5">Official certificate for SC, ST, and OBC reservation benefits in education, employment, and government schemes</p>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
        <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-6 sm:p-8">
          <div className="grid sm:grid-cols-3 gap-4 mb-6">
            <div className="bg-indigo-50 rounded-xl p-4 text-center"><p className="text-xs text-gray-500">Processing Time</p><p className="text-lg font-bold text-gray-900">15–30 days</p></div>
            <div className="bg-green-50 rounded-xl p-4 text-center"><p className="text-xs text-gray-500">Fee</p><p className="text-lg font-bold text-gray-900">Rs 10–50</p></div>
            <div className="bg-blue-50 rounded-xl p-4 text-center"><p className="text-xs text-gray-500">Issuing Authority</p><p className="text-lg font-bold text-gray-900">Tehsildar / SDM</p></div>
          </div>
          <h2 className="text-xl font-bold text-gray-900 mb-4">What is a Caste Certificate?</h2>
          <p className="text-gray-700 leading-relaxed mb-4">A Caste Certificate is an official document issued by the state government certifying that an individual belongs to a Scheduled Caste (SC), Scheduled Tribe (ST), or Other Backward Class (OBC) community as recognized by the Government of India / State Government. It is mandatory for availing reservation benefits in education, employment, and government schemes.</p>
          <div className="bg-amber-50 border border-amber-200 rounded-xl p-4 text-sm text-amber-800">
            <strong>Important:</strong> Central lists and state lists of SC/ST/OBC communities are different. A community recognized as OBC in one state may not be recognized in another. Central government jobs use the central OBC list; state jobs and educational institutions use the state list. Always verify which list applies before applying.
          </div>
        </div>

        <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-6 sm:p-8">
          <h2 className="text-xl font-bold text-gray-900 mb-4">When is a Caste Certificate Required?</h2>
          <div className="grid sm:grid-cols-2 gap-4">
            {[
              { cat: "SC / ST", items: ["Reserved seats in central and state government colleges", "UPSC, SSC, state PSC exams — age relaxation and reserved posts", "Post-matric and pre-matric SC/ST scholarships", "PM Scholarship, INSPIRE, NSP and other central scholarships", "Reserved category seats in IIT, NIT, AIIMS, etc."] },
              { cat: "OBC", items: ["27% OBC reservation in central government jobs and central institutions", "State OBC reservation benefits vary by state", "OBC scholarships and welfare schemes", "Fee concession in central institutions", "Age relaxation in government exams"] },
            ].map((section) => (
              <div key={section.cat} className="bg-gray-50 rounded-xl p-4">
                <h3 className="font-semibold text-gray-900 mb-2">{section.cat} Certificate Used For:</h3>
                <ul className="space-y-1">
                  {section.items.map((item, i) => <li key={i} className="text-sm text-gray-600 flex items-start gap-2"><span className="text-indigo-400 mt-1">•</span><span>{item}</span></li>)}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <AdUnit />

        <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-6 sm:p-8">
          <h2 className="text-xl font-bold text-gray-900 mb-4">Documents Required</h2>
          <div className="grid sm:grid-cols-2 gap-6">
            <div>
              <h3 className="font-semibold text-gray-800 mb-2">Identity Proof</h3>
              <ul className="space-y-1 text-sm text-gray-700">
                <li>• Aadhaar card</li>
                <li>• Voter ID</li>
                <li>• School/college ID</li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold text-gray-800 mb-2">Residence Proof</h3>
              <ul className="space-y-1 text-sm text-gray-700">
                <li>• Aadhaar card</li>
                <li>• Ration card</li>
                <li>• Electricity bill</li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold text-gray-800 mb-2">Caste / Community Proof</h3>
              <ul className="space-y-1 text-sm text-gray-700">
                <li>• Father&apos;s caste certificate</li>
                <li>• Parent&apos;s SC/ST/OBC certificate</li>
                <li>• School records showing caste</li>
                <li>• Revenue records / patwari certificate</li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold text-gray-800 mb-2">Other</h3>
              <ul className="space-y-1 text-sm text-gray-700">
                <li>• Passport size photograph</li>
                <li>• Self-declaration affidavit (in some states)</li>
                <li>• Application form from portal / office</li>
              </ul>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-6 sm:p-8">
          <h2 className="text-xl font-bold text-gray-900 mb-4">Application Process</h2>
          <div className="space-y-4">
            {[
              "Visit your state's e-District portal (search '[state] e-district caste certificate') or visit your Tehsil / Taluka / SDM office.",
              "Fill the caste certificate application form. For SC/ST/OBC, different forms may apply.",
              "Attach required documents including proof of community belonging from parent's side.",
              "Pay the nominal fee (Rs 10–50 depending on state).",
              "After field verification (Patwari/BLO report in some states), certificate is issued.",
              "Download from portal or collect from office. For OBC (Non-Creamy Layer): income proof is also required."
            ].map((step, i) => (
              <div key={i} className="flex gap-4">
                <div className="w-8 h-8 bg-indigo-100 rounded-full flex items-center justify-center flex-shrink-0"><span className="text-sm font-bold text-indigo-700">{i + 1}</span></div>
                <p className="text-gray-700 text-sm pt-1">{step}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-6 sm:p-8">
          <h2 className="text-xl font-bold text-gray-900 mb-4">OBC Non-Creamy Layer Certificate</h2>
          <p className="text-gray-700 leading-relaxed mb-3">For central government jobs and central educational institutions, OBC candidates must have a Non-Creamy Layer (NCL) certificate. This certifies that the candidate&apos;s family income does not exceed Rs 8 lakh per year (revised 2017) and that neither parent holds a Class I/Class II government post. The NCL certificate is valid for one year and must be renewed annually for competitive exams.</p>
          <p className="text-gray-700 leading-relaxed">The NCL certificate is obtained from the same office as the caste certificate, but with additional income documents for the last 3 years (parent&apos;s ITR or salary certificate).</p>
        </div>

        <AdUnit />

        <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-6 sm:p-8">
          <h2 className="text-xl font-bold text-gray-900 mb-4">Frequently Asked Questions</h2>
          <div className="space-y-4">
            <div><h3 className="font-medium text-gray-900 mb-1">Is a caste certificate permanent?</h3><p className="text-sm text-gray-600">SC and ST certificates are generally considered permanent as caste identity does not change. OBC certificates are typically valid for 1–3 years depending on the state and purpose. OBC Non-Creamy Layer (NCL) certificates for central government purposes must be renewed annually.</p></div>
            <div className="border-t border-gray-100 pt-4"><h3 className="font-medium text-gray-900 mb-1">Can a child get SC/ST/OBC certificate if only one parent belongs to that community?</h3><p className="text-sm text-gray-600">Rules vary. For SC/ST, most states require both parents to belong to the community for the child to claim the certificate, though some states have specific provisions for inter-caste marriages. For OBC, state rules differ. This is a nuanced area — consult your district social welfare office for state-specific guidance.</p></div>
          </div>
        </div>
      </div>
    </div>
  );
}
