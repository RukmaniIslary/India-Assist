import type { Metadata } from "next";
import Link from "next/link";
import { CheckCircle2, XCircle, AlertTriangle } from "lucide-react";
import AdUnit from "@/components/AdUnit";

export const metadata: Metadata = {
  title: "Tuition & Coaching Centre Business in India — Start with ₹5,000",
  description:
    "Start a tuition or coaching centre in India from home with under ₹5,000. How to find students, pricing, subjects, scaling to a full centre, and income potential.",
  alternates: { canonical: "https://indiaassist.online/business-ideas/tuition-coaching-centre" },
};

export default function TuitionPage() {
  return (
    <div className="bg-gray-50 min-h-screen">
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <nav className="text-sm text-gray-500 mb-3">
            <Link href="/" className="hover:text-blue-700">Home</Link><span className="mx-2">/</span>
            <Link href="/business-ideas" className="hover:text-blue-700">Business Ideas</Link><span className="mx-2">/</span>
            <span className="text-gray-900 font-medium">Tuition & Coaching Centre</span>
          </nav>
          <div className="flex flex-wrap items-center gap-2 mb-3">
            <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-blue-100 text-blue-800">Services</span>
            <span className="text-xs font-medium px-2 py-0.5 rounded-full bg-green-100 text-green-800">Easy</span>
            <span className="text-xs font-medium px-2 py-0.5 rounded-full bg-purple-100 text-purple-800">Home-Based</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-bold text-gray-900">Tuition & Coaching Centre Business</h1>
          <p className="text-gray-600 mt-2">India's private tuition market is worth over ₹1 lakh crore. Starting a home-based coaching centre costs almost nothing and can grow into a full institute.</p>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-7">

        <div className="grid grid-cols-3 gap-4">
          {[{ label: "Startup Cost", value: "₹5,000 – ₹20,000" }, { label: "Monthly Income", value: "₹20,000 – ₹80,000" }, { label: "Break-even", value: "Month 1" }].map((s) => (
            <div key={s.label} className="bg-white rounded-xl border border-gray-200 p-4 text-center shadow-sm">
              <p className="text-xs text-gray-500">{s.label}</p>
              <p className="text-base font-bold text-gray-900 mt-1">{s.value}</p>
            </div>
          ))}
        </div>

        <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-6">
          <h2 className="text-xl font-bold text-gray-900 mb-3">Why This Business Works</h2>
          <p className="text-gray-700 leading-relaxed mb-3">Every parent in India wants their child to perform well in school. The gap between what schools teach and what exams demand drives one of the world's largest private education markets. A single qualified teacher operating from a room at home can earn ₹30,000–₹50,000/month within 3–6 months of starting.</p>
          <p className="text-gray-700 leading-relaxed">The overhead is near zero — you need a whiteboard, some chairs, and the subject knowledge you already have. As you build a reputation, you can hire other teachers, expand to new subjects, and register as a private coaching institute.</p>
        </div>

        <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-6">
          <h2 className="text-xl font-bold text-gray-900 mb-5">How to Start</h2>
          <div className="space-y-5">
            {[
              { n: 1, title: "Pick your subject and level", body: "Be specific — 'Class 6–10 Maths and Science' is better than 'all subjects'. Specialisation builds a faster reputation. High demand subjects: Mathematics, Science (Physics, Chemistry, Biology), English, and competitive exam coaching (NEET, JEE foundation, UPSC, SSC)." },
              { n: 2, title: "Set up your teaching space", body: "A 10×12 ft room can seat 8–10 students. Buy a whiteboard (₹1,500–₹3,000), 8–10 plastic chairs (₹300–400 each), and a small table. Total furniture cost: ₹5,000–₹7,000. Good lighting is essential — invest ₹1,000 in LED tubes." },
              { n: 3, title: "Set your fees", body: "Market rates vary by city and subject. Typical ranges: Class 1–5: ₹300–600/month per subject. Class 6–10: ₹500–1,200/month per subject. Class 11–12: ₹1,000–2,500/month per subject. NEET/JEE foundation: ₹2,000–5,000/month. Start slightly below market to attract first students, then raise fees after 6 months." },
              { n: 4, title: "Get your first 10 students", body: "Tell every neighbour personally. Put up notices in nearby schools, stationery shops, and apartment notice boards. Offer first month at 50% discount. One satisfied student brings 3–4 referrals — word-of-mouth from parents is by far the most powerful marketing for tuition centres." },
              { n: 5, title: "Register under MSME / Shops Act (optional)", body: "Not legally required to start, but once you have 10+ students, registering as a sole proprietorship and getting an MSME Udyam certificate opens access to bank loans, government schemes, and builds institutional credibility with parents." },
              { n: 6, title: "Scale to a full coaching institute", body: "At 50+ students across multiple teachers, consider renting a larger space and charging higher fees for a branded institute name. Coaching institutes in tier-2 cities with 200+ students regularly generate ₹3–5 lakh/month in revenue." },
            ].map((s) => (
              <div key={s.n} className="flex gap-4">
                <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0 text-sm font-bold text-blue-700">{s.n}</div>
                <div><p className="font-semibold text-gray-900">{s.title}</p><p className="text-sm text-gray-600 mt-0.5 leading-relaxed">{s.body}</p></div>
              </div>
            ))}
          </div>
        </div>

        <AdUnit />

        <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-6">
          <h2 className="text-xl font-bold text-gray-900 mb-4">Income Examples</h2>
          <div className="space-y-4">
            <div className="bg-gray-50 rounded-xl p-4">
              <p className="font-semibold text-gray-900 mb-1">Home tuition (Class 8–10 Maths) — 20 students</p>
              <p className="text-sm text-gray-600">20 students × ₹800/month = <span className="font-bold text-green-700">₹16,000/month</span>. Zero overhead, net = gross.</p>
            </div>
            <div className="bg-gray-50 rounded-xl p-4">
              <p className="font-semibold text-gray-900 mb-1">Group coaching centre (Maths + Science, Class 6–10) — 50 students</p>
              <p className="text-sm text-gray-600">50 × ₹1,200 = ₹60,000. Rent + 1 assistant: ₹18,000. Net: <span className="font-bold text-green-700">≈ ₹42,000/month</span>.</p>
            </div>
            <div className="bg-gray-50 rounded-xl p-4">
              <p className="font-semibold text-gray-900 mb-1">NEET/JEE foundation centre — 30 students</p>
              <p className="text-sm text-gray-600">30 × ₹3,500 = ₹1,05,000. Expenses ₹25,000. Net: <span className="font-bold text-green-700">≈ ₹80,000/month</span>.</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-6">
          <h2 className="text-xl font-bold text-gray-900 mb-4">Pros & Cons</h2>
          <div className="grid sm:grid-cols-2 gap-5">
            <div>
              <h3 className="text-sm font-semibold text-green-700 mb-2">Advantages</h3>
              <ul className="space-y-2">
                {["Near-zero startup cost", "Payment collected monthly in advance", "No inventory, no raw material", "Scales easily by adding teachers", "Recession-proof — parents always invest in education"].map((p, i) => (
                  <li key={i} className="flex items-start gap-2 text-sm text-gray-700"><CheckCircle2 className="w-4 h-4 text-green-500 flex-shrink-0 mt-0.5" />{p}</li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="text-sm font-semibold text-red-600 mb-2">Challenges</h3>
              <ul className="space-y-2">
                {["Exam-season dependent — June–March busy, April–May slow", "Reputation risk if results are poor", "Competition from online platforms (Byju's, Vedantu)", "Student retention needs consistent quality", "Hard to raise fees once set for existing students"].map((c, i) => (
                  <li key={i} className="flex items-start gap-2 text-sm text-gray-700"><XCircle className="w-4 h-4 text-red-400 flex-shrink-0 mt-0.5" />{c}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div className="flex gap-3 rounded-xl border border-red-200 bg-red-50 p-4">
          <AlertTriangle className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
          <div>
            <p className="text-sm font-semibold text-red-800">Franchise coaching centre scams</p>
            <p className="text-sm text-red-700 mt-0.5">Be very cautious of paid franchise offers from large coaching brands asking ₹2–10 lakh to use their name. Many are fraudulent. If you do consider a franchise, verify the brand's track record, speak to existing franchisees, and have a lawyer review the agreement.</p>
          </div>
        </div>

        <div className="flex items-center justify-between pt-2">
          <Link href="/business-ideas" className="text-sm text-blue-700 hover:underline">← All Business Ideas</Link>
          <Link href="/business-ideas/tailoring-boutique" className="text-sm text-blue-700 hover:underline">Next: Tailoring →</Link>
        </div>
      </div>
    </div>
  );
}
