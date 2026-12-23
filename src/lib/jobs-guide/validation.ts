// ---------------------------------------------------------------------------
// Publishing rules for Jobs Guides
//
// Rule 1 — officialSourceUrl must be a non-empty, valid URL.
// Rule 2 — lastVerifiedDate must be a real ISO 8601 date string.
// Rule 3 — No two published guides may share the same lastVerifiedDate.
// Rule 4 — slug must be unique across all guides (any status).
//
// validateGuide()   → validates a single guide in isolation (rules 1–2).
// validateAllGuides() → validates the full collection (rules 1–4).
//
// Both return ValidationResult so callers can decide whether to throw or warn.
// ---------------------------------------------------------------------------

import type { GuideData } from "./types";

export interface ValidationError {
  slug: string;
  field: string;
  message: string;
}

export interface ValidationResult {
  valid: boolean;
  errors: ValidationError[];
}

// ── Helpers ─────────────────────────────────────────────────────────────────

function isValidUrl(value: string): boolean {
  if (!value || value === "[EDITOR TO WRITE]") return false;
  try {
    const u = new URL(value);
    return u.protocol === "https:" || u.protocol === "http:";
  } catch {
    return false;
  }
}

function isValidIsoDate(value: string): boolean {
  if (!value || value === "[EDITOR TO WRITE]") return false;
  // Accept YYYY-MM-DD
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const d = new Date(value);
  return !isNaN(d.getTime());
}

// ── Single-guide validation (rules 1 & 2) ───────────────────────────────────

/**
 * Validates a single guide against publish rules.
 * Only "published" guides are subject to the strict checks — draft/review
 * guides are allowed to have placeholder values.
 */
export function validateGuide(guide: GuideData): ValidationResult {
  const errors: ValidationError[] = [];

  if (guide.status !== "published") {
    return { valid: true, errors: [] };
  }

  // Rule 1 — official source URL
  if (!isValidUrl(guide.officialSourceUrl)) {
    errors.push({
      slug: guide.slug,
      field: "officialSourceUrl",
      message: `Published guide "${guide.slug}" must have a valid officialSourceUrl (got: "${guide.officialSourceUrl}").`,
    });
  }

  // Rule 2 — last verified date
  if (!isValidIsoDate(guide.lastVerifiedDate)) {
    errors.push({
      slug: guide.slug,
      field: "lastVerifiedDate",
      message: `Published guide "${guide.slug}" must have a valid ISO date for lastVerifiedDate (got: "${guide.lastVerifiedDate}").`,
    });
  }

  return { valid: errors.length === 0, errors };
}

// ── Collection validation (rules 1–4) ────────────────────────────────────────

/**
 * Validates the entire guide collection.
 *
 * Checks each published guide individually (rules 1 & 2), then:
 *   Rule 3 — no two *published* guides may share the same lastVerifiedDate.
 *   Rule 4 — no two guides (any status) may share the same slug.
 */
export function validateAllGuides(guides: GuideData[]): ValidationResult {
  const allErrors: ValidationError[] = [];

  // Per-guide validation (rules 1 & 2)
  for (const guide of guides) {
    const result = validateGuide(guide);
    allErrors.push(...result.errors);
  }

  // Rule 3 — unique lastVerifiedDate across published guides
  const publishedGuides = guides.filter((g) => g.status === "published");
  const datesSeen = new Map<string, string>(); // date → slug

  for (const guide of publishedGuides) {
    if (!isValidIsoDate(guide.lastVerifiedDate)) continue; // already caught above

    const existing = datesSeen.get(guide.lastVerifiedDate);
    if (existing) {
      allErrors.push({
        slug: guide.slug,
        field: "lastVerifiedDate",
        message: `Duplicate lastVerifiedDate "${guide.lastVerifiedDate}" — guides "${existing}" and "${guide.slug}" share the same date. Each published guide must have a unique verification date.`,
      });
    } else {
      datesSeen.set(guide.lastVerifiedDate, guide.slug);
    }
  }

  // Rule 4 — unique slugs across all guides
  const slugsSeen = new Map<string, number>(); // slug → first occurrence index

  for (let i = 0; i < guides.length; i++) {
    const { slug } = guides[i];
    if (slugsSeen.has(slug)) {
      allErrors.push({
        slug,
        field: "slug",
        message: `Duplicate slug "${slug}" found at index ${i}. Each guide must have a unique slug.`,
      });
    } else {
      slugsSeen.set(slug, i);
    }
  }

  return { valid: allErrors.length === 0, errors: allErrors };
}

// ── Runtime guard (called from guides.ts at module load) ────────────────────

/**
 * Throws in development; logs a console error in production.
 * Call this once at the bottom of guides.ts so errors surface immediately.
 */
export function assertValidGuides(guides: GuideData[]): void {
  const result = validateAllGuides(guides);
  if (!result.valid) {
    const messages = result.errors.map((e) => `  • [${e.slug}] ${e.message}`).join("\n");
    const summary = `Jobs Guide validation failed:\n${messages}`;

    if (process.env.NODE_ENV === "development") {
      throw new Error(summary);
    } else {
      console.error(summary);
    }
  }
}

// ── Overdue check (used in template component) ───────────────────────────────

/** Returns true when a published guide has not been re-verified within 90 days. */
export function isOverdue(lastVerifiedDate: string): boolean {
  if (!isValidIsoDate(lastVerifiedDate)) return false;
  const verified = new Date(lastVerifiedDate);
  const now = new Date();
  const msPerDay = 1000 * 60 * 60 * 24;
  return (now.getTime() - verified.getTime()) / msPerDay > 90;
}

/** Returns the number of days since the last verification date. */
export function daysSinceVerification(lastVerifiedDate: string): number {
  if (!isValidIsoDate(lastVerifiedDate)) return 0;
  const verified = new Date(lastVerifiedDate);
  const now = new Date();
  const msPerDay = 1000 * 60 * 60 * 24;
  return Math.floor((now.getTime() - verified.getTime()) / msPerDay);
}
