import type { Metadata } from "next";
import Link from "next/link";
import { CheckCircle2, XCircle, AlertTriangle, ExternalLink } from "lucide-react";
import AdUnit from "@/components/AdUnit";

export const metadata: Metadata = {
  title: "Tailoring & Boutique Business in India — Start from Home 2025",
  description:
    "Start a tailoring or boutique business from home with ₹15,000–₹50,000. How to get customers, pricing, PM Vishwakarma scheme, skill training, and income potential.",
  alternates: { canonical: "https://indiaassist.online/business-ideas/tailoring-boutique" },
};

export default function TailoringPage() {
  return (
    <div className="bg-gray-50 min-h-screen">
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <nav className="text-sm text-gray-500 mb-3">
            <Link href="/" className="hover:text-blue-700">Home</Link><span className="mx-2">/</span>
            <Link href="/business-ideas" className="hover:text-blue-700">Business Ideas</Link><span className="mx-2">/</span>
            <span className="text-gray-900 font-medium">Tailoring & Boutique</span>
          </nav>
          <div className="flex flex-wrap items-center gap-2 mb-3">
            <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-purple-100 text-purple-800">Home-Based</span>
            <span className="text-xs font-medium px-2 py-0.5 rounded-full bg-green-100 text-green-800">Easy</span>
            <span className="text-xs font-medium px-2 py-0.5 rounded-full bg-pink-100 text-pink-800">Women-Friendly</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-bold text-gray-900">Tailoring & Boutique Business from Home</h1>
          <p className="text-gray-600 mt-2">Custom stitching is a ₹25,000 crore industry in India. A skilled tailor working from home can earn ₹25,000–₹50,000/month with minimal investment.</p>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-7">

        <div className="grid grid-cols-3 gap-4">
          {[{ label: "Startup Cost", value: "₹15,000 – ₹50,000" }, { label: "Monthly Income", value: "₹15,000 – ₹50,000" }, { label: "Break-even", value: "1 – 2 months" }].map((s) => (
            <div key={s.label} className="bg-white rounded-xl border border-gray-200 p-4 text-center shadow-sm">
              <p className="text-xs text-gray-500">{s.label}</p>
              <p className="text-base font-bold text-gray-900 mt-1">{s.value}</p>
            </div>
          ))}
        </div>

        <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-6">
          <h2 className="text-xl font-bold text-gray-900 mb-3">Why Tailoring Works in India</h2>
          <p className="text-gray-700 leading-relaxed mb-3">India's clothing culture makes tailoring perpetually relevant. Saree blouses, salwar kameez, school uniforms, wedding outfits, and office formals all require stitching — often custom, not ready-made. Despite the growth of readymade garments, custom tailoring continues to thrive because a large share of Indian clothing is bought as fabric and stitched locally.</p>
          <p className="text-gray-700 leading-relaxed">A tailor who also designs — selling fabric alongside stitching as a small boutique — earns 2–3× more than a plain stitching shop. The transition from "tailor" to "boutique owner" is simply a matter of stocking a small selection of fabrics and accessory items alongside your machine.</p>
        </div>

        <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-6">
          <h2 className="text-xl font-bold text-gray-900 mb-4">Investment Required</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead><tr className="bg-gray-50 border-b border-gray-200"><th className="text-left py-3 px-4 font-semibold text-gray-900">Item</th><th className="text-left py-3 px-4 font-semibold text-gray-900">Cost</th></tr></thead>
              <tbody className="divide-y divide-gray-100">
                <tr><td className="py-3 px-4 text-gray-700">Sewing machine (good quality: Usha, Singer, Jack)</td><td className="py-3 px-4">₹8,000 – ₹20,000</td></tr>
                <tr><td className="py-3 px-4 text-gray-700">Overlock machine (optional, for professional finish)</td><td className="py-3 px-4">₹8,000 – ₹15,000</td></tr>
                <tr><td className="py-3 px-4 text-gray-700">Cutting table, iron, pressing cloth</td><td className="py-3 px-4">₹3,000 – ₹8,000</td></tr>
                <tr><td className="py-3 px-4 text-gray-700">Tailor's tools (measuring tape, scissors, chalk, etc.)</td><td className="py-3 px-4">₹1,000 – ₹3,000</td></tr>
                <tr><td className="py-3 px-4 text-gray-700">Initial fabric stock (for boutique display)</td><td className="py-3 px-4">₹5,000 – ₹20,000</td></tr>
                <tr className="bg-blue-50"><td className="py-3 px-4 font-bold text-gray-900">Total</td><td className="py-3 px-4 font-bold text-blue-700">₹25,000 – ₹66,000</td></tr>
              </tbody>
            </table>
          </div>
        </div>

        <AdUnit />

        <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-6">
          <h2 className="text-xl font-bold text-gray-900 mb-5">How to Start</h2>
          <div className="space-y-4">
            {[
              { n: 1, title: "Learn or upgrade your skills", body: "If you already know basic stitching, take a 1–3 month boutique design course to add value. NIFT, local polytechnics, and private tailoring institutes offer short courses for ₹3,000–₹10,000. The government's PM Vishwakarma scheme (for darzi/tailor trade) provides free skill training with a stipend of ₹500/day." },
              { n: 2, title: "Start with alterations and simple stitching", body: "Before you take complex wedding orders, build speed and reputation on alterations (hem, waist adjustment) and school uniforms. These are quick jobs with fast payment and generate word-of-mouth referrals organically." },
              { n: 3, title: "Build your sample portfolio", body: "Stitch 5–8 high-quality sample pieces in different styles — salwar sets, blouses, kurtis. Take professional photos in good light. Display these on WhatsApp status, in a local Facebook group, and physically in your workspace. Samples are your best marketing." },
              { n: 4, title: "Set clear pricing upfront", body: "Blouse stitching: ₹200–₹600. Salwar kameez set: ₹400–₹800. Lehenga: ₹800–₹2,000. School uniform: ₹150–₹300. Charge more for embroidery, fancy work, or rushed orders. Many tailors undercharge — price your skill fairly from the start." },
              { n: 5, title: "Register under PM Vishwakarma", body: "The PM Vishwakarma scheme lists 'Darzi (Tailor)' as an eligible trade. Benefits include free skill certification, ₹15,000 toolkit grant (for buying a good sewing machine), and a ₹1 lakh loan at 5% interest. Register at pmvishwakarma.gov.in through a CSC." },
            ].map((s) => (
              <div key={s.n} className="flex gap-4">
                <div className="w-8 h-8 bg-purple-100 rounded-full flex items-center justify-center flex-shrink-0 text-sm font-bold text-purple-700">{s.n}</div>
                <div><p className="font-semibold text-gray-900">{s.title}</p><p className="text-sm text-gray-600 mt-0.5 leading-relaxed">{s.body}</p></div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-6">
          <h2 className="text-xl font-bold text-gray-900 mb-4">Government Schemes</h2>
          <div className="space-y-3">
            <Link href="/schemes/pm-vishwakarma" className="flex items-start gap-3 p-4 bg-purple-50 rounded-xl hover:bg-purple-100 transition-colors group">
              <div className="flex-1">
                <p className="text-sm font-semibold text-purple-800 group-hover:underline">PM Vishwakarma — Darzi (Tailor) Trade</p>
                <p className="text-xs text-purple-700 mt-0.5">Free skill training + ₹15,000 toolkit grant + ₹1 lakh loan at 5% for tailors</p>
              </div>
              <ExternalLink className="w-4 h-4 text-purple-500 flex-shrink-0 mt-0.5" />
            </Link>
            <Link href="/schemes/mudra" className="flex items-start gap-3 p-4 bg-blue-50 rounded-xl hover:bg-blue-100 transition-colors group">
              <div className="flex-1">
                <p className="text-sm font-semibold text-blue-800 group-hover:underline">PM Mudra Yojana</p>
                <p className="text-xs text-blue-700 mt-0.5">Collateral-free loan up to ₹10 lakh for buying better machines or expanding</p>
              </div>
              <ExternalLink className="w-4 h-4 text-blue-500 flex-shrink-0 mt-0.5" />
            </Link>
          </div>
        </div>

        <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-6">
          <h2 className="text-xl font-bold text-gray-900 mb-4">Pros & Cons</h2>
          <div className="grid sm:grid-cols-2 gap-5">
            <div>
              <h3 className="text-sm font-semibold text-green-700 mb-2">Advantages</h3>
              <ul className="space-y-2">
                {["Run from home — no rent", "Flexible hours, especially good for women", "Wedding season and festival seasons spike income", "Payment on delivery — no credit risk", "PM Vishwakarma gives free machine funding"].map((p, i) => (
                  <li key={i} className="flex items-start gap-2 text-sm text-gray-700"><CheckCircle2 className="w-4 h-4 text-green-500 flex-shrink-0 mt-0.5" />{p}</li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="text-sm font-semibold text-red-600 mb-2">Challenges</h3>
              <ul className="space-y-2">
                {["Seasonal peaks — slow in off-season", "Requires skill and practice before full income", "Customer expectations can be very specific", "Difficult to scale without hiring trained helpers", "Competition from low-cost ready-made garments"].map((c, i) => (
                  <li key={i} className="flex items-start gap-2 text-sm text-gray-700"><XCircle className="w-4 h-4 text-red-400 flex-shrink-0 mt-0.5" />{c}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div className="flex gap-3 rounded-xl border border-amber-200 bg-amber-50 p-4">
          <AlertTriangle className="w-5 h-5 text-amber-600 flex-shrink-0 mt-0.5" />
          <p className="text-sm text-amber-800"><span className="font-semibold">Tip: </span>Specialise in one niche — bridal lehengas, school uniforms, or corporate formals — rather than doing everything. Specialists earn 30–50% more and get referrals much faster than generalist tailors.</p>
        </div>

        <div className="flex items-center justify-between pt-2">
          <Link href="/business-ideas" className="text-sm text-blue-700 hover:underline">← All Business Ideas</Link>
          <Link href="/business-ideas/beauty-parlour-salon" className="text-sm text-blue-700 hover:underline">Next: Beauty Parlour →</Link>
        </div>
      </div>
    </div>
  );
}
