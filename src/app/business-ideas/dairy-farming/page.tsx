import type { Metadata } from "next";
import Link from "next/link";
import { CheckCircle2, XCircle, AlertTriangle, ExternalLink } from "lucide-react";
import AdUnit from "@/components/AdUnit";

export const metadata: Metadata = {
  title: "Dairy Farming Business in India — Start, Investment, Subsidies 2025",
  description:
    "Start dairy farming in India with 2–10 cows. Investment ₹2–10 lakh, government subsidies from NABARD, AHIDF, and PM Mudra. Milk yield, income model, and step-by-step guide.",
  alternates: { canonical: "https://indiaassist.online/business-ideas/dairy-farming" },
};

export default function DairyFarmingPage() {
  return (
    <div className="bg-gray-50 min-h-screen">
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <nav className="text-sm text-gray-500 mb-3">
            <Link href="/" className="hover:text-blue-700">Home</Link>
            <span className="mx-2">/</span>
            <Link href="/business-ideas" className="hover:text-blue-700">Business Ideas</Link>
            <span className="mx-2">/</span>
            <span className="text-gray-900 font-medium">Dairy Farming</span>
          </nav>
          <div className="flex flex-wrap items-center gap-2 mb-3">
            <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-green-100 text-green-800">Agriculture</span>
            <span className="text-xs font-medium px-2 py-0.5 rounded-full bg-amber-100 text-amber-800">Medium</span>
            <span className="text-xs font-medium px-2 py-0.5 rounded-full bg-teal-100 text-teal-800">Rural</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-bold text-gray-900">Dairy Farming Business in India</h1>
          <p className="text-gray-600 mt-2">India is the world's largest milk producer. A well-managed small dairy farm with 5–10 cows generates stable income with strong government support.</p>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-7">

        <div className="grid grid-cols-3 gap-4">
          {[
            { label: "Startup Investment", value: "₹2 – ₹10 Lakh" },
            { label: "Monthly Income", value: "₹20,000 – ₹1.5 Lakh" },
            { label: "Subsidy Available", value: "Up to 33%" },
          ].map((s) => (
            <div key={s.label} className="bg-white rounded-xl border border-gray-200 p-4 text-center shadow-sm">
              <p className="text-xs text-gray-500">{s.label}</p>
              <p className="text-base font-bold text-gray-900 mt-1">{s.value}</p>
            </div>
          ))}
        </div>

        <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-6">
          <h2 className="text-xl font-bold text-gray-900 mb-3">Why Dairy Farming is a Strong Business in India</h2>
          <p className="text-gray-700 leading-relaxed mb-3">India produces over 230 million tonnes of milk per year — more than any other country — and demand continues to grow as incomes rise. Milk, ghee, paneer, and curd are daily essentials for 1.4 billion people. This is a business with guaranteed demand and no seasonal risk.</p>
          <p className="text-gray-700 leading-relaxed mb-3">The government actively subsidises dairy farming through NABARD, state milk cooperatives (Amul, Mother Dairy, KMF, Milma), and PM Kisan schemes. Cooperative membership means you have a guaranteed buyer for every litre of milk you produce at a fair price — no need to find customers yourself.</p>
          <p className="text-gray-700 leading-relaxed">A small farm with 5 high-yield cows (HF or cross-bred) producing 15–20 litres per cow per day generates ₹35,000–₹50,000/month in milk revenue alone — before value-added products like ghee or paneer are considered.</p>
        </div>

        <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-6">
          <h2 className="text-xl font-bold text-gray-900 mb-4">Investment Breakdown (5-Cow Unit)</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead><tr className="bg-gray-50 border-b border-gray-200"><th className="text-left py-3 px-4 font-semibold text-gray-900">Item</th><th className="text-left py-3 px-4 font-semibold text-gray-900">Cost</th></tr></thead>
              <tbody className="divide-y divide-gray-100">
                <tr><td className="py-3 px-4 text-gray-700">5 Cross-bred / HF cows</td><td className="py-3 px-4">₹1,20,000 – ₹2,50,000</td></tr>
                <tr><td className="py-3 px-4 text-gray-700">Shed construction / renovation</td><td className="py-3 px-4">₹50,000 – ₹1,50,000</td></tr>
                <tr><td className="py-3 px-4 text-gray-700">Milking equipment, storage cans</td><td className="py-3 px-4">₹10,000 – ₹30,000</td></tr>
                <tr><td className="py-3 px-4 text-gray-700">Water trough, feed storage</td><td className="py-3 px-4">₹10,000 – ₹20,000</td></tr>
                <tr><td className="py-3 px-4 text-gray-700">3 months working capital (feed, vet)</td><td className="py-3 px-4">₹30,000 – ₹60,000</td></tr>
                <tr className="bg-blue-50"><td className="py-3 px-4 font-bold text-gray-900">Total (before subsidy)</td><td className="py-3 px-4 font-bold text-blue-700">₹2,20,000 – ₹5,10,000</td></tr>
                <tr className="bg-green-50"><td className="py-3 px-4 font-semibold text-green-800">After NABARD subsidy (25–33%)</td><td className="py-3 px-4 font-bold text-green-700">₹1,47,000 – ₹3,42,000</td></tr>
              </tbody>
            </table>
          </div>
        </div>

        <AdUnit />

        <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-6">
          <h2 className="text-xl font-bold text-gray-900 mb-5">How to Start Dairy Farming</h2>
          <div className="space-y-5">
            {[
              { n: 1, title: "Choose the right breed", body: "For maximum milk production, choose cross-bred cows (HF × Sahiwal or Jersey × local breed). Pure HF cows give more milk but need more care. Local breeds like Gir and Sahiwal give less milk but are more heat-resistant and disease-tolerant — a better choice for first-time farmers in hot climates." },
              { n: 2, title: "Join your local milk cooperative", body: "Register with your district milk cooperative (Amul in Gujarat, KMF in Karnataka, Mother Dairy in Delhi-NCR, etc.). This guarantees a buyer for all your milk at a fair rate. The cooperative often provides veterinary support, animal insurance, and feed at subsidised rates to members." },
              { n: 3, title: "Apply for NABARD subsidy", body: "NABARD's Dairy Entrepreneurship Development Scheme (DEDS) provides 25% capital subsidy for general category and 33.33% for SC/ST farmers on dairy projects up to ₹13.86 lakh. Apply through your bank (nationalised bank or cooperative bank) which forwards the application to NABARD." },
              { n: 4, title: "Build a proper shed", body: "A well-designed shed protects milk quality and animal health. The shed should be on elevated ground with good drainage, ventilation, and shade. Allow 40–50 square feet per cow. Concrete flooring is preferable. Drainage channels prevent waterlogging which causes hoof disease." },
              { n: 5, title: "Feed management", body: "Feeding is 60–70% of your running cost. Use a balanced combination of green fodder (maize, bajra, napier grass — grow on your own land if possible), dry fodder (bhusa), and concentrate feed. Good feeding directly determines milk yield — do not cut corners here." },
              { n: 6, title: "Animal health and insurance", body: "Vaccinate against FMD, Brucellosis, and HS annually. Take Pradhan Mantri Fasal Bima-equivalent animal insurance under the Restructured Weather Based Crop Insurance Scheme or state-level livestock insurance schemes. Loss of a cow without insurance can wipe out months of profit." },
              { n: 7, title: "Value addition (phase 2)", body: "Once stable at 5+ cows, consider selling ghee, paneer, and curd directly to local households, restaurants, and sweet shops. This doubles the value you get per litre of milk — ₹30/litre as raw milk versus ₹60–₹80/litre equivalent when sold as ghee or paneer." },
            ].map((s) => (
              <div key={s.n} className="flex gap-4">
                <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0 text-sm font-bold text-green-700">{s.n}</div>
                <div>
                  <p className="font-semibold text-gray-900">{s.title}</p>
                  <p className="text-sm text-gray-600 mt-0.5 leading-relaxed">{s.body}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-6">
          <h2 className="text-xl font-bold text-gray-900 mb-4">Income Model (5 Cows)</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead><tr className="bg-gray-50 border-b border-gray-200"><th className="text-left py-3 px-4 font-semibold text-gray-900">Item</th><th className="text-right py-3 px-4 font-semibold text-gray-900">Monthly Amount</th></tr></thead>
              <tbody className="divide-y divide-gray-100">
                <tr><td className="py-3 px-4 text-gray-700">Milk revenue (5 cows × 15L/day × 30 × ₹35)</td><td className="py-3 px-4 text-right font-medium text-green-700">₹78,750</td></tr>
                <tr><td className="py-3 px-4 text-gray-700">Feed cost (concentrate + fodder)</td><td className="py-3 px-4 text-right text-red-600">– ₹30,000</td></tr>
                <tr><td className="py-3 px-4 text-gray-700">Labour (if hired)</td><td className="py-3 px-4 text-right text-red-600">– ₹8,000</td></tr>
                <tr><td className="py-3 px-4 text-gray-700">Vet, medicine, misc</td><td className="py-3 px-4 text-right text-red-600">– ₹5,000</td></tr>
                <tr className="bg-green-50"><td className="py-3 px-4 font-bold text-gray-900">Net Profit</td><td className="py-3 px-4 text-right font-bold text-green-700">≈ ₹35,750</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-sm text-gray-500 mt-2">With 10 cows: net profit ≈ ₹70,000–₹90,000/month. With value-added products: 30–50% higher.</p>
        </div>

        <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-6">
          <h2 className="text-xl font-bold text-gray-900 mb-4">Government Schemes & Subsidies</h2>
          <div className="space-y-3">
            {[
              { title: "NABARD Dairy Entrepreneurship Development Scheme", href: "/schemes/mudra", desc: "25–33% capital subsidy for dairy projects via nationalised banks. Apply through your bank branch." },
              { title: "PM Kisan Samman Nidhi", href: "/schemes/pm-kisan", desc: "If you are a farmer family, claim ₹6,000/year income support." },
              { title: "PM Fasal Bima Yojana (Livestock Insurance)", href: "/schemes/fasal-bima", desc: "Animal insurance to protect against loss of livestock." },
            ].map((s) => (
              <Link key={s.href} href={s.href} className="flex items-start gap-3 p-4 bg-green-50 rounded-xl hover:bg-green-100 transition-colors group">
                <div className="flex-1">
                  <p className="text-sm font-semibold text-green-800 group-hover:underline">{s.title}</p>
                  <p className="text-xs text-green-700 mt-0.5">{s.desc}</p>
                </div>
                <ExternalLink className="w-4 h-4 text-green-500 flex-shrink-0 mt-0.5" />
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
                {["Daily income — milk is sold or collected every day", "Strong government subsidies reduce initial investment", "Guaranteed buyer through cooperatives", "Can use existing farm land and family labour", "Multiple income streams: milk, ghee, calves, dung"].map((p, i) => (
                  <li key={i} className="flex items-start gap-2 text-sm text-gray-700"><CheckCircle2 className="w-4 h-4 text-green-500 flex-shrink-0 mt-0.5" />{p}</li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="text-sm font-semibold text-red-600 mb-2">Challenges</h3>
              <ul className="space-y-2">
                {["Animals need care 365 days a year — no holidays", "Disease outbreaks (FMD, Lumpy skin) can be devastating", "Feed prices fluctuate with seasons", "Milk rate varies — cooperative prices not always ideal", "High initial capital for quality animals"].map((c, i) => (
                  <li key={i} className="flex items-start gap-2 text-sm text-gray-700"><XCircle className="w-4 h-4 text-red-400 flex-shrink-0 mt-0.5" />{c}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div className="flex gap-3 rounded-xl border border-red-200 bg-red-50 p-4">
          <AlertTriangle className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
          <div>
            <p className="text-sm font-semibold text-red-800">Avoid overpriced exotic breeds</p>
            <p className="text-sm text-red-700 mt-0.5">Sellers of pure exotic breeds (HF, Jersey) sometimes charge ₹60,000–₹1,00,000 per animal promising very high yields. Pure exotic breeds have high mortality in Indian heat and require expensive feed. Cross-bred animals at ₹30,000–₹50,000 are more practical for most farmers.</p>
          </div>
        </div>

        <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-6">
          <h2 className="text-xl font-bold text-gray-900 mb-4">Frequently Asked Questions</h2>
          <div className="space-y-4">
            {[
              { q: "How much land do I need for dairy farming?", a: "For 5 cows you need a 2,000–2,500 sq ft shed. If you want to grow your own fodder (which dramatically reduces feed costs), 1–2 acres of land allows you to grow maize or napier grass. If you don't have land, you can still do dairy farming by buying fodder from the market." },
              { q: "What is the NABARD subsidy process?", a: "Prepare a Detailed Project Report (DPR) for your dairy unit. Submit it to a nationalised bank (SBI, PNB, Bank of Baroda, etc.) along with your NABARD loan application. The bank sends it to NABARD for subsidy approval. The subsidy (25–33% of project cost) is deposited in your loan account, reducing the amount you need to repay." },
              { q: "Which cow breed is best for India?", a: "For most of India: Cross-bred HF × Sahiwal or Jersey × local cows. They produce 12–20 litres per day, tolerate Indian heat better than pure HF, and are significantly cheaper. For cooler climates (Punjab, Haryana, Himachal Pradesh) pure HF cows work well. For tropical southern India, consider Gir or Sahiwal with cross-breeding." },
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
          <Link href="/business-ideas/mobile-phone-repair-shop" className="text-sm text-blue-700 hover:underline">Next: Mobile Repair Shop →</Link>
        </div>
      </div>
    </div>
  );
}
