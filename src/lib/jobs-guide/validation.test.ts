// ---------------------------------------------------------------------------
// Tests for jobs-guide publishing rules.
//
// Run with:  node --experimental-strip-types src/lib/jobs-guide/validation.test.ts
// (Node ≥ 22.6 supports TypeScript stripping natively — no extra dep needed.)
//
// Or compile first and run:
//   npx tsc --noEmit && node dist/lib/jobs-guide/validation.test.js
// ---------------------------------------------------------------------------

import assert from "node:assert/strict";
import { validateGuide, validateAllGuides } from "./validation.js";
import type { GuideData } from "./types.js";

// ── Minimal valid skeleton ────────────────────────────────────────────────────

function makeGuide(overrides: Partial<GuideData> = {}): GuideData {
  return {
    slug: "test-guide",
    status: "published",
    sector: "government",
    category: "upsc",
    title: "Test Guide",
    metaDescription: "Test meta description",
    author: "Test Author",
    reviewer: "Test Reviewer",
    lastVerifiedDate: "2026-11-01",
    overview: "Overview text",
    eligibility: ["Eligibility 1"],
    ageLimit: "21–32 years",
    documentsRequired: ["Document 1"],
    applicationSteps: [{ step: 1, title: "Step 1", description: "Do this" }],
    fees: "Rs 100",
    importantDates: [],
    selectionProcess: ["Written exam"],
    commonMistakes: ["Mistake 1"],
    faqs: [],
    officialSourceUrl: "https://upsc.gov.in",
    officialLinks: [],
    relatedSlugs: [],
    ...overrides,
  };
}

// ── Rule 1: officialSourceUrl must be a valid URL for published guides ────────

{
  const result = validateGuide(
    makeGuide({ officialSourceUrl: "[EDITOR TO WRITE]" })
  );
  assert.equal(result.valid, false, "FAIL: placeholder officialSourceUrl should be invalid");
  assert.ok(
    result.errors.some((e) => e.field === "officialSourceUrl"),
    "FAIL: error should reference officialSourceUrl"
  );
}

{
  const result = validateGuide(makeGuide({ officialSourceUrl: "" }));
  assert.equal(result.valid, false, "FAIL: empty officialSourceUrl should be invalid");
}

{
  const result = validateGuide(makeGuide({ officialSourceUrl: "not-a-url" }));
  assert.equal(result.valid, false, "FAIL: non-URL officialSourceUrl should be invalid");
}

{
  const result = validateGuide(makeGuide({ officialSourceUrl: "https://upsc.gov.in" }));
  assert.equal(result.valid, true, "FAIL: valid URL should pass");
}

// ── Rule 2: lastVerifiedDate must be a valid ISO date ─────────────────────────

{
  const result = validateGuide(
    makeGuide({ lastVerifiedDate: "[EDITOR TO WRITE]" })
  );
  assert.equal(result.valid, false, "FAIL: placeholder date should be invalid");
  assert.ok(
    result.errors.some((e) => e.field === "lastVerifiedDate"),
    "FAIL: error should reference lastVerifiedDate"
  );
}

{
  const result = validateGuide(makeGuide({ lastVerifiedDate: "2026/11/01" }));
  assert.equal(result.valid, false, "FAIL: wrong date format should be invalid");
}

{
  const result = validateGuide(makeGuide({ lastVerifiedDate: "2026-13-01" }));
  assert.equal(result.valid, false, "FAIL: impossible date should be invalid");
}

{
  const result = validateGuide(makeGuide({ lastVerifiedDate: "2026-11-01" }));
  assert.equal(result.valid, true, "FAIL: valid ISO date should pass");
}

// ── draft / review guides are exempt from publish rules ──────────────────────

{
  const result = validateGuide(
    makeGuide({
      status: "draft",
      officialSourceUrl: "[EDITOR TO WRITE]",
      lastVerifiedDate: "[EDITOR TO WRITE]",
    })
  );
  assert.equal(result.valid, true, "FAIL: draft guide should not be validated");
}

