import type { Metadata } from "next";
import Link from "next/link";
import { CheckCircle2, XCircle, AlertTriangle, ExternalLink } from "lucide-react";
import AdUnit from "@/components/AdUnit";

export const metadata: Metadata = {
  title: "Mobile Phone Repair Shop Business — Start, Investment & Income India",
  description:
    "Start a mobile phone repair shop in India with ₹30,000–₹1 lakh. Training, tools, pricing, spare parts suppliers, PM Vishwakarma scheme, and income potential.",
  alternates: { canonical: "https://indiaassist.online/business-ideas/mobile-phone-repair-shop" },
};

export default function MobileRepairPage() {
  return (
    <div className="bg-gray-50 min-h-screen">
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <nav className="text-sm text-gray-500 mb-3">
            <Link href="/" className="hover:text-blue-700">Home</Link><span className="mx-2">/</span>
            <Link href="/business-ideas" className="hover:text-blue-700">Business Ideas</Link><span className="mx-2">/</span>
            <span className="text-gray-900 font-medium">Mobile Phone Repair Shop</span>
          </nav>
          <div className="flex flex-wrap items-center gap-2 mb-3">
            <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-blue-100 text-blue-800">Services</span>
            <span className="text-xs font-medium px-2 py-0.5 rounded-full bg-amber-100 text-amber-800">Medium</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-bold text-gray-900">Mobile Phone Repair Shop Business</h1>
          <p className="text-gray-600 mt-2">India has 1.1 billion mobile users. Screen cracks, charging issues, and battery replacements create daily demand — a skilled repair technician earns ₹30,000–₹80,000/month.</p>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-7">

        <div className="grid grid-cols-3 gap-4">
          {[{ label: "Startup Cost", value: "₹30,000 – ₹1 Lakh" }, { label: "Monthly Income", value: "₹25,000 – ₹80,000" }, { label: "Break-even", value: "2 – 4 months" }].map((s) => (
            <div key={s.label} className="bg-white rounded-xl border border-gray-200 p-4 text-center shadow-sm">
              <p className="text-xs text-gray-500">{s.label}</p>
              <p className="text-base font-bold text-gray-900 mt-1">{s.value}</p>
            </div>
          ))}
        </div>

        <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-6">
          <h2 className="text-xl font-bold text-gray-900 mb-3">Why This Business Has Permanent Demand</h2>
          <p className="text-gray-700 leading-relaxed mb-3">India activates 25–30 million new smartphones every month. With every new phone come cracked screens, dead batteries, charging port issues, and software problems. Authorised service centres of brands like Samsung, Vivo, and Oppo are expensive and have long wait times — creating a massive market for independent, fast, affordable repair shops.</p>
          <p className="text-gray-700 leading-relaxed">A shop in a high-footfall area — near a market, bus stand, or college — can handle 10–20 repairs per day at an average ticket size of ₹300–₹1,500. The gross revenue easily reaches ₹1–₹1.5 lakh/month for a skilled operator with a good location.</p>
        </div>

        <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-6">
          <h2 className="text-xl font-bold text-gray-900 mb-4">Investment Breakdown</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead><tr className="bg-gray-50 border-b border-gray-200"><th className="text-left py-3 px-4 font-semibold text-gray-900">Item</th><th className="text-left py-3 px-4 font-semibold text-gray-900">Cost</th></tr></thead>
              <tbody className="divide-y divide-gray-100">
                <tr><td className="py-3 px-4 text-gray-700">Repair toolkit (screwdrivers, openers, spudgers, tweezers)</td><td className="py-3 px-4">₹2,000 – ₹5,000</td></tr>
                <tr><td className="py-3 px-4 text-gray-700">Hot air rework station / soldering station</td><td className="py-3 px-4">₹5,000 – ₹15,000</td></tr>
                <tr><td className="py-3 px-4 text-gray-700">Screen replacement machine (optional for glass-only)</td><td className="py-3 px-4">₹8,000 – ₹20,000</td></tr>
                <tr><td className="py-3 px-4 text-gray-700">Initial spare parts stock (screens, batteries, charger ICs)</td><td className="py-3 px-4">₹10,000 – ₹30,000</td></tr>
                <tr><td className="py-3 px-4 text-gray-700">Shop signboard, counter, display</td><td className="py-3 px-4">₹5,000 – ₹15,000</td></tr>
                <tr><td className="py-3 px-4 text-gray-700">First month shop rent + deposit</td><td className="py-3 px-4">₹10,000 – ₹30,000</td></tr>
                <tr className="bg-blue-50"><td className="py-3 px-4 font-bold text-gray-900">Total</td><td className="py-3 px-4 font-bold text-blue-700">₹40,000 – ₹1,15,000</td></tr>
              </tbody>
            </table>
          </div>
        </div>

        <AdUnit />

        <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-6">
          <h2 className="text-xl font-bold text-gray-900 mb-5">How to Start</h2>
          <div className="space-y-4">
            {[
              { n: 1, title: "Learn mobile repair skills", body: "If you don't already know repair, take a 1–3 month hands-on course. Good training institutes are available in every city for ₹5,000–₹15,000. YouTube has extensive free tutorials for specific brands and models. Start with common repairs: screen replacement, battery, charging port, speaker — these account for 80% of work." },
              { n: 2, title: "Source spare parts reliably", body: "Find a trusted spare parts wholesaler. Major wholesale markets: Ghaffar Market (Delhi), Lamington Road (Mumbai), SP Road (Bengaluru), Palika Bazar (various cities). For premium parts, use authorised distributors. Avoid very cheap Chinese parts — they damage your reputation if they fail in a month." },
              { n: 3, title: "Pick the right location", body: "A busy market lane, near a bus stand, mobile phone retail shops, or college area. Foot traffic matters more than shop size. A 100 sq ft shop in the right location beats a 300 sq ft shop on a quiet lane. Some successful operators start from a small cart or kiosk." },
              { n: 4, title: "Set transparent pricing", body: "Display a price board outside your shop for the 10–15 most common repairs (screen replacement by model, battery, charging port, etc.). Transparency builds trust and reduces negotiation time. Example: iPhone screen: ₹1,200–₹3,500. Samsung screen: ₹600–₹2,000. Battery: ₹200–₹600." },
              { n: 5, title: "Add phone accessories for extra income", body: "Sell covers, screen guards, chargers, earphones, and power banks alongside repairs. Accessories can contribute 20–30% of total revenue with very high margins (40–60%) and no skill requirement." },
              { n: 6, title: "Register under PM Vishwakarma (Locksmith category)", body: "Although not listed as 'mobile repair', some states include electronics repair under the PM Vishwakarma scheme. Check your state's eligibility at pmvishwakarma.gov.in. The toolkit grant can subsidise your initial equipment purchase significantly." },
            ].map((s) => (
              <div key={s.n} className="flex gap-4">
                <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0 text-sm font-bold text-blue-700">{s.n}</div>
                <div><p className="font-semibold text-gray-900">{s.title}</p><p className="text-sm text-gray-600 mt-0.5 leading-relaxed">{s.body}</p></div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-6">
          <h2 className="text-xl font-bold text-gray-900 mb-4">Government Schemes</h2>
          <div className="space-y-3">
            {[
              { title: "PM Mudra Yojana", href: "/schemes/mudra", desc: "Loan of ₹50,000–₹10 lakh for buying equipment and expanding your shop." },
              { title: "PM Vishwakarma Yojana", href: "/schemes/pm-vishwakarma", desc: "Check eligibility — electronics/repair trades may qualify for toolkit grant and subsidised loan." },
            ].map((s) => (
              <Link key={s.href} href={s.href} className="flex items-start gap-3 p-4 bg-blue-50 rounded-xl hover:bg-blue-100 transition-colors group">
                <div className="flex-1"><p className="text-sm font-semibold text-blue-800 group-hover:underline">{s.title}</p><p className="text-xs text-blue-700 mt-0.5">{s.desc}</p></div>
                <ExternalLink className="w-4 h-4 text-blue-500 flex-shrink-0 mt-0.5" />
              </Link>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-6">
          <h2 className="text-xl font-bold text-gray-900 mb-4">Pros & Cons</h2>
          <div className="grid sm:grid-cols-2 gap-5">
            <div>
              <h3 className="text-sm font-semibold text-green-700 mb-2">Advantages</h3>
              <ul className="space-y-2">
                {["Daily cash income", "High demand — every person has a phone", "Skill-based — hard to replace with apps", "Can add accessories for passive income", "Scales to multi-brand service centre"].map((p, i) => (
                  <li key={i} className="flex items-start gap-2 text-sm text-gray-700"><CheckCircle2 className="w-4 h-4 text-green-500 flex-shrink-0 mt-0.5" />{p}</li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="text-sm font-semibold text-red-600 mb-2">Challenges</h3>
              <ul className="space-y-2">
                {["Fake / low-quality parts can damage reputation", "Phone models change rapidly — need to keep learning", "Risk of data theft allegations", "Authorised centres are preferred for warranty issues", "High-end models need expensive tools"].map((c, i) => (
                  <li key={i} className="flex items-start gap-2 text-sm text-gray-700"><XCircle className="w-4 h-4 text-red-400 flex-shrink-0 mt-0.5" />{c}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div className="flex gap-3 rounded-xl border border-red-200 bg-red-50 p-4">
          <AlertTriangle className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
          <div>
            <p className="text-sm font-semibold text-red-800">Never access a customer's private data</p>
            <p className="text-sm text-red-700 mt-0.5">Always return the phone without accessing personal photos, messages, or apps. Data theft allegations destroy businesses instantly. Develop a habit of working in front of customers for sensitive repairs and never ask for passwords unless strictly necessary for software issues.</p>
          </div>
        </div>

        <div className="flex items-center justify-between pt-2">
          <Link href="/business-ideas" className="text-sm text-blue-700 hover:underline">← All Business Ideas</Link>
          <Link href="/business-ideas/beauty-parlour-salon" className="text-sm text-blue-700 hover:underline">Next: Beauty Parlour →</Link>
        </div>
      </div>
    </div>
  );
}
