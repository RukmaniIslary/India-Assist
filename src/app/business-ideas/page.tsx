import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, TrendingUp, IndianRupee, Lightbulb, AlertTriangle } from "lucide-react";

export const metadata: Metadata = {
  title: "Best Business Ideas in India 2025 — Low Investment, High Returns",
  description:
    "Explore 12 proven business ideas for India — tiffin service, dairy farming, digital marketing, kirana store and more. Investment required, income potential, steps to start, and government schemes.",
  alternates: { canonical: "https://indiaassist.online/business-ideas" },
  openGraph: {
    title: "Best Business Ideas in India 2025 — Low Investment, High Returns",
    description:
      "12 practical business ideas for India with real investment figures, income ranges, government schemes, and step-by-step guides.",
    url: "https://indiaassist.online/business-ideas",
    type: "website",
  },
};

const ideas = [
  {
    slug: "tiffin-service",
    title: "Tiffin Service",
    tagline: "Home-cooked meals delivered to offices and students",
    investment: "₹10,000 – ₹30,000",
    income: "₹20,000 – ₹60,000/month",
    difficulty: "Easy",
    difficultyColor: "bg-green-100 text-green-800",
    category: "Food",
    categoryColor: "bg-orange-100 text-orange-800",
    tags: ["food", "home-based", "low-investment"],
  },
  {
    slug: "tailoring-boutique",
    title: "Tailoring & Boutique",
    tagline: "Custom stitching and alteration services from home",
    investment: "₹15,000 – ₹50,000",
    income: "₹15,000 – ₹50,000/month",
    difficulty: "Easy",
    difficultyColor: "bg-green-100 text-green-800",
    category: "Home-Based",
    categoryColor: "bg-purple-100 text-purple-800",
    tags: ["home-based", "low-investment", "women"],
  },
  {
    slug: "tuition-coaching-centre",
    title: "Tuition & Coaching Centre",
    tagline: "Academic coaching for school students — home or rented space",
    investment: "₹5,000 – ₹20,000",
    income: "₹20,000 – ₹80,000/month",
    difficulty: "Easy",
    difficultyColor: "bg-green-100 text-green-800",
    category: "Services",
    categoryColor: "bg-blue-100 text-blue-800",
    tags: ["services", "low-investment", "home-based"],
  },
  {
    slug: "grocery-kirana-store",
    title: "Grocery / Kirana Store",
    tagline: "Essential retail — the most resilient business in India",
    investment: "₹1 – ₹5 Lakh",
    income: "₹25,000 – ₹1 Lakh/month",
    difficulty: "Medium",
    difficultyColor: "bg-amber-100 text-amber-800",
    category: "Retail",
    categoryColor: "bg-yellow-100 text-yellow-800",
    tags: ["retail", "low-investment"],
  },
  {
    slug: "dairy-farming",
    title: "Dairy Farming",
    tagline: "Milk production — steady government-backed income for rural India",
    investment: "₹2 – ₹10 Lakh",
    income: "₹20,000 – ₹1.5 Lakh/month",
    difficulty: "Medium",
    difficultyColor: "bg-amber-100 text-amber-800",
    category: "Agriculture",
    categoryColor: "bg-green-100 text-green-800",
    tags: ["rural", "agriculture", "medium-investment"],
  },
  {
    slug: "youtube-content-creation",
    title: "YouTube Content Creation",
    tagline: "Build an audience in your language — zero to monetisation",
    investment: "₹0 – ₹20,000",
    income: "₹10,000 – ₹5 Lakh+/month",
    difficulty: "Medium",
    difficultyColor: "bg-amber-100 text-amber-800",
    category: "Digital",
    categoryColor: "bg-indigo-100 text-indigo-800",
    tags: ["tech", "zero-investment", "digital"],
  },
  {
    slug: "mobile-phone-repair-shop",
    title: "Mobile Phone Repair Shop",
    tagline: "High demand, quick turnaround — every street needs one",
    investment: "₹30,000 – ₹1 Lakh",
    income: "₹25,000 – ₹80,000/month",
    difficulty: "Medium",
    difficultyColor: "bg-amber-100 text-amber-800",
    category: "Services",
    categoryColor: "bg-blue-100 text-blue-800",
    tags: ["services", "low-investment", "tech"],
  },
  {
    slug: "beauty-parlour-salon",
    title: "Beauty Parlour / Salon",
    tagline: "Booming personal care market — home or shop-based",
    investment: "₹50,000 – ₹2 Lakh",
    income: "₹30,000 – ₹1.5 Lakh/month",
    difficulty: "Medium",
    difficultyColor: "bg-amber-100 text-amber-800",
    category: "Services",
    categoryColor: "bg-blue-100 text-blue-800",
    tags: ["services", "women", "low-investment"],
  },
  {
    slug: "transport-taxi-auto",
    title: "Transport / Taxi / Auto",
    tagline: "Own your vehicle, be your own boss — Ola, Uber or independent",
    investment: "₹2 – ₹15 Lakh",
    income: "₹25,000 – ₹80,000/month",
    difficulty: "Easy",
    difficultyColor: "bg-green-100 text-green-800",
    category: "Services",
    categoryColor: "bg-blue-100 text-blue-800",
    tags: ["services", "medium-investment"],
  },
  {
    slug: "digital-marketing-freelance",
    title: "Digital Marketing & Freelancing",
    tagline: "Sell skills online — social media, SEO, content, ads",
    investment: "₹0 – ₹10,000",
    income: "₹20,000 – ₹2 Lakh+/month",
    difficulty: "Medium",
    difficultyColor: "bg-amber-100 text-amber-800",
    category: "Digital",
    categoryColor: "bg-indigo-100 text-indigo-800",
    tags: ["tech", "zero-investment", "digital"],
  },
  {
    slug: "agarbatti-papad-making",
    title: "Agarbatti / Papad Making",
    tagline: "MSME cottage industry with government subsidies and steady demand",
    investment: "₹10,000 – ₹1 Lakh",
    income: "₹15,000 – ₹60,000/month",
    difficulty: "Easy",
    difficultyColor: "bg-green-100 text-green-800",
    category: "Manufacturing",
    categoryColor: "bg-rose-100 text-rose-800",
    tags: ["rural", "low-investment", "women", "manufacturing"],
  },
  {
    slug: "amazon-flipkart-reselling",
    title: "Amazon / Flipkart Reselling",
    tagline: "Sell products online without building a website",
    investment: "₹10,000 – ₹50,000",
    income: "₹15,000 – ₹1 Lakh+/month",
    difficulty: "Easy",
    difficultyColor: "bg-green-100 text-green-800",
    category: "E-commerce",
    categoryColor: "bg-cyan-100 text-cyan-800",
    tags: ["digital", "low-investment", "e-commerce"],
  },
];

