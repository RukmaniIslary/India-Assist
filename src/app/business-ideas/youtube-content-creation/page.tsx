import type { Metadata } from "next";
import Link from "next/link";
import { CheckCircle2, XCircle, AlertTriangle } from "lucide-react";
import AdUnit from "@/components/AdUnit";

export const metadata: Metadata = {
  title: "YouTube Content Creation Business in India — Start for Free 2025",
  description:
    "Start a YouTube channel in India with zero or minimal investment. How to choose a niche, grow subscribers, monetise, earn from AdSense, sponsorships, and affiliate marketing.",
  alternates: { canonical: "https://indiaassist.online/business-ideas/youtube-content-creation" },
};

export default function YouTubePage() {
  return (
    <div className="bg-gray-50 min-h-screen">
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <nav className="text-sm text-gray-500 mb-3">
            <Link href="/" className="hover:text-blue-700">Home</Link><span className="mx-2">/</span>
            <Link href="/business-ideas" className="hover:text-blue-700">Business Ideas</Link><span className="mx-2">/</span>
            <span className="text-gray-900 font-medium">YouTube Content Creation</span>
          </nav>
          <div className="flex flex-wrap items-center gap-2 mb-3">
            <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-indigo-100 text-indigo-800">Digital</span>
            <span className="text-xs font-medium px-2 py-0.5 rounded-full bg-green-100 text-green-800">Zero Investment</span>
            <span className="text-xs font-medium px-2 py-0.5 rounded-full bg-amber-100 text-amber-800">Medium Difficulty</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-bold text-gray-900">YouTube Content Creation Business in India</h1>
          <p className="text-gray-600 mt-2">India has 500+ million YouTube users. Thousands of Indian creators earn ₹1–50 lakh/month purely from YouTube. Here is the realistic path from zero to monetisation.</p>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-7">

        <div className="grid grid-cols-3 gap-4">
          {[{ label: "Startup Cost", value: "₹0 – ₹20,000" }, { label: "Monthly Income", value: "₹10,000 – ₹5 Lakh+" }, { label: "Time to monetise", value: "6 – 18 months" }].map((s) => (
            <div key={s.label} className="bg-white rounded-xl border border-gray-200 p-4 text-center shadow-sm">
              <p className="text-xs text-gray-500">{s.label}</p>
              <p className="text-base font-bold text-gray-900 mt-1">{s.value}</p>
            </div>
          ))}
        </div>

        <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-6">
          <h2 className="text-xl font-bold text-gray-900 mb-3">The Opportunity for Indian Creators</h2>
          <p className="text-gray-700 leading-relaxed mb-3">India is the world's largest YouTube market by number of users. Regional-language content in Hindi, Tamil, Telugu, Kannada, Marathi, and Bengali attracts massive audiences who are underserved by existing channels. A creator making cooking videos in Marathi or farm guidance videos in Punjabi can grow faster than an English-language creator because competition is far lower.</p>
          <p className="text-gray-700 leading-relaxed mb-3">YouTube is a business. It requires consistent publishing, audience understanding, and patience in the first 6–12 months. Creators who quit in that period (the majority) leave money on the table. Creators who persist past the first year almost always build meaningful income.</p>
          <p className="text-gray-700 leading-relaxed">The income is multi-layered — AdSense revenue, brand sponsorships, channel memberships, affiliate marketing, and merchandise. A 100,000-subscriber channel in India typically earns ₹50,000–₹2 lakh/month in total income across all these streams.</p>
        </div>

        <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-6">
          <h2 className="text-xl font-bold text-gray-900 mb-4">Equipment to Start (Minimum Viable Setup)</h2>
          <div className="space-y-3">
            <div className="bg-green-50 rounded-xl p-4">
              <p className="font-semibold text-gray-900 mb-1">Start with ₹0: Your smartphone</p>
              <p className="text-sm text-gray-600">Any smartphone with a decent camera (most phones from 2020 onwards) is enough to start. Film near a window for natural light. Record audio in a quiet room. Thousands of successful Indian channels started on a phone and never upgraded.</p>
            </div>
            <div className="bg-gray-50 rounded-xl p-4">
              <p className="font-semibold text-gray-900 mb-1">Step-up setup: ₹10,000–₹20,000</p>
              <p className="text-sm text-gray-600">External clip-on microphone (₹1,500–₹3,000), basic ring light or softbox (₹1,500–₹3,000), tripod (₹600–₹1,500), free editing apps (CapCut, DaVinci Resolve). This setup produces professional-quality content.</p>
            </div>
          </div>
        </div>

        <AdUnit />

        <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-6">
          <h2 className="text-xl font-bold text-gray-900 mb-5">How to Build a YouTube Channel That Earns</h2>
          <div className="space-y-4">
            {[
              { n: 1, title: "Choose a specific niche with real demand", body: "The most profitable niches in India: cooking (regional cuisine), finance and investing (Hindi), government scheme guidance, farming and agriculture, health and ayurveda, tech reviews in regional languages, religious and spiritual content, education (UPSC, SSC, banking prep). The niche should combine your genuine knowledge with proven search demand." },
              { n: 2, title: "Research what people actually search for", body: "Before making any video, search your topic on YouTube. See which videos have high views but weak production quality — those are opportunities. Use free tools like VidIQ or TubeBuddy's free tier to see keyword search volume. Title your videos with the exact words people type into the search bar." },
              { n: 3, title: "Publish consistently for the first 90 days", body: "Publish at least one video per week for the first 90 days without worrying about quality or views. This builds the habit, teaches the YouTube algorithm your content, and gives you enough data to understand what works. Most creators who quit do so between video 5 and 15 — right before things start working." },
              { n: 4, title: "Reach monetisation threshold", body: "YouTube Partner Program (AdSense) requires 1,000 subscribers and 4,000 watch hours in the last 12 months. This typically takes 6–18 months of consistent posting. Alternative: YouTube Shorts can reach 10 million Shorts views as the threshold. Many Indian channels hit this faster via Shorts." },
              { n: 5, title: "Diversify income beyond AdSense", body: "AdSense pays ₹60–₹200 per 1,000 views in India — relatively low compared to US rates. The real money comes from: brand sponsorships (₹10,000–₹5 lakh per video for mid-to-large channels), affiliate marketing (commission for recommending products), and paid courses or digital products sold to your own audience." },
            ].map((s) => (
              <div key={s.n} className="flex gap-4">
                <div className="w-8 h-8 bg-indigo-100 rounded-full flex items-center justify-center flex-shrink-0 text-sm font-bold text-indigo-700">{s.n}</div>
                <div><p className="font-semibold text-gray-900">{s.title}</p><p className="text-sm text-gray-600 mt-0.5 leading-relaxed">{s.body}</p></div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-6">
          <h2 className="text-xl font-bold text-gray-900 mb-4">Realistic Income at Different Scales</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead><tr className="bg-gray-50 border-b border-gray-200"><th className="text-left py-3 px-4 font-semibold text-gray-900">Channel Size</th><th className="text-left py-3 px-4 font-semibold text-gray-900">AdSense/month</th><th className="text-left py-3 px-4 font-semibold text-gray-900">With Sponsorships</th></tr></thead>
              <tbody className="divide-y divide-gray-100">
                <tr><td className="py-3 px-4 text-gray-700">10,000 subscribers</td><td className="py-3 px-4">₹1,000 – ₹5,000</td><td className="py-3 px-4">₹5,000 – ₹20,000</td></tr>
                <tr><td className="py-3 px-4 text-gray-700">1,00,000 subscribers</td><td className="py-3 px-4">₹10,000 – ₹50,000</td><td className="py-3 px-4">₹50,000 – ₹2,00,000</td></tr>
                <tr><td className="py-3 px-4 text-gray-700">10,00,000 subscribers</td><td className="py-3 px-4">₹1 – ₹5 Lakh</td><td className="py-3 px-4">₹5 – ₹30 Lakh</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-sm text-gray-500 mt-2">These are realistic ranges. Actual income depends on niche, audience location, and engagement rate — not subscriber count alone.</p>
        </div>

        <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-6">
          <h2 className="text-xl font-bold text-gray-900 mb-4">Pros & Cons</h2>
          <div className="grid sm:grid-cols-2 gap-5">
            <div>
              <h3 className="text-sm font-semibold text-green-700 mb-2">Advantages</h3>
              <ul className="space-y-2">
                {["Zero to minimal startup cost", "Income grows passively — old videos keep earning", "Work from home, any time", "Scale to crores with the right content and niche", "Opens doors to brand deals, books, courses"].map((p, i) => (
                  <li key={i} className="flex items-start gap-2 text-sm text-gray-700"><CheckCircle2 className="w-4 h-4 text-green-500 flex-shrink-0 mt-0.5" />{p}</li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="text-sm font-semibold text-red-600 mb-2">Challenges</h3>
              <ul className="space-y-2">
                {["6–18 months before meaningful income", "YouTube algorithm changes can hit suddenly", "Constant content creation pressure", "Copyright issues if using unlicensed music or clips", "Very low AdSense CPM for Indian audience topics"].map((c, i) => (
                  <li key={i} className="flex items-start gap-2 text-sm text-gray-700"><XCircle className="w-4 h-4 text-red-400 flex-shrink-0 mt-0.5" />{c}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div className="flex gap-3 rounded-xl border border-red-200 bg-red-50 p-4">
          <AlertTriangle className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
          <div>
            <p className="text-sm font-semibold text-red-800">Avoid paid subscriber and view services</p>
            <p className="text-sm text-red-700 mt-0.5">Buying fake subscribers or views not only violates YouTube's terms (risking account termination) but also permanently damages your channel's algorithm performance. YouTube's system favours engagement rate — 1,000 real fans are worth more than 10,000 fake subscribers.</p>
          </div>
        </div>

        <div className="flex items-center justify-between pt-2">
          <Link href="/business-ideas" className="text-sm text-blue-700 hover:underline">← All Business Ideas</Link>
          <Link href="/business-ideas/digital-marketing-freelance" className="text-sm text-blue-700 hover:underline">Next: Digital Marketing →</Link>
        </div>
      </div>
    </div>
  );
}
