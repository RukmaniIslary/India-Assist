import type { Metadata } from "next";
import Link from "next/link";
import { CheckCircle2, XCircle, AlertTriangle, ExternalLink } from "lucide-react";
import AdUnit from "@/components/AdUnit";

export const metadata: Metadata = {
  title: "Tiffin Service Business in India — How to Start, Investment & Income",
  description:
    "Start a tiffin service business in India with ₹10,000–₹30,000. Learn the complete process — kitchen setup, pricing, customers, delivery, FSSAI licence and government schemes.",
  alternates: { canonical: "https://indiaassist.online/business-ideas/tiffin-service" },
};

export default function TiffinServicePage() {
  return (
    <div className="bg-gray-50 min-h-screen">
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <nav className="text-sm text-gray-500 mb-3">
            <Link href="/" className="hover:text-blue-700">Home</Link>
            <span className="mx-2">/</span>
            <Link href="/business-ideas" className="hover:text-blue-700">Business Ideas</Link>
            <span className="mx-2">/</span>
            <span className="text-gray-900 font-medium">Tiffin Service</span>
          </nav>
          <div className="flex flex-wrap items-center gap-2 mb-3">
            <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-orange-100 text-orange-800">Food</span>
            <span className="text-xs font-medium px-2 py-0.5 rounded-full bg-green-100 text-green-800">Easy to Start</span>
            <span className="text-xs font-medium px-2 py-0.5 rounded-full bg-blue-100 text-blue-800">Home-Based</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-bold text-gray-900">Tiffin Service Business in India</h1>
          <p className="text-gray-600 mt-2">Home-cooked meals for office workers, students, and bachelors — one of India's most reliable low-investment businesses.</p>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-7">

        {/* Key numbers */}
        <div className="grid grid-cols-3 gap-4">
          {[
            { label: "Startup Investment", value: "₹10,000 – ₹30,000" },
            { label: "Monthly Income", value: "₹20,000 – ₹60,000" },
            { label: "Break-even", value: "1 – 3 months" },
          ].map((s) => (
            <div key={s.label} className="bg-white rounded-xl border border-gray-200 p-4 text-center shadow-sm">
              <p className="text-xs text-gray-500">{s.label}</p>
              <p className="text-base font-bold text-gray-900 mt-1">{s.value}</p>
            </div>
          ))}
        </div>

        {/* Overview */}
        <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-6">
          <h2 className="text-xl font-bold text-gray-900 mb-3">Why Tiffin Service Works in India</h2>
          <p className="text-gray-700 leading-relaxed mb-3">
            India has tens of millions of people — office workers, college students, bachelors, working couples — who need fresh, affordable, home-style food every day but have no time or space to cook. The tiffin service business directly serves this gap.
          </p>
          <p className="text-gray-700 leading-relaxed mb-3">
            Unlike a restaurant, you work from your own kitchen with no need for a commercial space, no sitting arrangement, and no large staff. You cook once or twice a day and deliver to a fixed set of regular customers. Once you have 40–60 customers paying ₹2,000–₹3,500 per month each, the income is stable and predictable.
          </p>
          <p className="text-gray-700 leading-relaxed">
            The business is especially strong near IT parks, industrial areas, college campuses, and in cities with large migrant populations. Cities like Pune, Bengaluru, Delhi-NCR, Hyderabad, and Mumbai have thousands of successful tiffin operators running from residential kitchens.
          </p>
        </div>

        {/* Investment breakdown */}
        <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-6">
          <h2 className="text-xl font-bold text-gray-900 mb-4">Investment Required</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead><tr className="bg-gray-50 border-b border-gray-200"><th className="text-left py-3 px-4 font-semibold text-gray-900">Item</th><th className="text-left py-3 px-4 font-semibold text-gray-900">Cost</th></tr></thead>
              <tbody className="divide-y divide-gray-100">
                <tr><td className="py-3 px-4 text-gray-700">Extra utensils, pots, dabba containers</td><td className="py-3 px-4 font-medium">₹5,000 – ₹10,000</td></tr>
                <tr><td className="py-3 px-4 text-gray-700">Gas cylinder + stove upgrade (if needed)</td><td className="py-3 px-4 font-medium">₹2,000 – ₹5,000</td></tr>
                <tr><td className="py-3 px-4 text-gray-700">FSSAI registration (Basic)</td><td className="py-3 px-4 font-medium">₹100/year</td></tr>
                <tr><td className="py-3 px-4 text-gray-700">Packaging (boxes, carry bags)</td><td className="py-3 px-4 font-medium">₹2,000 – ₹5,000</td></tr>
                <tr><td className="py-3 px-4 text-gray-700">Marketing (pamphlets, WhatsApp group setup)</td><td className="py-3 px-4 font-medium">₹500 – ₹2,000</td></tr>
                <tr><td className="py-3 px-4 text-gray-700">Delivery cycle or arrangement</td><td className="py-3 px-4 font-medium">₹0 – ₹8,000</td></tr>
                <tr className="bg-blue-50"><td className="py-3 px-4 font-semibold text-gray-900">Total</td><td className="py-3 px-4 font-bold text-blue-700">₹9,600 – ₹30,100</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-sm text-gray-500 mt-3">Working capital for first month's groceries: ₹10,000–₹20,000 (recovered from customer payments before the month ends if you collect in advance).</p>
        </div>

        <AdUnit />

        {/* Steps */}
        <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-6">
          <h2 className="text-xl font-bold text-gray-900 mb-5">How to Start — Step by Step</h2>
          <div className="space-y-5">
            {[
              { n: 1, title: "Choose your target customer and area", body: "Decide who you will serve — office workers, college students, or both. Find out how many potential customers live or work within 2–3 km of your home. Talk to building security guards, office HR managers, or college hostel wardens. A building with 50 bachelor flats is a goldmine." },
              { n: 2, title: "Set your menu and pricing", body: "Start with a simple, fixed 2–3 roti, dal, sabzi, rice menu. Introductory price of ₹80–₹120 per meal or ₹2,000–₹3,000 per month subscription. Keep one or two meal options — do not over-complicate it in the beginning. Offer a free trial for the first 2 days." },
              { n: 3, title: "Get FSSAI Basic Registration", body: "Any food business in India must register under FSSAI. For home-based kitchens with turnover below ₹12 lakh/year, Basic Registration costs only ₹100/year at fssai.gov.in. This protects you legally and builds customer trust." },
              { n: 4, title: "Set up your kitchen workflow", body: "Cook in batches. Buy groceries in bulk weekly to lower costs. Prep vegetables the night before. Have dedicated dabbas numbered for each customer. Invest in a good insulated bag to keep food hot during delivery." },
              { n: 5, title: "Build your first 10 customers", body: "Post in local WhatsApp groups, Facebook community groups, and put up a notice board in nearby offices and PGs. Offer 2 days free to everyone who refers a new customer. Word of mouth is the fastest growth engine for tiffin businesses." },
              { n: 6, title: "Scale to 40–60 customers", body: "Once you hit 20 customers, hire one delivery person (₹8,000–₹12,000/month) and a part-time kitchen helper. At 40–60 subscriptions at ₹3,000/month each, your gross revenue is ₹1.2–₹1.8 lakh/month with net profit of ₹40,000–₹60,000 after all costs." },
              { n: 7, title: "Register on Swiggy/Zomato (optional)", body: "Once established, list on Swiggy Daily or Zomato homestyle kitchens to get additional orders beyond your regular subscribers. This can add 20–30% to your revenue with no extra effort." },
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

        {/* Income model */}
        <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-6">
          <h2 className="text-xl font-bold text-gray-900 mb-4">Income Model (40 customers)</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead><tr className="bg-gray-50 border-b border-gray-200"><th className="text-left py-3 px-4 font-semibold text-gray-900">Item</th><th className="text-right py-3 px-4 font-semibold text-gray-900">Monthly Amount</th></tr></thead>
              <tbody className="divide-y divide-gray-100">
                <tr><td className="py-3 px-4 text-gray-700">Revenue (40 customers × ₹3,000)</td><td className="py-3 px-4 text-right font-medium text-green-700">₹1,20,000</td></tr>
                <tr><td className="py-3 px-4 text-gray-700">Groceries and ingredients (~40%)</td><td className="py-3 px-4 text-right text-red-600">– ₹48,000</td></tr>
                <tr><td className="py-3 px-4 text-gray-700">Gas, electricity</td><td className="py-3 px-4 text-right text-red-600">– ₹3,000</td></tr>
                <tr><td className="py-3 px-4 text-gray-700">Delivery person salary</td><td className="py-3 px-4 text-right text-red-600">– ₹10,000</td></tr>
                <tr><td className="py-3 px-4 text-gray-700">Packaging, misc</td><td className="py-3 px-4 text-right text-red-600">– ₹5,000</td></tr>
                <tr className="bg-green-50"><td className="py-3 px-4 font-bold text-gray-900">Net Profit</td><td className="py-3 px-4 text-right font-bold text-green-700">≈ ₹54,000</td></tr>
              </tbody>
            </table>
          </div>
        </div>

        <AdUnit />

        {/* Government schemes */}
        <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-6">
          <h2 className="text-xl font-bold text-gray-900 mb-4">Government Schemes You Can Use</h2>
          <div className="space-y-3">
            {[
              { title: "PM Mudra Yojana — Shishu Loan", href: "/schemes/mudra", desc: "Loan up to ₹50,000 without collateral for new micro enterprises. Ideal for buying equipment." },
              { title: "PM Vishwakarma Yojana", href: "/schemes/pm-vishwakarma", desc: "If you are a traditional food business owner, you may qualify for ₹1 lakh at 5% interest." },
              { title: "E-Shram Card", href: "/schemes/e-shram", desc: "Register as a self-employed worker for ₹2 lakh accident insurance and future scheme access." },
            ].map((s) => (
              <Link key={s.href} href={s.href} className="flex items-start gap-3 p-4 bg-blue-50 rounded-xl hover:bg-blue-100 transition-colors group">
                <div>
                  <p className="text-sm font-semibold text-blue-800 group-hover:underline">{s.title}</p>
                  <p className="text-xs text-blue-700 mt-0.5">{s.desc}</p>
                </div>
                <ExternalLink className="w-4 h-4 text-blue-500 flex-shrink-0 mt-0.5" />
              </Link>
            ))}
          </div>
        </div>

        {/* Pros & cons */}
        <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-6">
          <h2 className="text-xl font-bold text-gray-900 mb-4">Pros & Cons</h2>
          <div className="grid sm:grid-cols-2 gap-5">
            <div>
              <h3 className="text-sm font-semibold text-green-700 mb-2">Advantages</h3>
              <ul className="space-y-2">
                {["Low startup cost — most people already have a kitchen", "Subscription model gives predictable monthly income", "Advance payment from customers means zero cash-flow stress", "Very low competition in most residential areas", "Can scale gradually without large capital outlay"].map((p, i) => (
                  <li key={i} className="flex items-start gap-2 text-sm text-gray-700"><CheckCircle2 className="w-4 h-4 text-green-500 flex-shrink-0 mt-0.5" />{p}</li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="text-sm font-semibold text-red-600 mb-2">Challenges</h3>
              <ul className="space-y-2">
                {["Physically demanding — cooking twice a day, 6–7 days a week", "Customer retention is work — taste must be consistent", "Rising vegetable prices squeeze margins", "Delivery logistics get complex beyond 50 customers", "Food safety liability if someone falls ill"].map((c, i) => (
                  <li key={i} className="flex items-start gap-2 text-sm text-gray-700"><XCircle className="w-4 h-4 text-red-400 flex-shrink-0 mt-0.5" />{c}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Scam warning */}
        <div className="flex gap-3 rounded-xl border border-red-200 bg-red-50 p-4">
          <AlertTriangle className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
          <div>
            <p className="text-sm font-semibold text-red-800">Watch out for franchise scams</p>
            <p className="text-sm text-red-700 mt-0.5">Many fake "tiffin franchise" offers online promise guaranteed customers for a joining fee of ₹10,000–₹50,000. No legitimate tiffin franchise guarantees customers. Build your own customer base — it costs nothing and is more reliable.</p>
          </div>
        </div>

        {/* FAQs */}
        <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-6">
          <h2 className="text-xl font-bold text-gray-900 mb-4">Frequently Asked Questions</h2>
          <div className="space-y-4">
            {[
              { q: "Do I need a commercial kitchen to start?", a: "No. For a home-based tiffin service with turnover below ₹12 lakh/year, your residential kitchen is sufficient. You need FSSAI Basic Registration (₹100/year) and to maintain basic hygiene standards." },
              { q: "How do I find my first customers?", a: "Start with buildings near your home. Post in local WhatsApp groups and apartment society groups. Offer 2 free meals as a trial. Talk to PG owners and office admins — they can refer entire blocks of customers at once." },
              { q: "Should I charge weekly, monthly or per meal?", a: "Monthly subscription (collected in advance) is the best model. It guarantees income, helps you plan groceries, and creates commitment from customers. Offer a 10–15% discount for monthly prepayment versus per-meal pricing." },
              { q: "What FSSAI licence do I need?", a: "A Basic FSSAI Registration (₹100/year) is enough for home kitchens with annual turnover below ₹12 lakh. Register at foscos.fssai.gov.in. If you scale up and open a commercial kitchen, you will need a State Licence." },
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
          <Link href="/business-ideas/grocery-kirana-store" className="text-sm text-blue-700 hover:underline">Next: Kirana Store →</Link>
        </div>
      </div>
    </div>
  );
}
