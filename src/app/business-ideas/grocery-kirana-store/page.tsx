import type { Metadata } from "next";
import Link from "next/link";
import { CheckCircle2, XCircle, AlertTriangle, ExternalLink } from "lucide-react";
import AdUnit from "@/components/AdUnit";

export const metadata: Metadata = {
  title: "Kirana / Grocery Store Business in India — Start, Investment & Income",
  description:
    "Start a kirana store in India with ₹1–5 lakh. Complete guide — shop selection, wholesale buying, GST, FSSAI licence, competition from Blinkit and how to survive it.",
  alternates: { canonical: "https://indiaassist.online/business-ideas/grocery-kirana-store" },
};

export default function KiranaStorePage() {
  return (
    <div className="bg-gray-50 min-h-screen">
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <nav className="text-sm text-gray-500 mb-3">
            <Link href="/" className="hover:text-blue-700">Home</Link>
            <span className="mx-2">/</span>
            <Link href="/business-ideas" className="hover:text-blue-700">Business Ideas</Link>
            <span className="mx-2">/</span>
            <span className="text-gray-900 font-medium">Kirana Store</span>
          </nav>
          <div className="flex flex-wrap items-center gap-2 mb-3">
            <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-yellow-100 text-yellow-800">Retail</span>
            <span className="text-xs font-medium px-2 py-0.5 rounded-full bg-amber-100 text-amber-800">Medium</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-bold text-gray-900">Kirana / Grocery Store Business in India</h1>
          <p className="text-gray-600 mt-2">India has 12 million kirana stores — the most resilient retail format in the world. Here is how to run one profitably in 2025.</p>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-7">

        <div className="grid grid-cols-3 gap-4">
          {[
            { label: "Startup Investment", value: "₹1 – ₹5 Lakh" },
            { label: "Monthly Revenue", value: "₹1 – ₹5 Lakh" },
            { label: "Net Profit Margin", value: "8 – 15%" },
          ].map((s) => (
            <div key={s.label} className="bg-white rounded-xl border border-gray-200 p-4 text-center shadow-sm">
              <p className="text-xs text-gray-500">{s.label}</p>
              <p className="text-base font-bold text-gray-900 mt-1">{s.value}</p>
            </div>
          ))}
        </div>

        <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-6">
          <h2 className="text-xl font-bold text-gray-900 mb-3">Why Kirana Stores Still Win</h2>
          <p className="text-gray-700 leading-relaxed mb-3">Despite Blinkit, Zepto, and JioMart, India's 12 million kirana stores process over 90% of the country's grocery sales. They survive because they offer credit to regular customers, deliver within minutes by phone call, stock hyper-local items, and require no minimum order. That relationship-driven convenience is something no app can fully replicate.</p>
          <p className="text-gray-700 leading-relaxed">The key is location. A kirana store in a dense residential area, a labour colony, or a small-town market will always have walk-in customers. The challenge is not demand — it is managing inventory, margins, and credit given to customers.</p>
        </div>

        <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-6">
          <h2 className="text-xl font-bold text-gray-900 mb-4">Investment Breakdown</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead><tr className="bg-gray-50 border-b border-gray-200"><th className="text-left py-3 px-4 font-semibold text-gray-900">Item</th><th className="text-left py-3 px-4 font-semibold text-gray-900">Cost Range</th></tr></thead>
              <tbody className="divide-y divide-gray-100">
                <tr><td className="py-3 px-4 text-gray-700">Shop deposit + first month rent</td><td className="py-3 px-4">₹30,000 – ₹1,50,000</td></tr>
                <tr><td className="py-3 px-4 text-gray-700">Shelving, counter, storage racks</td><td className="py-3 px-4">₹20,000 – ₹50,000</td></tr>
                <tr><td className="py-3 px-4 text-gray-700">Initial stock (opening inventory)</td><td className="py-3 px-4">₹50,000 – ₹2,00,000</td></tr>
                <tr><td className="py-3 px-4 text-gray-700">Weighing scale, billing machine, POS</td><td className="py-3 px-4">₹5,000 – ₹20,000</td></tr>
                <tr><td className="py-3 px-4 text-gray-700">FSSAI State Licence</td><td className="py-3 px-4">₹2,000 – ₹5,000/year</td></tr>
                <tr><td className="py-3 px-4 text-gray-700">GST registration (if turnover &gt; ₹40L)</td><td className="py-3 px-4">Free (online)</td></tr>
                <tr><td className="py-3 px-4 text-gray-700">Trade licence from local municipality</td><td className="py-3 px-4">₹500 – ₹5,000/year</td></tr>
                <tr className="bg-blue-50"><td className="py-3 px-4 font-bold text-gray-900">Total</td><td className="py-3 px-4 font-bold text-blue-700">₹1,07,500 – ₹4,30,000</td></tr>
              </tbody>
            </table>
          </div>
        </div>

        <AdUnit />

        <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-6">
          <h2 className="text-xl font-bold text-gray-900 mb-5">How to Start</h2>
          <div className="space-y-5">
            {[
              { n: 1, title: "Choose the right location", body: "This is the single most important decision. Look for high foot traffic — residential colony entrances, near bus stops, schools, or labour housing. Walk the area at different times of day before signing a lease. Avoid locations already served by 2–3 strong kirana stores within 200 metres." },
              { n: 2, title: "Identify your wholesale suppliers", body: "Visit your city's wholesale mandi or APMC market. For branded goods, contact FMCG distributors (HUL, ITC, Nestlé, etc.) who operate in your area. Buying directly from distributors gives 10–15% better margins than buying from other retailers." },
              { n: 3, title: "Register your business", body: "Get a FSSAI licence, trade licence from your municipal corporation, and register your shop under the Shops and Establishments Act of your state. If your expected annual turnover is above ₹40 lakh, register for GST. These are all one-time processes." },
              { n: 4, title: "Stock strategically", body: "Do not try to stock everything on day one. Focus on the 150 most-bought items in your area — staples like rice, dal, oil, sugar, flour, and the top 20 FMCG brands. Expand stock slowly based on what customers ask for. Dead stock kills margins." },
              { n: 5, title: "Set up UPI and digital payments", body: "Accept Google Pay, PhonePe, and UPI from day one. Put your QR code prominently. Customers who pay digitally tend to spend more per visit and return more often. Apply for a Bharat QR or simple UPI QR — both are free." },
              { n: 6, title: "Manage credit carefully", body: "Credit to regular customers is a traditional advantage of kirana stores — but it is also the biggest cause of kirana store failures. Keep a physical ledger. Set a maximum credit limit per household. Chase dues weekly, not monthly." },
              { n: 7, title: "Partner with Blinkit/Zepto as a dark store (optional)", body: "Several quick-commerce platforms now partner with existing kirana stores to fulfil hyperlocal orders. If you are well-stocked and located in a dense area, this can add ₹20,000–₹50,000/month in additional revenue with no extra customer acquisition cost." },
            ].map((s) => (
              <div key={s.n} className="flex gap-4">
                <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0 text-sm font-bold text-blue-700">{s.n}</div>
                <div>
                  <p className="font-semibold text-gray-900">{s.title}</p>
                  <p className="text-sm text-gray-600 mt-0.5 leading-relaxed">{s.body}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-6">
          <h2 className="text-xl font-bold text-gray-900 mb-4">Government Schemes & Loans</h2>
          <div className="space-y-3">
            {[
              { title: "PM Mudra Yojana — Kishore / Tarun", href: "/schemes/mudra", desc: "Loans of ₹50,000–₹10 lakh without collateral for established micro/small businesses." },
              { title: "PM Jan Dhan Yojana", href: "/schemes/jan-dhan", desc: "Zero balance account with overdraft facility up to ₹10,000 — useful for initial working capital." },
            ].map((s) => (
              <Link key={s.href} href={s.href} className="flex items-start gap-3 p-4 bg-blue-50 rounded-xl hover:bg-blue-100 transition-colors group">
                <div className="flex-1">
                  <p className="text-sm font-semibold text-blue-800 group-hover:underline">{s.title}</p>
                  <p className="text-xs text-blue-700 mt-0.5">{s.desc}</p>
                </div>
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
                {["Evergreen demand — grocery is non-cyclical", "Daily cash flow once established", "Credit relationships create loyal repeat customers", "Can be run by family members without hiring staff", "Easy to expand into home delivery"].map((p, i) => (
                  <li key={i} className="flex items-start gap-2 text-sm text-gray-700"><CheckCircle2 className="w-4 h-4 text-green-500 flex-shrink-0 mt-0.5" />{p}</li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="text-sm font-semibold text-red-600 mb-2">Challenges</h3>
              <ul className="space-y-2">
                {["Thin margins (8–15%) — volume matters", "Customer credit can turn into bad debt", "Quick commerce apps are real competition in cities", "Stock management requires daily discipline", "Long working hours (typically 7 AM – 10 PM)"].map((c, i) => (
                  <li key={i} className="flex items-start gap-2 text-sm text-gray-700"><XCircle className="w-4 h-4 text-red-400 flex-shrink-0 mt-0.5" />{c}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div className="flex gap-3 rounded-xl border border-red-200 bg-red-50 p-4">
          <AlertTriangle className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
          <div>
            <p className="text-sm font-semibold text-red-800">Avoid fake franchise schemes</p>
            <p className="text-sm text-red-700 mt-0.5">Be cautious of "authorised distributor" or "franchise" offers from unknown brands asking for upfront joining fees. Verify any FMCG distributor through the brand's official website before signing any agreement or paying money.</p>
          </div>
        </div>

        <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-6">
          <h2 className="text-xl font-bold text-gray-900 mb-4">Frequently Asked Questions</h2>
          <div className="space-y-4">
            {[
              { q: "Do I need GST to open a kirana store?", a: "GST registration is mandatory only if your annual turnover exceeds ₹40 lakh (for goods). Below that, it is voluntary. However, registering for GST allows you to claim input tax credit on purchases from distributors, which can improve your margins. Many distributors prefer to deal with GST-registered stores." },
              { q: "How do I compete with Blinkit and Zepto?", a: "Focus on credit, personal relationships, and niche stocking. Quick-commerce apps have no-credit, no-relationship models. Your advantage is knowing your customers personally, extending credit to regulars, stocking the specific brands they prefer, and delivering by phone call in 5 minutes. Also consider partnering as a dark store rather than competing." },
              { q: "What is the best location for a kirana store?", a: "Dense residential areas with low-income or middle-income households, areas near factories or labour colonies, small-town high streets, and near vegetable markets. Avoid high-rent commercial malls where you can't compete on cost." },
            ].map((f, i) => (
              <div key={i}>
                {i > 0 && <div className="border-t border-gray-100 mb-4" />}
                <h3 className="font-medium text-gray-900 mb-1">{f.q}</h3>
                <p className="text-sm text-gray-600">{f.a}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="flex items-center justify-between pt-2">
          <Link href="/business-ideas" className="text-sm text-blue-700 hover:underline">← All Business Ideas</Link>
          <Link href="/business-ideas/dairy-farming" className="text-sm text-blue-700 hover:underline">Next: Dairy Farming →</Link>
        </div>
      </div>
    </div>
  );
}
