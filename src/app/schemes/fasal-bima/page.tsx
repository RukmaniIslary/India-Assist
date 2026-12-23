import Link from "next/link";
import { Metadata } from "next";
import { Landmark, ExternalLink } from "lucide-react";
import AdUnit from "@/components/AdUnit";

export const metadata: Metadata = {
  title: "PM Fasal Bima Yojana - Crop Insurance for Farmers 2025",
  description: "Complete guide to Pradhan Mantri Fasal Bima Yojana. Crop insurance at minimal premium (2% Kharif, 1.5% Rabi), eligibility, claim process, and covered crops.",
  alternates: { canonical: "https://indiaassist.online/schemes/fasal-bima" },
};

export default function FasalBimaPage() {
  return (
    <div className="bg-gray-50 min-h-screen">
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <nav className="text-sm text-gray-500 mb-3">
            <Link href="/" className="hover:text-blue-700">Home</Link>
            <span className="mx-2">/</span>
            <Link href="/schemes" className="hover:text-blue-700">Schemes</Link>
            <span className="mx-2">/</span>
            <span className="text-gray-900 font-medium">PM Fasal Bima Yojana</span>
          </nav>
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-br from-green-600 to-teal-700 rounded-xl flex items-center justify-center">
              <Landmark className="w-5 h-5 text-white" />
            </div>
            <div>
              <h1 className="text-2xl sm:text-3xl font-bold text-gray-900">PM Fasal Bima Yojana (PMFBY)</h1>
              <p className="text-gray-600 mt-0.5">Comprehensive crop insurance for farmers at minimal premium — protecting income against natural calamities</p>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
        <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-6 sm:p-8">
          <h2 className="text-xl font-bold text-gray-900 mb-4">About PMFBY</h2>
          <p className="text-gray-700 leading-relaxed mb-4">Pradhan Mantri Fasal Bima Yojana was launched on 18 February 2016. It is India's largest crop insurance scheme, providing comprehensive risk coverage to farmers from pre-sowing to post-harvest losses due to natural calamities, pests, and diseases. The scheme is a replacement for the earlier NAIS and MNAIS crop insurance schemes.</p>
          <p className="text-gray-700 leading-relaxed">The government (central and state combined) pays the bulk of the premium — farmers pay only 2% of the sum insured for Kharif crops, 1.5% for Rabi crops, and 5% for annual commercial and horticultural crops.</p>
          <div className="mt-6">
            <a href="https://pmfby.gov.in" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 px-4 py-2 bg-green-700 text-white text-sm font-medium rounded-lg hover:bg-green-800 transition-colors">Official Portal <ExternalLink className="w-4 h-4" /></a>
          </div>
        </div>

        <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-6 sm:p-8">
          <h2 className="text-xl font-bold text-gray-900 mb-4">Premium Rates</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead><tr className="bg-gray-50 border-b border-gray-200"><th className="text-left py-3 px-4 font-semibold text-gray-900">Crop Type</th><th className="text-left py-3 px-4 font-semibold text-gray-900">Farmer Premium</th><th className="text-left py-3 px-4 font-semibold text-gray-900">Who pays the rest?</th></tr></thead>
              <tbody className="divide-y divide-gray-100">
                <tr><td className="py-3 px-4 text-gray-700">Kharif crops (rice, maize, cotton, groundnut)</td><td className="py-3 px-4 font-medium text-green-700">2% of sum insured</td><td className="py-3 px-4 text-gray-600">Central + State government</td></tr>
                <tr><td className="py-3 px-4 text-gray-700">Rabi crops (wheat, barley, mustard, lentils)</td><td className="py-3 px-4 font-medium text-green-700">1.5% of sum insured</td><td className="py-3 px-4 text-gray-600">Central + State government</td></tr>
                <tr><td className="py-3 px-4 text-gray-700">Annual commercial / horticultural crops</td><td className="py-3 px-4 font-medium text-green-700">5% of sum insured</td><td className="py-3 px-4 text-gray-600">Central + State government</td></tr>
              </tbody>
            </table>
          </div>
        </div>

        <AdUnit />

        <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-6 sm:p-8">
          <h2 className="text-xl font-bold text-gray-900 mb-4">What is Covered?</h2>
          <div className="grid sm:grid-cols-2 gap-4">
            {[
              { title: "Pre-sowing Risk", desc: "Losses due to drought, unseasonal rainfall preventing sowing. Covered up to 25% of sum insured." },
              { title: "Standing Crop", desc: "Losses from drought, flood, inundation, pest attack, disease, hailstorm, landslide, cyclone, typhoon." },
              { title: "Post-harvest Losses", desc: "Up to 14 days from harvesting — for crops left in the field for drying. Covered for specific calamities like cyclone and unseasonal rain." },
              { title: "Localized Calamities", desc: "Hailstorm, landslide, and inundation affecting isolated farms — assessed on individual farm basis." },
            ].map((item, i) => (
              <div key={i} className="bg-green-50 rounded-xl border border-green-100 p-4">
                <h3 className="font-semibold text-gray-900 mb-1">{item.title}</h3>
                <p className="text-sm text-gray-600">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-6 sm:p-8">
          <h2 className="text-xl font-bold text-gray-900 mb-4">Eligibility</h2>
          <ul className="space-y-2 text-gray-700">
            <li className="flex items-start gap-2"><span className="w-1.5 h-1.5 bg-green-600 rounded-full mt-2 flex-shrink-0"></span>All farmers — loanee and non-loanee, sharecroppers, and tenant farmers — growing notified crops in notified areas</li>
            <li className="flex items-start gap-2"><span className="w-1.5 h-1.5 bg-green-600 rounded-full mt-2 flex-shrink-0"></span>Farmers with KCC (Kisan Credit Card) loans are automatically enrolled for the crop they have borrowed for — but can opt out</li>
            <li className="flex items-start gap-2"><span className="w-1.5 h-1.5 bg-green-600 rounded-full mt-2 flex-shrink-0"></span>Non-loanee farmers can voluntarily enroll through their bank, CSC, or directly on the portal</li>
          </ul>
        </div>

        <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-6 sm:p-8">
          <h2 className="text-xl font-bold text-gray-900 mb-4">How to Enroll</h2>
          <div className="space-y-4">
            {["Visit your bank branch with KCC, your bank, or the nearest CSC before the enrollment deadline for each season.", "Fill in crop and land details. The sum insured is based on the Scale of Finance (SOF) set by the state government.", "Pay your share of premium (2% for Kharif, 1.5% for Rabi) on the insured amount.", "Get your policy number and retain it for claim reference.", "In case of crop loss, report within 72 hours of calamity via the PMFBY portal, Crop Insurance App, or the state helpline."].map((step, i) => (
              <div key={i} className="flex gap-4">
                <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0"><span className="text-sm font-bold text-green-700">{i + 1}</span></div>
                <p className="text-gray-700 text-sm pt-1">{step}</p>
              </div>
            ))}
          </div>
        </div>

        <AdUnit />

        <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-6 sm:p-8">
          <h2 className="text-xl font-bold text-gray-900 mb-4">Frequently Asked Questions</h2>
          <div className="space-y-4">
            <div><h3 className="font-medium text-gray-900 mb-1">How is the claim settlement done?</h3><p className="text-sm text-gray-600">Claims are primarily settled based on Crop Cutting Experiment (CCE) data collected by state governments. Yield below the threshold trigger the claim automatically for all enrolled farmers in that area. Individual crop losses (hailstorm, landslide) are assessed by insurance company surveyors and paid individually.</p></div>
            <div className="border-t border-gray-100 pt-4"><h3 className="font-medium text-gray-900 mb-1">What is the deadline to report crop loss?</h3><p className="text-sm text-gray-600">For localized calamities and post-harvest losses, you must report within 72 hours of the event via the PMFBY app, the Crop Insurance app, the PMFBY portal, or by calling the insurance company or bank. For widespread calamities (drought, flood), losses are automatically assessed by the state government.</p></div>
          </div>
        </div>
      </div>
    </div>
  );
}
