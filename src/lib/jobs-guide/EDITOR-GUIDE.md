# Jobs Guide — Editor Handbook

This guide explains how to add, edit, and publish a jobs guide on IndiaAssist.
No code knowledge is required beyond editing one TypeScript file.

---

## The one file you edit

```
src/lib/jobs-guide/guides.ts
```

Every guide is a TypeScript object in the `ALL_GUIDES` array in that file.
Add a new object to the array to create a new guide.

---

## Workflow: Draft → Review → Published

Each guide has a `status` field with three allowed values.

| Status | Visible on site | In sitemap |
|-----------|-----------------|------------|
| `"draft"` | No | No |
| `"review"` | No | No |
| `"published"` | Yes | Yes |

**To add a guide:**

1. Copy one of the skeleton objects at the bottom of `guides.ts`.
2. Set `status: "draft"`.
3. Fill in every field (see field reference below).
4. Replace every `"[EDITOR TO WRITE]"` with real content.
5. Change `status` to `"review"` and ask a colleague to verify.
6. After approval, change `status` to `"published"`.

The guide goes live on the next deployment.

---

## ⚠ Rules you must follow before publishing

The build will **throw an error** if any of these rules are broken
for a guide with `status: "published"`:

| Rule | What happens if you break it |
|------|-------------------------------|
| `officialSourceUrl` must be a valid `https://` URL | Build fails |
| `lastVerifiedDate` must be `YYYY-MM-DD` (e.g. `"2026-11-15"`) | Build fails |
| **Every published guide must have a different `lastVerifiedDate`** | Build fails |
| `slug` must be unique across all guides (any status) | Build fails |

---

## Field reference

```ts
{
  // ── Identity ──────────────────────────────────────────────────────────────
  slug: "how-to-apply-upsc-civil-services",
  // Unique URL segment. Use kebab-case. This becomes /jobs-guide/<slug>.
  // Once published, changing the slug breaks existing links.

  status: "draft",
  // "draft" | "review" | "published"

  sector: "government",
  // "government" | "private"

  category: "upsc",
  // Government: "upsc" | "ssc" | "banking" | "railways" |
  //             "defence" | "state-psc" | "teaching"
  // Private:    "freshers" | "experienced" | "internships" | "remote"

  // ── SEO ───────────────────────────────────────────────────────────────────
  title: "How to Apply for UPSC Civil Services Exam 2026",
  // Shown as page <title> and H1. Keep under 70 characters.

  metaDescription: "Complete guide to UPSC CSE application...",
  // Shown in Google snippets. Keep under 155 characters.

  // ── Authorship ────────────────────────────────────────────────────────────
  author: "Priya Sharma",
  reviewer: "Rajan Verma",

  lastVerifiedDate: "2026-11-15",
  // YYYY-MM-DD. Set to today when you publish.
  // ⚠ MUST be unique — no other published guide can have this date.
  // Update this date every time you re-verify the guide's content.

  // ── Content ───────────────────────────────────────────────────────────────
  overview: "The UPSC Civil Services Examination...",
  // 2–4 paragraph introduction. No invented statistics.

  eligibility: [
    "Indian citizen",
    "Graduate from a recognised university",
    // Add one string per requirement
  ],

  ageLimit: "21 to 32 years (relaxation for OBC/SC/ST as per norms)",

  documentsRequired: [
    "Aadhaar card",
    "Graduation certificate",
    // Add one string per document
  ],
  // These also power the interactive Document Checklist on the page.

  applicationSteps: [
    { step: 1, title: "Register on UPSC portal", description: "Go to upsconline.nic.in..." },
    { step: 2, title: "Fill Part I of the form", description: "Enter personal details..." },
    // step numbers must be sequential
  ],

  fees: "General / OBC: Rs 100. SC/ST/PwD/Women: Exempt.",

  importantDates: [
    { event: "Notification release", date: "2026-02-14" },
    { event: "Last date to apply", date: "2026-03-05" },
    // Use YYYY-MM-DD where known. Use plain text for approximate dates.
  ],

  selectionProcess: [
    "Preliminary exam (Objective)",
    "Mains exam (Descriptive)",
    "Personality Test (Interview)",
  ],

  commonMistakes: [
    "Submitting the form before uploading a valid photograph",
    "Missing the fee payment deadline",
  ],

  faqs: [
    { question: "How many attempts are allowed?", answer: "General category: 6 attempts..." },
  ],

  // ── Links ─────────────────────────────────────────────────────────────────
  officialSourceUrl: "https://upsc.gov.in",
  // ⚠ Required to publish. Must be a valid https:// URL.
  // This is the main government URL readers should check.

  officialLinks: [
    { label: "UPSC Official Website", url: "https://upsc.gov.in" },
    { label: "Online Application Portal", url: "https://upsconline.nic.in" },
  ],

  // ── Relations ─────────────────────────────────────────────────────────────
  relatedSlugs: ["how-to-apply-ssc-cgl"],
  // Slugs of other guides shown as "Related Guides" in the sidebar.
  // Only published guides with matching slugs will appear.

  // ── Optional ──────────────────────────────────────────────────────────────
  stateApplicable: "Maharashtra",
  // Fill only for state-specific guides.

  qualificationRequired: "Graduate",
  // e.g. "10+2", "Graduate", "Post Graduate"

  tags: ["upsc", "civil-services", "ias"],
  // Lowercase, hyphenated. Used for future filtering.
}
```

---

## Adding a new category

Categories are defined in `src/lib/jobs-guide/types.ts` in the
`GOVERNMENT_CATEGORIES` and `PRIVATE_CATEGORIES` arrays.

To add a new category (e.g. "PSU Jobs"):

1. Add `"psu"` to the `GovernmentCategory` type union in `types.ts`.
2. Add an object to `GOVERNMENT_CATEGORIES` with the slug, label,
   description, icon, and color.
3. Use `category: "psu"` on any guide that belongs there.

No other file needs to change. The hub page and filter system pick it up
automatically.

**Available icon names** (from lucide-react): `landmark`, `file-badge`,
`building-2`, `train`, `shield`, `map-pin`, `graduation-cap`, `user-plus`,
`briefcase`, `clipboard-list`, `laptop`.

To use a different icon, add it to the `ICON_MAP` in
`src/app/jobs-guide/page.tsx`.

---

## Re-verifying a guide

When official dates, fees, or eligibility change:

1. Open `guides.ts`, find the guide by slug.
2. Update the changed fields.
3. Update `lastVerifiedDate` to today's date (`YYYY-MM-DD`).
4. If the guide was already published, it stays published — no status change needed.

The overdue warning on the page disappears automatically once the date is updated.

---

## Common mistakes

| Mistake | Effect |
|---------|--------|
| Two published guides with the same `lastVerifiedDate` | Build error |
| `lastVerifiedDate` left as `"[EDITOR TO WRITE]"` on a published guide | Build error |
| `officialSourceUrl` left as `"[EDITOR TO WRITE]"` on a published guide | Build error |
| Duplicate `slug` | Build error |
| Setting `status: "published"` before writing all content | Guide goes live with placeholder banners — avoid this |

---

## Content rules (non-negotiable)

- **Do not invent** job openings, vacancies, salaries, fees, eligibility criteria,
  exam dates, or statistics. Only write what can be verified on the official portal.
- **Do not write author names** that don't exist. Use your real name.
- **Do not publish** without an `officialSourceUrl` pointing to the government body.
- Leave fields as `"[EDITOR TO WRITE]"` until you have verified information.
  Placeholder text is hidden from readers — only published content is shown.