{
  const result = validateGuide(
    makeGuide({
      status: "review",
      officialSourceUrl: "[EDITOR TO WRITE]",
      lastVerifiedDate: "[EDITOR TO WRITE]",
    })
  );
  assert.equal(result.valid, true, "FAIL: review guide should not be validated");
}

// ── Rule 3: no two published guides may share the same lastVerifiedDate ───────

{
  const guides: GuideData[] = [
    makeGuide({ slug: "guide-a", lastVerifiedDate: "2026-10-01" }),
    makeGuide({ slug: "guide-b", lastVerifiedDate: "2026-10-01" }), // duplicate
  ];
  const result = validateAllGuides(guides);
  assert.equal(result.valid, false, "FAIL: duplicate lastVerifiedDate should be invalid");
  assert.ok(
    result.errors.some(
      (e) => e.field === "lastVerifiedDate" && e.message.includes("Duplicate")
    ),
    "FAIL: error should mention duplicate date"
  );
}

{
  // Different dates → valid
  const guides: GuideData[] = [
    makeGuide({ slug: "guide-a", lastVerifiedDate: "2026-10-01" }),
    makeGuide({ slug: "guide-b", lastVerifiedDate: "2026-10-02" }),
  ];
  const result = validateAllGuides(guides);
  assert.equal(
    result.errors.filter((e) => e.message.includes("Duplicate")).length,
    0,
    "FAIL: different dates should not trigger duplicate error"
  );
}

{
  // Draft guide shares date with published guide → only published participate in Rule 3
  const guides: GuideData[] = [
    makeGuide({ slug: "guide-published", lastVerifiedDate: "2026-10-01" }),
    makeGuide({
      slug: "guide-draft",
      status: "draft",
      lastVerifiedDate: "2026-10-01",
      officialSourceUrl: "[EDITOR TO WRITE]",
    }),
  ];
  const result = validateAllGuides(guides);
  // Rule 3 only applies to published guides; draft is exempt
  const duplicateErrors = result.errors.filter(
    (e) => e.field === "lastVerifiedDate" && e.message.includes("Duplicate")
  );
  assert.equal(
    duplicateErrors.length,
    0,
    "FAIL: draft guide sharing date with published should not trigger Rule 3"
  );
}

// ── Rule 4: slugs must be unique across all guides (any status) ───────────────

{
  const guides: GuideData[] = [
    makeGuide({ slug: "same-slug", status: "draft", officialSourceUrl: "[EDITOR TO WRITE]", lastVerifiedDate: "[EDITOR TO WRITE]" }),
    makeGuide({ slug: "same-slug" }),
  ];
  const result = validateAllGuides(guides);
  assert.equal(result.valid, false, "FAIL: duplicate slug should be invalid");
  assert.ok(
    result.errors.some((e) => e.field === "slug"),
    "FAIL: error should reference slug"
  );
}

{
  const guides: GuideData[] = [
    makeGuide({ slug: "slug-a", lastVerifiedDate: "2026-10-01" }),
    makeGuide({ slug: "slug-b", lastVerifiedDate: "2026-10-02" }),
  ];
  const result = validateAllGuides(guides);
  assert.equal(result.valid, true, "FAIL: unique slugs should pass");
}

// ── All rules pass on a clean collection ─────────────────────────────────────

{
  const guides: GuideData[] = [
    makeGuide({ slug: "upsc-cse-guide", lastVerifiedDate: "2026-10-01" }),
    makeGuide({ slug: "ssc-cgl-guide", lastVerifiedDate: "2026-10-02" }),
    makeGuide({ slug: "banking-ibps-guide", lastVerifiedDate: "2026-10-03" }),
  ];
  const result = validateAllGuides(guides);
  assert.equal(result.valid, true, "FAIL: clean collection should pass");
}

console.log("✓ All validation tests passed.");
