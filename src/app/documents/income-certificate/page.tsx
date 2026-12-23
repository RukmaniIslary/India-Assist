import Link from "next/link";
import { Metadata } from "next";
import { FileText } from "lucide-react";
import AdUnit from "@/components/AdUnit";

export const metadata: Metadata = {
  title: "Income Certificate - How to Apply Online & Offline 2025",
  description: "Step-by-step guide to apply for income certificate in India. Required documents, fees, processing time, and state-wise application links. Essential for scholarships and government schemes.",
  alternates: { canonical: "https://indiaassist.online/documents/income-certificate" },
};

const stateCertLinks = [
  { state: "Uttar Pradesh", url: "https://edistrict.up.gov.in" },
  { state: "Maharashtra", url: "https://aaplesarkar.mahaonline.gov.in" },
  { state: "Karnataka", url: "https://sevasindhu.karnataka.gov.in" },
  { state: "Tamil Nadu", url: "https://www.tnesevai.tn.gov.in" },
  { state: "Andhra Pradesh", url: "https://meeseva.ap.gov.in" },
  { state: "Telangana", url: "https://ts.meeseva.telangana.gov.in" },
  { state: "Rajasthan", url: "https://emitra.rajasthan.gov.in" },
  { state: "West Bengal", url: "https://edistrict.wb.gov.in" },
];

