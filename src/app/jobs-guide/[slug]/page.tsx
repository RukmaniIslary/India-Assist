import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Link from "next/link";
import {
  ExternalLink,
  CheckCircle2,
  AlertCircle,
} from "lucide-react";

import { LABELS } from "@/lib/jobs-guide/labels";
import { PUBLISHED_GUIDES, getPublishedGuide, ALL_GUIDES } from "@/lib/jobs-guide/guides";
import { ALL_CATEGORIES } from "@/lib/jobs-guide/types";
import { isOverdue } from "@/lib/jobs-guide/validation";
import type { GuideData } from "@/lib/jobs-guide/types";

import Breadcrumbs from "@/components/jobs-guide/Breadcrumbs";
import TableOfContents, { type TocSection } from "@/components/jobs-guide/TableOfContents";
import DocumentChecklist from "@/components/jobs-guide/DocumentChecklist";
import ScamWarning from "@/components/jobs-guide/ScamWarning";
import OverdueWarning from "@/components/jobs-guide/OverdueWarning";
import GuideCard from "@/components/jobs-guide/GuideCard";
import AdUnit from "@/components/AdUnit";

// ── Static params: only build pages for published guides ─────────────────────

export function generateStaticParams() {
  return PUBLISHED_GUIDES.map((g) => ({ slug: g.slug }));
}

// ── SEO ──────────────────────────────────────────────────────────────────────

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const guide = getPublishedGuide(slug);
  if (!guide) return {};

  const canonical =
    guide.canonicalUrl ?? `https://indiaassist.online/jobs-guide/${guide.slug}`;

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: guide.title,
    description: guide.metaDescription,
    author: { "@type": "Person", name: guide.author },
    dateModified: guide.lastVerifiedDate,
    publisher: { "@type": "Organization", name: "IndiaAssist" },
    url: canonical,
  };

  return {
    title: `${guide.title} | IndiaAssist`,
    description: guide.metaDescription,
    alternates: { canonical },
    openGraph: {
      title: guide.title,
      description: guide.metaDescription,
      url: canonical,
      type: "article",
    },
    other: {
      "script:ld+json": JSON.stringify(jsonLd),
    },
  };
}

// ── Helpers ───────────────────────────────────────────────────────────────────

function isPlaceholder(value: string): boolean {
  return value === LABELS.editorPlaceholder;
}

/** Render a text field — shows a styled placeholder if the editor hasn't written it yet. */
function TextField({ value, className = "" }: { value: string; className?: string }) {
  if (isPlaceholder(value)) {
    return (
      <span className="inline-flex items-center gap-1 rounded bg-amber-100 px-2 py-0.5 text-xs font-medium text-amber-700">
        <AlertCircle className="h-3 w-3" aria-hidden="true" />
        {LABELS.editorPlaceholderVisible}
      </span>
    );
  }
  return <span className={className}>{value}</span>;
}