const filters = [
  { label: "All", value: "all" },
  { label: "Low Investment", value: "low-investment" },
  { label: "Zero Investment", value: "zero-investment" },
  { label: "Home-Based", value: "home-based" },
  { label: "Rural", value: "rural" },
  { label: "Digital", value: "digital" },
  { label: "Women", value: "women" },
];

export default function BusinessIdeasPage() {
  return (
    <div className="bg-white min-h-screen">
      {/* Hero */}
      <div className="bg-gradient-to-b from-blue-50 to-white border-b border-gray-200">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
          <nav className="text-sm text-gray-500 mb-5">
            <Link href="/" className="hover:text-blue-700">Home</Link>
            <span className="mx-2">/</span>
            <span className="text-gray-900 font-medium">Business Ideas</span>
          </nav>

          <div className="flex items-start gap-4 mb-5">
            <div className="w-12 h-12 bg-gradient-to-br from-blue-600 to-indigo-700 rounded-2xl flex items-center justify-center flex-shrink-0">
              <Lightbulb className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 leading-tight">
                Best Business Ideas in India 2025
              </h1>
              <p className="mt-2 text-lg text-gray-600 max-w-2xl">
                12 proven business ideas — with real investment figures, income ranges, government schemes you can use, and step-by-step guides to get started.
              </p>
            </div>
          </div>

          {/* Stats strip */}
          <div className="flex flex-wrap gap-6 mt-6">
            {[
              { icon: IndianRupee, label: "Starting from ₹0 investment" },
              { icon: TrendingUp, label: "Demand-tested in Indian market" },
              { icon: Lightbulb, label: "12 detailed idea guides" },
            ].map((s, i) => (
              <div key={i} className="flex items-center gap-2 text-sm text-gray-600">
                <s.icon className="w-4 h-4 text-blue-600" />
                <span>{s.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10">

        {/* Disclaimer */}
        <div className="flex gap-3 rounded-xl border border-amber-200 bg-amber-50 p-4 mb-8">
          <AlertTriangle className="w-5 h-5 text-amber-600 flex-shrink-0 mt-0.5" />
          <p className="text-sm text-amber-800">
            <span className="font-semibold">Disclaimer: </span>
            Income figures are realistic ranges based on market research — not guarantees. All businesses involve risk. Verify local regulations, tax obligations, and licensing requirements before investing money. IndiaAssist is an independent information platform, not a business advisor.
          </p>
        </div>

        {/* Filter tabs (visual — links to anchored sections) */}
        <div className="flex flex-wrap gap-2 mb-8">
          {filters.map((f) => (
            <span
              key={f.value}
              className="px-4 py-1.5 rounded-full text-sm font-medium bg-gray-100 text-gray-700 hover:bg-blue-50 hover:text-blue-700 cursor-pointer transition-colors"
            >
              {f.label}
            </span>
          ))}
        </div>

        {/* Ideas grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {ideas.map((idea) => (
            <Link
              key={idea.slug}
              href={`/business-ideas/${idea.slug}`}
              className="group bg-white rounded-2xl border border-gray-200 p-5 hover:shadow-lg hover:border-blue-200 transition-all flex flex-col"
            >
              {/* Category + difficulty */}
              <div className="flex items-center justify-between mb-3">
                <span className={`text-xs font-semibold px-2.5 py-0.5 rounded-full ${idea.categoryColor}`}>
                  {idea.category}
                </span>
                <span className={`text-xs font-medium px-2 py-0.5 rounded-full ${idea.difficultyColor}`}>
                  {idea.difficulty}
                </span>
              </div>

              {/* Title */}
              <h2 className="text-base font-bold text-gray-900 group-hover:text-blue-700 transition-colors leading-snug mb-1">
                {idea.title}
              </h2>
              <p className="text-xs text-gray-500 mb-4 flex-1">{idea.tagline}</p>

              {/* Investment + income */}
              <div className="border-t border-gray-100 pt-3 space-y-1.5">
                <div className="flex items-center justify-between text-xs">
                  <span className="text-gray-500">Investment</span>
                  <span className="font-semibold text-gray-800">{idea.investment}</span>
                </div>
                <div className="flex items-center justify-between text-xs">
                  <span className="text-gray-500">Monthly income</span>
                  <span className="font-semibold text-green-700">{idea.income}</span>
                </div>
              </div>

              <div className="mt-4 flex items-center justify-end text-xs font-medium text-blue-600 group-hover:underline">
                Read full guide <ArrowRight className="w-3.5 h-3.5 ml-1" />
              </div>
            </Link>
          ))}
        </div>

        {/* Related sections */}
        <div className="mt-14 border-t border-gray-100 pt-10">
          <h2 className="text-lg font-bold text-gray-900 mb-5">Useful Resources</h2>
          <div className="grid sm:grid-cols-3 gap-4">
            {[
              { label: "PM Mudra Yojana", href: "/schemes/mudra", desc: "Collateral-free loans up to ₹10 lakh for small businesses" },
              { label: "GST Registration Guide", href: "/documents", desc: "Documents needed to register your business" },
              { label: "PM Vishwakarma Yojana", href: "/schemes/pm-vishwakarma", desc: "Subsidised loans and training for artisan businesses" },
            ].map((r) => (
              <Link key={r.href} href={r.href} className="group rounded-xl border border-gray-200 bg-white p-4 hover:border-blue-200 hover:shadow-sm transition-all">
                <p className="text-sm font-semibold text-gray-900 group-hover:text-blue-700">{r.label}</p>
                <p className="text-xs text-gray-500 mt-0.5">{r.desc}</p>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