export default function IncomeCertificatePage() {
  return (
    <div className="bg-gray-50 min-h-screen">
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <nav className="text-sm text-gray-500 mb-3">
            <Link href="/" className="hover:text-blue-700">Home</Link>
            <span className="mx-2">/</span>
            <Link href="/documents" className="hover:text-blue-700">Documents</Link>
            <span className="mx-2">/</span>
            <span className="text-gray-900 font-medium">Income Certificate</span>
          </nav>
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-br from-teal-500 to-green-600 rounded-xl flex items-center justify-center">
              <FileText className="w-5 h-5 text-white" />
            </div>
            <div>
              <h1 className="text-2xl sm:text-3xl font-bold text-gray-900">Income Certificate</h1>
              <p className="text-gray-600 mt-0.5">Apply online through your state&apos;s e-District portal or offline at Tehsil / Taluka office</p>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
        <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-6 sm:p-8">
          <div className="grid sm:grid-cols-3 gap-4 mb-6">
            <div className="bg-teal-50 rounded-xl p-4 text-center"><p className="text-xs text-gray-500">Processing Time</p><p className="text-lg font-bold text-gray-900">7–15 days</p></div>
            <div className="bg-green-50 rounded-xl p-4 text-center"><p className="text-xs text-gray-500">Fee</p><p className="text-lg font-bold text-gray-900">Rs 10–50</p></div>
            <div className="bg-blue-50 rounded-xl p-4 text-center"><p className="text-xs text-gray-500">Validity</p><p className="text-lg font-bold text-gray-900">1 year (usually)</p></div>
          </div>
          <h2 className="text-xl font-bold text-gray-900 mb-4">What is an Income Certificate?</h2>
          <p className="text-gray-700 leading-relaxed mb-4">An Income Certificate is an official document issued by the state government (through Tehsildar or Revenue Officer) certifying the annual income of an individual or family. It is required for availing income-based benefits like scholarships, fee waivers, reservations for EWS category, government scheme eligibility checks, and admission to government institutions at concessional fees.</p>
          <p className="text-gray-700 leading-relaxed">Income certificates are state-specific documents — the issuing authority, fees, process, and validity period vary by state. Most states now issue income certificates online through their e-Governance / e-District portals.</p>
        </div>

        <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-6 sm:p-8">
          <h2 className="text-xl font-bold text-gray-900 mb-4">When is an Income Certificate Required?</h2>
          <ul className="space-y-2 text-gray-700">
            {["Post-matric, pre-matric, and merit-based scholarship applications", "EWS (Economically Weaker Section) certificate for 10% reservation", "Fee concession at government schools, colleges, and medical institutions", "Eligibility proof for government housing, ration card category, and welfare schemes", "Ayushman Bharat (PMJAY) income-based eligibility", "Income tax exemption and 80C deductions for LIC, home loan, etc. (sometimes)"].map((item, i) => (
              <li key={i} className="flex items-start gap-2"><span className="w-1.5 h-1.5 bg-teal-600 rounded-full mt-2 flex-shrink-0"></span><span>{item}</span></li>
            ))}
          </ul>
        </div>

        <AdUnit />

        <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-6 sm:p-8">
          <h2 className="text-xl font-bold text-gray-900 mb-4">Documents Required</h2>
          <div className="grid sm:grid-cols-2 gap-6">
            <div>
              <h3 className="font-semibold text-gray-800 mb-2">Identity Proof (any one)</h3>
              <ul className="space-y-1 text-sm text-gray-700">
                <li>• Aadhaar card</li>
                <li>• Voter ID card</li>
                <li>• PAN card</li>
                <li>• Passport</li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold text-gray-800 mb-2">Address Proof</h3>
              <ul className="space-y-1 text-sm text-gray-700">
                <li>• Aadhaar card</li>
                <li>• Ration card</li>
                <li>• Utility bill (electricity / water)</li>
                <li>• Bank passbook</li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold text-gray-800 mb-2">Income Proof</h3>
              <ul className="space-y-1 text-sm text-gray-700">
                <li>• Salary certificate / pay slip (salaried)</li>
                <li>• ITR (income tax return) for last year</li>
                <li>• Self-declaration affidavit (for non-salaried / farmers)</li>
                <li>• Employer certificate (private / government)</li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold text-gray-800 mb-2">Other</h3>
              <ul className="space-y-1 text-sm text-gray-700">
                <li>• Passport size photograph</li>
                <li>• Application form (from portal or office)</li>
                <li>• Previous income certificate (for renewal)</li>
              </ul>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-6 sm:p-8">
          <h2 className="text-xl font-bold text-gray-900 mb-4">How to Apply</h2>
          <div className="grid sm:grid-cols-2 gap-6">
            <div>
              <h3 className="font-semibold text-gray-800 mb-3">Online</h3>
              <div className="space-y-3">
                {["Visit your state's e-District or e-Governance portal (links below)", "Register or log in with mobile OTP", "Find 'Income Certificate' under Revenue / Social Welfare services", "Fill the application form and upload scanned documents", "Pay the nominal fee online", "Track status and download certificate once approved"].map((step, i) => (
                  <div key={i} className="flex gap-2">
                    <span className="w-5 h-5 bg-teal-100 rounded-full flex items-center justify-center flex-shrink-0 text-xs font-bold text-teal-700">{i + 1}</span>
                    <p className="text-sm text-gray-700">{step}</p>
                  </div>
                ))}
              </div>
            </div>
            <div>
              <h3 className="font-semibold text-gray-800 mb-3">Offline (Tehsil / Taluka Office)</h3>
              <div className="space-y-3">
                {["Visit your local Tehsildar / Taluka Office or SDM office", "Collect the income certificate application form (free)", "Fill the form and attach required documents", "Submit at the designated counter with fee", "Collect the certificate within 7–15 working days or when notified"].map((step, i) => (
                  <div key={i} className="flex gap-2">
                    <span className="w-5 h-5 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0 text-xs font-bold text-blue-700">{i + 1}</span>
                    <p className="text-sm text-gray-700">{step}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-6 sm:p-8">
          <h2 className="text-xl font-bold text-gray-900 mb-4">State-wise Portal Links</h2>
          <div className="grid sm:grid-cols-2 gap-3">
            {stateCertLinks.map((item) => (
              <a key={item.state} href={item.url} target="_blank" rel="noopener noreferrer" className="flex items-center justify-between p-3 bg-gray-50 rounded-lg hover:bg-teal-50 hover:border-teal-200 border border-gray-200 transition-colors group">
                <span className="text-sm font-medium text-gray-800 group-hover:text-teal-800">{item.state}</span>
                <span className="text-xs text-teal-600">Apply →</span>
              </a>
            ))}
          </div>
          <p className="text-xs text-gray-500 mt-3">Other states: search &quot;[state name] e-district income certificate&quot; on Google to find your state&apos;s portal.</p>
        </div>

        <AdUnit />

        <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-6 sm:p-8">
          <h2 className="text-xl font-bold text-gray-900 mb-4">Frequently Asked Questions</h2>
          <div className="space-y-4">
            <div><h3 className="font-medium text-gray-900 mb-1">How long is an income certificate valid?</h3><p className="text-sm text-gray-600">Most states issue income certificates valid for one financial year (April to March). Some states like Maharashtra issue them for 6 months. For scholarship applications, you typically need a fresh certificate each academic year. Always check the specific requirement of the scheme or institution.</p></div>
            <div className="border-t border-gray-100 pt-4"><h3 className="font-medium text-gray-900 mb-1">What income is counted — family income or individual?</h3><p className="text-sm text-gray-600">Most income certificates cover total annual family income — including income from all adult members of the family. The specific definition varies by state and the purpose for which the certificate is being obtained. When in doubt, ask the issuing officer or the institution requiring the certificate.</p></div>
            <div className="border-t border-gray-100 pt-4"><h3 className="font-medium text-gray-900 mb-1">Can I use a self-declaration if I have no formal income proof?</h3><p className="text-sm text-gray-600">Yes, most states accept a self-declaration affidavit on stamp paper from farmers, daily wage workers, and self-employed individuals who do not have formal income documents. The Tehsildar or BDO may also conduct a field verification in such cases.</p></div>
          </div>
        </div>
      </div>
    </div>
  );
}