/** Render a list — filters out placeholder entries before displaying. */
function GuideList({
  items,
  className = "",
}: {
  items: string[];
  className?: string;
}) {
  const real = items.filter((i) => !isPlaceholder(i));
  if (real.length === 0) {
    return (
      <p className="text-xs text-amber-700 bg-amber-50 rounded px-2 py-1">
        {LABELS.editorPlaceholderVisible}
      </p>
    );
  }
  return (
    <ul className={`space-y-2 ${className}`}>
      {real.map((item, i) => (
        <li key={i} className="flex items-start gap-2 text-gray-700">
          <span
            className="mt-1.5 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-blue-600"
            aria-hidden="true"
          />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

// ── TOC sections (keep in sync with section ids in the template) ──────────────

function buildToc(guide: GuideData): TocSection[] {
  const sections: TocSection[] = [
    { id: "overview", label: LABELS.sectionOverview },
    { id: "eligibility", label: LABELS.sectionEligibility },
    { id: "age-limit", label: LABELS.sectionAgeLimit },
    { id: "documents", label: LABELS.sectionDocuments },
    { id: "how-to-apply", label: LABELS.sectionHowToApply },
    { id: "fees", label: LABELS.sectionFees },
  ];
  if (guide.importantDates.length > 0)
    sections.push({ id: "dates", label: LABELS.sectionImportantDates });
  if (guide.selectionProcess.length > 0)
    sections.push({ id: "selection", label: LABELS.sectionSelection });
  if (guide.commonMistakes.length > 0)
    sections.push({ id: "mistakes", label: LABELS.sectionMistakes });
  if (guide.faqs.length > 0)
    sections.push({ id: "faq", label: LABELS.sectionFAQ });
  if (guide.officialLinks.length > 0)
    sections.push({ id: "links", label: LABELS.sectionOfficialLinks });
  return sections;
}

// ── Page ─────────────────────────────────────────────────────────────────────

export default async function GuideTemplatePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const guide = getPublishedGuide(slug);

  if (!guide) notFound();

  const categoryMeta = ALL_CATEGORIES.find((c) => c.slug === guide.category);
  const tocSections = buildToc(guide);
  const overdue = isOverdue(guide.lastVerifiedDate);

  // Related guides (published only)
  const relatedGuides = guide.relatedSlugs
    .map((s) => PUBLISHED_GUIDES.find((g) => g.slug === s))
    .filter((g): g is GuideData => g !== undefined)
    .slice(0, 3);

  // Documents for checklist (filter placeholders)
  const checklistDocs = guide.documentsRequired.filter(
    (d) => !isPlaceholder(d)
  );

  return (
    <div className="bg-gray-50 min-h-screen">
      {/* ── Header band ── */}
      <div className="border-b border-gray-200 bg-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <Breadcrumbs
            crumbs={[
              {
                label: categoryMeta?.label ?? guide.category,
                href: `/jobs-guide?category=${guide.category}`,
              },
              { label: guide.title },
            ]}
          />

          <div className="mt-4 flex flex-wrap items-center gap-2">
            {categoryMeta && (
              <span
                className={`rounded-full px-2.5 py-0.5 text-xs font-semibold text-white ${categoryMeta.color}`}
              >
                {categoryMeta.label}
              </span>
            )}
            <span className="text-xs capitalize text-gray-400">
              {guide.sector}
            </span>
          </div>

          <h1 className="mt-3 text-2xl sm:text-3xl font-bold text-gray-900 leading-tight">
            {guide.title}
          </h1>

          {/* Authorship + verification */}
          <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-gray-500">
            {!isPlaceholder(guide.author) && (
              <span>
                {LABELS.authorLabel}{" "}
                <span className="font-medium text-gray-700">{guide.author}</span>
              </span>
            )}
            {!isPlaceholder(guide.reviewer) && (
              <span>
                {LABELS.reviewerLabel}{" "}
                <span className="font-medium text-gray-700">{guide.reviewer}</span>
              </span>
            )}
            {!isPlaceholder(guide.lastVerifiedDate) && (
              <span className="flex items-center gap-1">
                <CheckCircle2 className="h-3.5 w-3.5 text-green-500" aria-hidden="true" />
                {LABELS.lastVerifiedLabel}{" "}
                <span className="font-medium text-gray-700">
                  {guide.lastVerifiedDate}
                </span>
              </span>
            )}
          </div>
        </div>
      </div>

      {/* ── Main two-column layout ── */}
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex gap-8">
          {/* ── Content ── */}
          <main
            id="main-content"
            className="min-w-0 flex-1 space-y-8"
            tabIndex={-1}
          >
            {/* Warnings */}
            {overdue && (
              <OverdueWarning lastVerifiedDate={guide.lastVerifiedDate} />
            )}
            <ScamWarning />

            {/* Overview */}
            <section
              id="overview"
              aria-labelledby="overview-heading"
              className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm"
            >
              <h2
                id="overview-heading"
                className="mb-3 text-xl font-bold text-gray-900"
              >
                {LABELS.sectionOverview}
              </h2>
              <p className="leading-relaxed text-gray-700">
                <TextField value={guide.overview} />
              </p>
            </section>

            {/* Eligibility */}
            <section
              id="eligibility"
              aria-labelledby="eligibility-heading"
              className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm"
            >
              <h2
                id="eligibility-heading"
                className="mb-3 text-xl font-bold text-gray-900"
              >
                {LABELS.sectionEligibility}
              </h2>
              <GuideList items={guide.eligibility} />
            </section>

            {/* Age limit */}
            <section
              id="age-limit"
              aria-labelledby="age-limit-heading"
              className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm"
            >
              <h2
                id="age-limit-heading"
                className="mb-3 text-xl font-bold text-gray-900"
              >
                {LABELS.sectionAgeLimit}
              </h2>
              <p className="text-gray-700">
                <TextField value={guide.ageLimit} />
              </p>
            </section>

            {/* Documents */}
            <section
              id="documents"
              aria-labelledby="documents-heading"
              className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm"
            >
              <h2
                id="documents-heading"
                className="mb-4 text-xl font-bold text-gray-900"
              >
                {LABELS.sectionDocuments}
              </h2>
              <GuideList items={guide.documentsRequired} />
              {checklistDocs.length > 0 && (
                <div className="mt-5">
                  <DocumentChecklist documents={checklistDocs} />
                </div>
              )}
            </section>

            <AdUnit />

            {/* Application steps */}
            <section
              id="how-to-apply"
              aria-labelledby="how-to-apply-heading"
              className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm"
            >
              <h2
                id="how-to-apply-heading"
                className="mb-5 text-xl font-bold text-gray-900"
              >
                {LABELS.sectionHowToApply}
              </h2>
              <ol className="space-y-5">
                {guide.applicationSteps
                  .filter(
                    (s) =>
                      !isPlaceholder(s.title) && !isPlaceholder(s.description)
                  )
                  .map((step) => (
                    <li key={step.step} className="flex gap-4">
                      <div
                        className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full bg-blue-100 text-sm font-bold text-blue-700"
                        aria-hidden="true"
                      >
                        {step.step}
                      </div>
                      <div>
                        <p className="font-medium text-gray-900">{step.title}</p>
                        <p className="mt-0.5 text-sm text-gray-600">
                          {step.description}
                        </p>
                      </div>
                    </li>
                  ))}
                {guide.applicationSteps.every(
                  (s) => isPlaceholder(s.title) || isPlaceholder(s.description)
                ) && (
                  <p className="text-xs text-amber-700 bg-amber-50 rounded px-2 py-1">
                    {LABELS.editorPlaceholderVisible}
                  </p>
                )}
              </ol>
            </section>

            {/* Fees */}
            <section
              id="fees"
              aria-labelledby="fees-heading"
              className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm"
            >
              <h2
                id="fees-heading"
                className="mb-3 text-xl font-bold text-gray-900"
              >
                {LABELS.sectionFees}
              </h2>
              <p className="text-gray-700">
                <TextField value={guide.fees} />
              </p>
            </section>

            {/* Important dates */}
            {guide.importantDates.length > 0 && (
              <section
                id="dates"
                aria-labelledby="dates-heading"
                className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm"
              >
                <h2
                  id="dates-heading"
                  className="mb-4 text-xl font-bold text-gray-900"
                >
                  {LABELS.sectionImportantDates}
                </h2>
                <div className="overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead>
                      <tr className="border-b border-gray-200 bg-gray-50">
                        <th className="py-3 px-4 text-left font-semibold text-gray-900">
                          Event
                        </th>
                        <th className="py-3 px-4 text-left font-semibold text-gray-900">
                          Date
                        </th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100">
                      {guide.importantDates.map((d, i) => (
                        <tr key={i}>
                          <td className="py-3 px-4 text-gray-700">
                            {isPlaceholder(d.event) ? (
                              <span className="text-xs text-amber-600">
                                {LABELS.editorPlaceholder}
                              </span>
                            ) : (
                              d.event
                            )}
                          </td>
                          <td className="py-3 px-4 font-medium text-gray-900">
                            {isPlaceholder(d.date) ? (
                              <span className="text-xs text-amber-600">
                                {LABELS.editorPlaceholder}
                              </span>
                            ) : (
                              d.date
                            )}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </section>
            )}

            <AdUnit />

            {/* Selection process */}
            {guide.selectionProcess.length > 0 && (
              <section
                id="selection"
                aria-labelledby="selection-heading"
                className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm"
              >
                <h2
                  id="selection-heading"
                  className="mb-3 text-xl font-bold text-gray-900"
                >
                  {LABELS.sectionSelection}
                </h2>
                <GuideList items={guide.selectionProcess} />
              </section>
            )}

            {/* Common mistakes */}
            {guide.commonMistakes.length > 0 && (
              <section
                id="mistakes"
                aria-labelledby="mistakes-heading"
                className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm"
              >
                <h2
                  id="mistakes-heading"
                  className="mb-3 text-xl font-bold text-gray-900"
                >
                  {LABELS.sectionMistakes}
                </h2>
                <ul className="space-y-2">
                  {guide.commonMistakes
                    .filter((m) => !isPlaceholder(m))
                    .map((mistake, i) => (
                      <li
                        key={i}
                        className="flex items-start gap-2 text-sm text-gray-700"
                      >
                        <AlertCircle
                          className="mt-0.5 h-4 w-4 flex-shrink-0 text-amber-500"
                          aria-hidden="true"
                        />
                        {mistake}
                      </li>
                    ))}
                </ul>
              </section>
            )}

            {/* FAQs */}
            {guide.faqs.length > 0 && (
              <section
                id="faq"
                aria-labelledby="faq-heading"
                className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm"
              >
                <h2
                  id="faq-heading"
                  className="mb-4 text-xl font-bold text-gray-900"
                >
                  {LABELS.sectionFAQ}
                </h2>
                <div className="space-y-4">
                  {guide.faqs
                    .filter(
                      (f) =>
                        !isPlaceholder(f.question) && !isPlaceholder(f.answer)
                    )
                    .map((faq, i) => (
                      <div key={i}>
                        {i > 0 && (
                          <div className="mb-4 border-t border-gray-100" />
                        )}
                        <h3 className="font-medium text-gray-900">
                          {faq.question}
                        </h3>
                        <p className="mt-1 text-sm text-gray-600">
                          {faq.answer}
                        </p>
                      </div>
                    ))}
                </div>
              </section>
            )}

            {/* Official links */}
            {guide.officialLinks.length > 0 && (
              <section
                id="links"
                aria-labelledby="links-heading"
                className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm"
              >
                <h2
                  id="links-heading"
                  className="mb-4 text-xl font-bold text-gray-900"
                >
                  {LABELS.sectionOfficialLinks}
                </h2>
                <ul className="space-y-2">
                  {guide.officialLinks
                    .filter(
                      (l) =>
                        !isPlaceholder(l.label) && !isPlaceholder(l.url)
                    )
                    .map((link, i) => (
                      <li key={i}>
                        <a
                          href={link.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 text-sm text-blue-700 hover:underline"
                        >
                          <ExternalLink
                            className="h-3.5 w-3.5"
                            aria-hidden="true"
                          />
                          {link.label}
                        </a>
                      </li>
                    ))}
                </ul>
                {/* Official source */}
                {!isPlaceholder(guide.officialSourceUrl) && (
                  <div className="mt-4 rounded-lg border border-blue-100 bg-blue-50 px-4 py-3">
                    <span className="text-xs font-semibold text-blue-700">
                      {LABELS.officialSourceLabel}:{" "}
                    </span>
                    <a
                      href={guide.officialSourceUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs text-blue-700 hover:underline break-all"
                    >
                      {guide.officialSourceUrl}
                    </a>
                  </div>
                )}
              </section>
            )}

            {/* Disclaimer */}
            <div className="rounded-xl border border-gray-200 bg-gray-50 px-5 py-4">
              <p className="text-xs font-semibold text-gray-700">
                {LABELS.disclaimerTitle}
              </p>
              <p className="mt-1 text-xs text-gray-500">
                {LABELS.disclaimerText}
              </p>
            </div>

            {/* Back link */}
            <div>
              <Link
                href="/jobs-guide"
                className="text-sm text-blue-700 hover:underline"
              >
                ← {LABELS.backToHub}
              </Link>
            </div>
          </main>

          {/* ── Sidebar ── */}
          <aside className="hidden lg:block w-56 flex-shrink-0 space-y-5">
            <div className="sticky top-20 space-y-5">
              <TableOfContents sections={tocSections} />

              {/* Related guides */}
              {relatedGuides.length > 0 && (
                <div className="rounded-xl border border-gray-200 bg-white p-4 shadow-sm">
                  <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-gray-500">
                    {LABELS.relatedGuidesLabel}
                  </p>
                  <div className="space-y-3">
                    {relatedGuides.map((g) => (
                      <GuideCard key={g.slug} guide={g} />
                    ))}
                  </div>
                </div>
              )}
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
