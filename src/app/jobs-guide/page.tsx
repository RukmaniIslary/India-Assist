import type { Metadata } from "next";
import Link from "next/link";
import {
  Landmark,
  FileBadge,
  Building2,
  Train,
  Shield,
  MapPin,
  GraduationCap,
  UserPlus,
  Briefcase,
  ClipboardList,
  Laptop,
  ArrowRight,
} from "lucide-react";

import { LABELS } from "@/lib/jobs-guide/labels";
import {
  GOVERNMENT_CATEGORIES,
  PRIVATE_CATEGORIES,
  ALL_CATEGORIES,
  type CategoryMeta,
} from "@/lib/jobs-guide/types";
import { PUBLISHED_GUIDES, getGuidesByCategory } from "@/lib/jobs-guide/guides";
import GuideCard from "@/components/jobs-guide/GuideCard";
import Breadcrumbs from "@/components/jobs-guide/Breadcrumbs";

// ── SEO ──────────────────────────────────────────────────────────────────────

export const metadata: Metadata = {
  title: "How to Apply for Jobs in India — Government & Private | IndiaAssist",
  description:
    "Step-by-step guides for applying to government (UPSC, SSC, Banking, Railways, Defence, State PSC, Teaching) and private sector jobs in India. Eligibility, documents, fees and exam tips.",
  alternates: { canonical: "https://indiaassist.online/jobs-guide" },
  openGraph: {
    title: "How to Apply for Jobs in India — Government & Private | IndiaAssist",
    description:
      "Complete guides for UPSC, SSC, Banking, Railways, and private sector job applications — application process, eligibility, documents required.",
    url: "https://indiaassist.online/jobs-guide",
    type: "website",
  },
};

// ── Icon resolver (string → component, no dynamic import) ────────────────────

const ICON_MAP: Record<string, React.ComponentType<{ className?: string }>> = {
  landmark: Landmark,
  "file-badge": FileBadge,
  "building-2": Building2,
  train: Train,
  shield: Shield,
  "map-pin": MapPin,
  "graduation-cap": GraduationCap,
  "user-plus": UserPlus,
  briefcase: Briefcase,
  "clipboard-list": ClipboardList,
  laptop: Laptop,
};

function CategoryCard({ cat }: { cat: CategoryMeta }) {
  const Icon = ICON_MAP[cat.icon] ?? Landmark;
  const guideCount = getGuidesByCategory(cat.slug).length;

  return (
    <Link
      href={`/jobs-guide?sector=${cat.sector}&category=${cat.slug}`}
      className="group flex items-start gap-4 rounded-xl border border-gray-200 bg-white p-5 shadow-sm transition-all hover:border-blue-200 hover:shadow-md"
    >
      <div
        className={`flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-xl ${cat.color} transition-transform group-hover:scale-105`}
      >
        <Icon className="h-5 w-5 text-white" aria-hidden="true" />
      </div>
      <div className="min-w-0 flex-1">
        <div className="flex items-baseline justify-between gap-2">
          <h3 className="text-sm font-semibold text-gray-900 transition-colors group-hover:text-blue-700">
            {cat.label}
          </h3>
          {guideCount > 0 && (
            <span className="shrink-0 text-xs text-gray-400">
              {LABELS.hubCategoryGuides(guideCount)}
            </span>
          )}
        </div>
        <p className="mt-0.5 text-xs text-gray-500 leading-relaxed">
          {cat.description}
        </p>
      </div>
      <ArrowRight
        className="mt-1 h-4 w-4 flex-shrink-0 text-gray-300 transition-colors group-hover:text-blue-500"
        aria-hidden="true"
      />
    </Link>
  );
}

// ── Page ─────────────────────────────────────────────────────────────────────

