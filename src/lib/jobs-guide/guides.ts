// ---------------------------------------------------------------------------
// Jobs Guide — master data file
//
// HOW TO ADD A NEW GUIDE
// ──────────────────────
// 1. Copy one of the skeleton objects below.
// 2. Give it a unique `slug` (kebab-case, URL-safe).
// 3. Set `status: "draft"` while writing.
// 4. Fill every field. Replace "[EDITOR TO WRITE]" strings with real content.
// 5. Set `lastVerifiedDate` to today's date in YYYY-MM-DD format.
//    ⚠ This date MUST be unique — no two published guides may share the same
//      lastVerifiedDate. The build will throw if you violate this rule.
// 6. Set `officialSourceUrl` to the official government / company URL.
// 7. Set `status: "review"` and ask a reviewer to check the guide.
// 8. After approval, set `status: "published"`. The guide will appear on the
//    site and in the sitemap automatically.
//
// PUBLISH RULES (enforced at module load — see validation.ts)
// ────────────────────────────────────────────────────────────
//   • published → officialSourceUrl must be a valid https:// URL
//   • published → lastVerifiedDate must be a real YYYY-MM-DD date
//   • No two published guides may share the same lastVerifiedDate
//   • No two guides (any status) may share the same slug
//
// CONTENT RULE
// ────────────
//   Do NOT invent job openings, eligibility figures, salaries, fees,
//   dates, statistics, or author names. Leave all body text as
//   "[EDITOR TO WRITE]" until your editorial team fills it in.
// ---------------------------------------------------------------------------

import type { GuideData } from "./types";
import { assertValidGuides } from "./validation";

// ── Skeleton guide 1: Government (UPSC CSE) ──────────────────────────────────

const upscCseSkeleton: GuideData = {
  slug: "how-to-apply-upsc-civil-services",
  status: "draft", // ← change to "review" then "published" when ready
  sector: "government",
  category: "upsc",

  title: "[EDITOR TO WRITE]",
  metaDescription: "[EDITOR TO WRITE]",

  author: "[EDITOR TO WRITE]",
  reviewer: "[EDITOR TO WRITE]",

  // ⚠ Must be YYYY-MM-DD and unique across all published guides.
  //   Set to today's date when you publish. Leave as placeholder while draft.
  lastVerifiedDate: "[EDITOR TO WRITE]",

  overview: "[EDITOR TO WRITE]",

  eligibility: [
    "[EDITOR TO WRITE]",
  ],

  ageLimit: "[EDITOR TO WRITE]",

  documentsRequired: [
    "[EDITOR TO WRITE]",
  ],

  applicationSteps: [
    {
      step: 1,
      title: "[EDITOR TO WRITE]",
      description: "[EDITOR TO WRITE]",
    },
  ],

  fees: "[EDITOR TO WRITE]",

  importantDates: [
    {
      event: "[EDITOR TO WRITE]",
      date: "[EDITOR TO WRITE]",
    },
  ],

  selectionProcess: [
    "[EDITOR TO WRITE]",
  ],

  commonMistakes: [
    "[EDITOR TO WRITE]",
  ],

  faqs: [
    {
      question: "[EDITOR TO WRITE]",
      answer: "[EDITOR TO WRITE]",
    },
  ],

  // ⚠ Must be a valid URL to publish.
  officialSourceUrl: "[EDITOR TO WRITE]",

  officialLinks: [
    {
      label: "[EDITOR TO WRITE]",
      url: "[EDITOR TO WRITE]",
    },
  ],

  relatedSlugs: ["how-to-apply-private-sector-fresher"],

  qualificationRequired: "[EDITOR TO WRITE]",
  tags: ["upsc", "civil-services", "ias", "ips"],
};

// ── Skeleton guide 2: Private (Fresher jobs) ─────────────────────────────────

const privateFresherSkeleton: GuideData = {
  slug: "how-to-apply-private-sector-fresher",
  status: "draft", // ← change to "review" then "published" when ready
  sector: "private",
  category: "freshers",

  title: "[EDITOR TO WRITE]",
  metaDescription: "[EDITOR TO WRITE]",

  author: "[EDITOR TO WRITE]",
  reviewer: "[EDITOR TO WRITE]",

  // ⚠ Must be YYYY-MM-DD, unique, and different from every other published guide.
  //   The two skeleton dates below are intentionally different so editors see
  //   the pattern — replace both before publishing.
  lastVerifiedDate: "[EDITOR TO WRITE]",

  overview: "[EDITOR TO WRITE]",

  eligibility: [
    "[EDITOR TO WRITE]",
  ],

  ageLimit: "[EDITOR TO WRITE]",

  documentsRequired: [
    "[EDITOR TO WRITE]",
  ],

  applicationSteps: [
    {
      step: 1,
      title: "[EDITOR TO WRITE]",
      description: "[EDITOR TO WRITE]",
    },
  ],

  fees: "[EDITOR TO WRITE]",

  importantDates: [
    {
      event: "[EDITOR TO WRITE]",
      date: "[EDITOR TO WRITE]",
    },
  ],

  selectionProcess: [
    "[EDITOR TO WRITE]",
  ],

  commonMistakes: [
    "[EDITOR TO WRITE]",
  ],

  faqs: [
    {
      question: "[EDITOR TO WRITE]",
      answer: "[EDITOR TO WRITE]",
    },
  ],

  // ⚠ Must be a valid URL to publish.
  officialSourceUrl: "[EDITOR TO WRITE]",

  officialLinks: [
    {
      label: "[EDITOR TO WRITE]",
      url: "[EDITOR TO WRITE]",
    },
  ],

  relatedSlugs: ["how-to-apply-upsc-civil-services"],

  qualificationRequired: "[EDITOR TO WRITE]",
  tags: ["fresher", "private-sector", "job-hunt", "resume"],
};

// ── Master list ───────────────────────────────────────────────────────────────
// Add every new guide object to this array.
// Order here determines display order on the hub page.

export const ALL_GUIDES: GuideData[] = [
  upscCseSkeleton,
  privateFresherSkeleton,
  // ← Add more guides here
];

// ── Runtime validation ────────────────────────────────────────────────────────
// Throws in development, logs an error in production, if any publish rule is
// violated. This runs once when the module is first imported.

assertValidGuides(ALL_GUIDES);

// ── Derived helpers ───────────────────────────────────────────────────────────

/** All guides that are safe to show to readers. */
export const PUBLISHED_GUIDES = ALL_GUIDES.filter(
  (g) => g.status === "published"
);

/** Look up a published guide by its slug. Returns undefined if not found or not published. */
export function getPublishedGuide(slug: string): GuideData | undefined {
  return PUBLISHED_GUIDES.find((g) => g.slug === slug);
}

/** All published guides in a given category. */
export function getGuidesByCategory(
  category: GuideData["category"]
): GuideData[] {
  return PUBLISHED_GUIDES.filter((g) => g.category === category);
}

/** All published guides in a given sector. */
export function getGuidesBySector(
  sector: GuideData["sector"]
): GuideData[] {
  return PUBLISHED_GUIDES.filter((g) => g.sector === sector);
}
