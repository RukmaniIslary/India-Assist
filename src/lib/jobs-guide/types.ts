// ---------------------------------------------------------------------------
// Core types for the Jobs Guide section
// ---------------------------------------------------------------------------

/** Publishing states. Only "published" guides appear on the site. */
export type GuideStatus = "draft" | "review" | "published";

/** Top-level sector split. */
export type GuideSector = "government" | "private";

/**
 * Government sub-categories.
 * Add a new entry here to create a new filterable category — no other
 * code change is required.
 */
export type GovernmentCategory =
  | "upsc"
  | "ssc"
  | "banking"
  | "railways"
  | "defence"
  | "state-psc"
  | "teaching";

/**
 * Private sub-categories.
 * Add a new entry here to create a new filterable category — no other
 * code change is required.
 */
export type PrivateCategory =
  | "freshers"
  | "experienced"
  | "internships"
  | "remote";

export type GuideCategory = GovernmentCategory | PrivateCategory;

// ---------------------------------------------------------------------------
// Category metadata — edit this to rename, reorder, or add categories.
// ---------------------------------------------------------------------------

export interface CategoryMeta {
  slug: GuideCategory;
  sector: GuideSector;
  label: string;
  description: string;
  icon: string; // lucide icon name (string reference, resolved in components)
  color: string; // Tailwind bg class for the icon pill
}

export const GOVERNMENT_CATEGORIES: CategoryMeta[] = [
  {
    slug: "upsc",
    sector: "government",
    label: "UPSC",
    description: "IAS, IPS, IFS and other civil services examinations",
    icon: "landmark",
    color: "bg-blue-600",
  },
  {
    slug: "ssc",
    sector: "government",
    label: "SSC",
    description: "Staff Selection Commission — CGL, CHSL, MTS, CPO",
    icon: "file-badge",
    color: "bg-indigo-600",
  },
  {
    slug: "banking",
    sector: "government",
    label: "Banking",
    description: "IBPS PO/Clerk, SBI PO/Clerk, RBI, NABARD",
    icon: "building-2",
    color: "bg-green-600",
  },
  {
    slug: "railways",
    sector: "government",
    label: "Railways",
    description: "RRB NTPC, Group D, ALP, JE, RPF",
    icon: "train",
    color: "bg-orange-600",
  },
  {
    slug: "defence",
    sector: "government",
    label: "Defence",
    description: "NDA, CDS, AFCAT, Agniveer, Coast Guard",
    icon: "shield",
    color: "bg-red-700",
  },
  {
    slug: "state-psc",
    sector: "government",
    label: "State PSC",
    description: "BPSC, MPPSC, UPPSC, KPSC and other state commissions",
    icon: "map-pin",
    color: "bg-teal-600",
  },
  {
    slug: "teaching",
    sector: "government",
    label: "Teaching",
    description: "CTET, TET, KVS, NVS, university lecturer posts",
    icon: "graduation-cap",
    color: "bg-violet-600",
  },
];

export const PRIVATE_CATEGORIES: CategoryMeta[] = [
  {
    slug: "freshers",
    sector: "private",
    label: "Freshers",
    description: "Entry-level jobs for recent graduates and those under 2 years experience",
    icon: "user-plus",
    color: "bg-sky-600",
  },
  {
    slug: "experienced",
    sector: "private",
    label: "Experienced",
    description: "Mid and senior level roles across industries",
    icon: "briefcase",
    color: "bg-blue-700",
  },
  {
    slug: "internships",
    sector: "private",
    label: "Internships",
    description: "Paid and unpaid internship opportunities for students",
    icon: "clipboard-list",
    color: "bg-amber-600",
  },
  {
    slug: "remote",
    sector: "private",
    label: "Remote",
    description: "Work-from-home and hybrid job opportunities",
    icon: "laptop",
    color: "bg-emerald-600",
  },
];

export const ALL_CATEGORIES: CategoryMeta[] = [
  ...GOVERNMENT_CATEGORIES,
  ...PRIVATE_CATEGORIES,
];

// ---------------------------------------------------------------------------
// Guide data shape
// ---------------------------------------------------------------------------

export interface FaqItem {
  question: string;
  answer: string;
}

export interface ApplicationStep {
  step: number;
  title: string;
  description: string;
}

export interface ImportantDate {
  event: string;
  date: string; // ISO 8601 or "[EDITOR TO WRITE]"
}

export interface OfficialLink {
  label: string;
  url: string;
}

/**
 * Full shape of a single jobs guide.
 *
 * TEXT RULE: All free-text fields that your editorial team must fill must be
 * set to the string "[EDITOR TO WRITE]" in skeleton guides. The template
 * renders these as clearly marked placeholders and strips them from
 * published output once replaced.
 *
 * PUBLISH RULES (enforced by validateGuide):
 *   1. status === "published" requires officialSourceUrl to be a valid URL.
 *   2. status === "published" requires lastVerifiedDate to be a real ISO date.
 *   3. No two published guides may share the same lastVerifiedDate.
 */
export interface GuideData {
  // ── Identity ──────────────────────────────────────────────────────────────
  slug: string; // unique URL segment, e.g. "how-to-apply-upsc-cse"
  status: GuideStatus;
  sector: GuideSector;
  category: GuideCategory;

  // ── SEO ───────────────────────────────────────────────────────────────────
  title: string;
  metaDescription: string;
  canonicalUrl?: string; // auto-derived if omitted

  // ── Authorship ────────────────────────────────────────────────────────────
  author: string; // "[EDITOR TO WRITE]" until assigned
  reviewer: string; // "[EDITOR TO WRITE]" until assigned
  /** ISO 8601 date string — MUST be unique across all published guides. */
  lastVerifiedDate: string; // "[EDITOR TO WRITE]" until set

  // ── Content fields ────────────────────────────────────────────────────────
  overview: string;
  eligibility: string[];
  ageLimit: string;
  documentsRequired: string[];
  applicationSteps: ApplicationStep[];
  fees: string;
  importantDates: ImportantDate[];
  selectionProcess: string[];
  commonMistakes: string[];
  faqs: FaqItem[];
  officialSourceUrl: string; // must be non-empty to publish
  officialLinks: OfficialLink[];

  // ── Relations ─────────────────────────────────────────────────────────────
  relatedSlugs: string[]; // slugs of related guides

  // ── Optional flags ────────────────────────────────────────────────────────
  stateApplicable?: string; // e.g. "Maharashtra" for state-specific guides
  qualificationRequired?: string; // e.g. "Graduate", "10+2"
  tags?: string[];
}
