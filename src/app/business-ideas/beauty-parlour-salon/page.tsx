import type { Metadata } from "next";
import Link from "next/link";
import { CheckCircle2, XCircle, ExternalLink } from "lucide-react";
import AdUnit from "@/components/AdUnit";

export const metadata: Metadata = {
  title: "Beauty Parlour / Salon Business in India — Start, Investment & Income",
  description:
    "Start a beauty parlour or salon in India from home or rented space. ₹50,000–₹2 lakh investment, government skill training, PM Mudra loan, and ₹30,000–₹1.5 lakh monthly income.",
  alternates: { canonical: "https://indiaassist.online/business-ideas/beauty-parlour-salon" },
};

export default function BeautyParlourPage() {
  return (
    <div className="bg-gray-50 min-h-screen">
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <nav className="text-sm text-gray-500 mb-3">
            <Link href="/" className="hover:text-blue-700">Home</Link><span className="mx-2">/</span>
            <Link href="/business-ideas" className="hover:text-blue-700">Business Ideas</Link><span className="mx-2">/</span>
            <span className="text-gray-900 font-medium">Beauty Parlour / Salon</span>
          </nav>
          <div className="flex flex-wrap items-center gap-2 mb-3">
            <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-blue-100 text-blue-800">Services</span>
            <span className="text-xs font-medium px-2 py-0.5 rounded-full bg-amber-100 text-amber-800">Medium</span>
            <span className="text-xs font-medium px-2 py-0.5 rounded-full bg-pink-100 text-pink-800">Women-Friendly</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-bold text-gray-900">Beauty Parlour / Salon Business in India</h1>
          <p className="text-gray-600 mt-2">India's beauty and personal care industry crosses ₹1 lakh crore. A well-located parlour with good service builds a loyal clientele that returns every 3–4 weeks.</p>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-7">

        <div className="grid grid-cols-3 gap-4">
          {[{ label: "Startup Cost", value: "₹50,000 – ₹2 Lakh" }, { label: "Monthly Income", value: "₹30,000 – ₹1.5 Lakh" }, { label: "Break-even", value: "3 – 6 months" }].map((s) => (
            <div key={s.label} className="bg-white rounded-xl border border-gray-200 p-4 text-center shadow-sm">
              <p className="text-xs text-gray-500">{s.label}</p>
              <p className="text-base font-bold text-gray-900 mt-1">{s.value}</p>
            </div>
          ))}
        </div>

        <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-6">
          <h2 className="text-xl font-bold text-gray-900 mb-3">Why This Business Thrives</h2>
          <p className="text-gray-700 leading-relaxed mb-3">Unlike many businesses that fluctuate with the economy, personal grooming is a consistent, repeat-purchase service. A woman visiting a parlour for a haircut returns every 6–8 weeks. For facials, threading, and waxing — every 3–4 weeks. A parlour with 150 regular customers averages 25–30 appointments per day at ₹200–₹1,500 each.</p>
          <p className="text-gray-700 leading-relaxed">The wedding market supercharges this industry. Bridal packages of ₹10,000–₹50,000 from even a few bookings per month can double or triple a parlour's income during wedding seasons (October–February).</p>
        </div>

        <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-6">
          <h2 className="text-xl font-bold text-gray-900 mb-4">Investment Breakdown</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead><tr className="bg-gray-50 border-b border-gray-200"><th className="text-left py-3 px-4 font-semibold text-gray-900">Item</th><th className="text-left py-3 px-4 font-semibold text-gray-900">Cost</th></tr></thead>
              <tbody className="divide-y divide-gray-100">
                <tr><td className="py-3 px-4 text-gray-700">Salon chair, wash basin unit, dressing mirror</td><td className="py-3 px-4">₹20,000 – ₹60,000</td></tr>
                <tr><td className="py-3 px-4 text-gray-700">Hair dryer, straightener, curler, tools</td><td className="py-3 px-4">₹10,000 – ₹25,000</td></tr>
                <tr><td className="py-3 px-4 text-gray-700">Facial steamer, waxing equipment</td><td className="py-3 px-4">₹5,000 – ₹15,000</td></tr>
                <tr><td className="py-3 px-4 text-gray-700">Initial cosmetics, skin care, hair colour stock</td><td className="py-3 px-4">₹10,000 – ₹30,000</td></tr>
                <tr><td className="py-3 px-4 text-gray-700">Interior — curtains, lighting, reception area</td><td className="py-3 px-4">₹10,000 – ₹30,000</td></tr>
                <tr><td className="py-3 px-4 text-gray-700">Signboard, branding</td><td className="py-3 px-4">₹3,000 – ₹10,000</td></tr>
                <tr className="bg-blue-50"><td className="py-3 px-4 font-bold text-gray-900">Total (excluding shop rent)</td><td className="py-3 px-4 font-bold text-blue-700">₹58,000 – ₹1,70,000</td></tr>
              </tbody>
            </table>
          </div>
        </div>

        <AdUnit />

        <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-6">
          <h2 className="text-xl font-bold text-gray-900 mb-5">How to Start</h2>
          <div className="space-y-4">
            {[
              { n: 1, title: "Get certified", body: "Take a 3–6 month beauty and hair course from a recognised institute (Lakme Academy, Shahnaz Husain, Jawed Habib, VLCC, or government ITI). Certification builds customer confidence and ensures you learn proper chemical handling for hair coloring, perming, and skin treatments." },
              { n: 2, title: "Start from home, then move to a shop", body: "Home-based parlours are very common and profitable. Convert one room, set up basic equipment, and build a clientele first. Once you have 50+ regular customers, the case for a proper shop makes financial sense. This avoids paying high rent before you have revenue." },
              { n: 3, title: "Focus on a specific clientele", body: "Decide who you're serving — women in a residential colony, college students, or working professionals. Each has different price sensitivity and service preferences. A colony parlour in a tier-2 city at ₹200–₹400 per service is different from an upscale parlour in a metro at ₹600–₹2,000." },
              { n: 4, title: "Services that maximise revenue", body: "Highest-margin services: hair coloring (product cost low, charge high), bridal makeup, keratin / smoothening treatment (₹2,000–₹8,000 each). Most frequent services that build loyal base: threading (₹20–₹50), waxing (₹100–₹300), facial (₹300–₹800)." },
              { n: 5, title: "Build your digital presence", body: "Create a free Google Business profile so customers find you on Maps. Post before-and-after photos on Instagram with your city and service as hashtags. Even a basic WhatsApp group for your regulars for appointment booking and offers is enough to retain 90% of customers." },
            ].map((s) => (
              <div key={s.n} className="flex gap-4">
                <div className="w-8 h-8 bg-pink-100 rounded-full flex items-center justify-center flex-shrink-0 text-sm font-bold text-pink-700">{s.n}</div>
                <div><p className="font-semibold text-gray-900">{s.title}</p><p className="text-sm text-gray-600 mt-0.5 leading-relaxed">{s.body}</p></div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-6">
          <h2 className="text-xl font-bold text-gray-900 mb-4">Government Support</h2>
          <div className="space-y-3">
            {[
              { title: "PM Mudra Yojana", href: "/schemes/mudra", desc: "Loan up to ₹10 lakh without collateral for equipment, shop fit-out, or working capital." },
              { title: "PMKVY (Skill India) Courses", href: "/schemes/jan-dhan", desc: "Beauty & Wellness sector courses under NSDC are available free or subsidised at training centres across India." },
            ].map((s) => (
              <Link key={s.href} href={s.href} className="flex items-start gap-3 p-4 bg-pink-50 rounded-xl hover:bg-pink-100 transition-colors group">
                <div className="flex-1"><p className="text-sm font-semibold text-pink-800 group-hover:underline">{s.title}</p><p className="text-xs text-pink-700 mt-0.5">{s.desc}</p></div>
                <ExternalLink className="w-4 h-4 text-pink-500 flex-shrink-0 mt-0.5" />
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
                {["High repeat business — customers return every few weeks", "Cash payment on the spot, no credit risk", "Wedding season creates exceptional income spikes", "Home-based start-up eliminates rent", "Strong community word-of-mouth referrals"].map((p, i) => (
                  <li key={i} className="flex items-start gap-2 text-sm text-gray-700"><CheckCircle2 className="w-4 h-4 text-green-500 flex-shrink-0 mt-0.5" />{p}</li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="text-sm font-semibold text-red-600 mb-2">Challenges</h3>
              <ul className="space-y-2">
                {["Physically demanding — standing 8–10 hours a day", "Chemical products require proper handling and storage", "Competitive in urban areas", "Staff retention is difficult in this industry", "Requires continuous skill upgradation as trends change"].map((c, i) => (
                  <li key={i} className="flex items-start gap-2 text-sm text-gray-700"><XCircle className="w-4 h-4 text-red-400 flex-shrink-0 mt-0.5" />{c}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div className="flex items-center justify-between pt-2">
          <Link href="/business-ideas" className="text-sm text-blue-700 hover:underline">← All Business Ideas</Link>
          <Link href="/business-ideas/transport-taxi-auto" className="text-sm text-blue-700 hover:underline">Next: Transport / Taxi →</Link>
        </div>
      </div>
    </div>
  );
}
