import { MetadataRoute } from "next";
import { PUBLISHED_GUIDES } from "@/lib/jobs-guide/guides";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = "https://indiaassist.online";
  const now = new Date();

  const staticPages = [
    // Homepage
    { url: `${base}/`, priority: 1.0 },

    // Calculators
    { url: `${base}/calculators`, priority: 0.9 },
    { url: `${base}/calculators/emi`, priority: 0.9 },
    { url: `${base}/calculators/sip`, priority: 0.9 },
    { url: `${base}/calculators/home-loan-emi`, priority: 0.9 },
    { url: `${base}/calculators/ppf`, priority: 0.9 },
    { url: `${base}/calculators/fd`, priority: 0.9 },
    { url: `${base}/calculators/loan-eligibility`, priority: 0.9 },
    { url: `${base}/calculators/personal-loan-emi`, priority: 0.8 },
    { url: `${base}/calculators/car-loan-emi`, priority: 0.8 },
    { url: `${base}/calculators/education-loan-emi`, priority: 0.8 },
    { url: `${base}/calculators/rd`, priority: 0.8 },
    { url: `${base}/calculators/lumpsum`, priority: 0.8 },
    { url: `${base}/calculators/nps`, priority: 0.8 },
    { url: `${base}/calculators/gratuity`, priority: 0.8 },
    { url: `${base}/calculators/sukanya-samriddhi`, priority: 0.8 },
    { url: `${base}/calculators/simple-interest`, priority: 0.7 },
    { url: `${base}/calculators/compound-interest`, priority: 0.7 },

    // Loans
    { url: `${base}/loans`, priority: 0.9 },
    { url: `${base}/loans/home-loan`, priority: 0.9 },
    { url: `${base}/loans/personal-loan`, priority: 0.9 },
    { url: `${base}/loans/education-loan`, priority: 0.9 },
    { url: `${base}/loans/gold-loan`, priority: 0.8 },
    { url: `${base}/loans/car-loan`, priority: 0.8 },
    { url: `${base}/loans/business-loan`, priority: 0.8 },

    // Schemes
    { url: `${base}/schemes`, priority: 0.9 },
    { url: `${base}/schemes/pm-kisan`, priority: 0.9 },
    { url: `${base}/schemes/ayushman-bharat`, priority: 0.9 },
    { url: `${base}/schemes/pmay`, priority: 0.8 },
    { url: `${base}/schemes/e-shram`, priority: 0.8 },
    { url: `${base}/schemes/mudra`, priority: 0.8 },
    { url: `${base}/schemes/sukanya-samriddhi`, priority: 0.8 },
    { url: `${base}/schemes/atal-pension`, priority: 0.8 },
    { url: `${base}/schemes/pm-vishwakarma`, priority: 0.8 },
    { url: `${base}/schemes/pm-ujjwala`, priority: 0.8 },
    { url: `${base}/schemes/fasal-bima`, priority: 0.8 },
    { url: `${base}/schemes/jan-dhan`, priority: 0.8 },
    { url: `${base}/schemes/nps`, priority: 0.8 },

    // Blog
    { url: `${base}/blog`, priority: 0.9 },
    { url: `${base}/blog/how-to-check-pm-kisan-status-2025`, priority: 0.85 },
    { url: `${base}/blog/home-loan-vs-rent-india-2025`, priority: 0.85 },
    { url: `${base}/blog/complete-guide-ppf-investment-2025`, priority: 0.85 },
    { url: `${base}/blog/how-to-improve-cibil-score-fast`, priority: 0.85 },
    { url: `${base}/blog/ayushman-bharat-card-download-guide`, priority: 0.85 },
    { url: `${base}/blog/top-government-schemes-women-india-2025`, priority: 0.85 },
    { url: `${base}/blog/sip-vs-lumpsum-investment-india`, priority: 0.85 },
    { url: `${base}/blog/how-to-apply-education-loan-india`, priority: 0.85 },

    // Eligibility Checker
    { url: `${base}/eligibility`, priority: 0.9 },

    // Documents
    { url: `${base}/documents`, priority: 0.8 },
    { url: `${base}/documents/aadhaar`, priority: 0.8 },
    { url: `${base}/documents/pan-card`, priority: 0.8 },
    { url: `${base}/documents/passport`, priority: 0.8 },
    { url: `${base}/documents/driving-licence`, priority: 0.8 },
    { url: `${base}/documents/voter-id`, priority: 0.8 },
    { url: `${base}/documents/income-certificate`, priority: 0.7 },
    { url: `${base}/documents/caste-certificate`, priority: 0.7 },
    { url: `${base}/documents/domicile-certificate`, priority: 0.7 },

    // Scholarships
    { url: `${base}/scholarships`, priority: 0.8 },
    { url: `${base}/scholarships/nsp`, priority: 0.8 },
    { url: `${base}/scholarships/post-matric-sc-st`, priority: 0.8 },
    { url: `${base}/scholarships/aicte-pragati`, priority: 0.8 },
    { url: `${base}/scholarships/pm-scholarship`, priority: 0.8 },
    { url: `${base}/scholarships/minority-scholarship`, priority: 0.8 },
    { url: `${base}/scholarships/kvpy`, priority: 0.7 },
    { url: `${base}/scholarships/central-sector`, priority: 0.8 },
    { url: `${base}/scholarships/inspire`, priority: 0.8 },

    // States
    { url: `${base}/states`, priority: 0.7 },

    // Jobs Guide hub (always present — no content of its own)
    { url: `${base}/jobs-guide`, priority: 0.8 },

    // Jobs Guide individual guides (only published — draft/review excluded)
    ...PUBLISHED_GUIDES.map((g) => ({
      url: `${base}/jobs-guide/${g.slug}`,
      priority: 0.8,
    })),

    // Static pages
    { url: `${base}/about`, priority: 0.6 },
    { url: `${base}/contact`, priority: 0.5 },
    { url: `${base}/privacy`, priority: 0.3 },
    { url: `${base}/terms`, priority: 0.3 },
    { url: `${base}/disclaimer`, priority: 0.3 },
  ];

  return staticPages.map(({ url, priority }) => ({
    url,
    lastModified: now,
    changeFrequency: "weekly" as const,
    priority,
  }));
}