export default function JobsGuidePage() {
  const hasPublished = PUBLISHED_GUIDES.length > 0;

  return (
    <div className="bg-white min-h-screen">
      {/* ── Hero ── */}
      <div className="border-b border-gray-200 bg-gradient-to-b from-blue-50 to-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <Breadcrumbs crumbs={[]} />

          <div className="mt-5">
            <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 leading-tight">
              {LABELS.hubTitle}
            </h1>
            <p className="mt-3 text-lg text-gray-600 max-w-2xl">
              {LABELS.hubSubtitle}
            </p>
          </div>

          {/* Disclaimer banner */}
          <div className="mt-6 flex items-start gap-3 rounded-xl border border-blue-100 bg-blue-50 px-4 py-3">
            <Shield className="mt-0.5 h-4 w-4 flex-shrink-0 text-blue-600" aria-hidden="true" />
            <p className="text-xs text-blue-800">
              <span className="font-semibold">{LABELS.disclaimerTitle}: </span>
              {LABELS.disclaimerText}
            </p>
          </div>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-14">

        {/* ── Government categories ── */}
        <section aria-labelledby="govt-heading">
          <div className="mb-5">
            <h2
              id="govt-heading"
              className="text-2xl font-bold text-gray-900"
            >
              {LABELS.hubGovernmentSectionTitle}
            </h2>
            <p className="mt-1 text-sm text-gray-500">
              Central and state government recruitment — exams, eligibility, and application process
            </p>
          </div>
          <div className="grid sm:grid-cols-2 gap-4">
            {GOVERNMENT_CATEGORIES.map((cat) => (
              <CategoryCard key={cat.slug} cat={cat} />
            ))}
          </div>
        </section>

        {/* ── Private categories ── */}
        <section aria-labelledby="private-heading">
          <div className="mb-5">
            <h2
              id="private-heading"
              className="text-2xl font-bold text-gray-900"
            >
              {LABELS.hubPrivateSectionTitle}
            </h2>
            <p className="mt-1 text-sm text-gray-500">
              Private sector job hunting — resume, portals, interviews, and remote work
            </p>
          </div>
          <div className="grid sm:grid-cols-2 gap-4">
            {PRIVATE_CATEGORIES.map((cat) => (
              <CategoryCard key={cat.slug} cat={cat} />
            ))}
          </div>
        </section>

        {/* ── Published guides (shown only when guides exist) ── */}
        {hasPublished && (
          <section aria-labelledby="guides-heading">
            <h2
              id="guides-heading"
              className="mb-5 text-2xl font-bold text-gray-900"
            >
              All Guides
            </h2>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {PUBLISHED_GUIDES.map((guide) => (
                <GuideCard key={guide.slug} guide={guide} />
              ))}
            </div>
          </section>
        )}

        {/* ── Coming soon state (no published guides yet) ── */}
        {!hasPublished && (
          <section className="rounded-2xl border border-dashed border-gray-300 bg-gray-50 p-10 text-center">
            <Briefcase className="mx-auto mb-3 h-10 w-10 text-gray-300" aria-hidden="true" />
            <p className="text-sm font-medium text-gray-600">
              Guides are being prepared by our editorial team.
            </p>
            <p className="mt-1 text-sm text-gray-400">
              Check back soon — or explore our{" "}
              <Link href="/schemes" className="text-blue-600 hover:underline">
                government schemes
              </Link>{" "}
              and{" "}
              <Link href="/scholarships" className="text-blue-600 hover:underline">
                scholarships
              </Link>{" "}
              sections in the meantime.
            </p>
          </section>
        )}

        {/* ── Related sections ── */}
        <section
          aria-labelledby="related-heading"
          className="border-t border-gray-100 pt-8"
        >
          <h2
            id="related-heading"
            className="mb-4 text-lg font-semibold text-gray-900"
          >
            Related on IndiaAssist
          </h2>
          <div className="grid sm:grid-cols-3 gap-4">
            {[
              { label: "Scholarships", href: "/scholarships", desc: "National and state scholarship guides" },
              { label: "Government Schemes", href: "/schemes", desc: "PM Kisan, Ayushman Bharat and more" },
              { label: "Document Guides", href: "/documents", desc: "PAN, Passport, Aadhaar, Voter ID" },
            ].map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="group rounded-xl border border-gray-200 bg-white p-4 shadow-sm transition-all hover:border-blue-200 hover:shadow-md"
              >
                <p className="text-sm font-semibold text-gray-900 group-hover:text-blue-700">
                  {item.label}
                </p>
                <p className="mt-0.5 text-xs text-gray-500">{item.desc}</p>
              </Link>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
