// ---------------------------------------------------------------------------
// All user-facing interface strings for the Jobs Guide section.
//
// To add Hindi or regional language support, duplicate this file as
// labels.hi.ts, translate every value, then import the right file based on
// the user's locale preference.
//
// CONTENT RULE: This file contains only short UI labels (buttons, headings,
// banners). All article body content lives in guides.ts and is written by
// the editorial team.
// ---------------------------------------------------------------------------

export const LABELS = {
  // ── Hub page ────────────────────────────────────────────────────────────
  hubTitle: "How to Apply for Jobs in India",
  hubSubtitle:
    "Step-by-step guides for government and private sector jobs — application process, eligibility, documents, and exam tips.",
  hubSearchPlaceholder:
    "Search guides by exam name, sector, or qualification…",
  hubSearchClearLabel: "Clear",
  hubFilterSector: "Sector",
  hubFilterQualification: "Qualification",
  hubFilterState: "State",
  hubAllSectors: "All Sectors",
  hubGovernment: "Government",
  hubPrivate: "Private",
  hubResultsCount: (n: number) => `${n} guide${n === 1 ? "" : "s"} found`,
  hubNoResults: "No guides match your search. Try different keywords or clear the filters.",
  hubGovernmentSectionTitle: "Government Jobs",
  hubPrivateSectionTitle: "Private Sector",
  hubViewAll: "View all guides",
  hubCategoryGuides: (n: number) => `${n} guide${n === 1 ? "" : "s"}`,

  // ── Guide template ───────────────────────────────────────────────────────
  sectionOverview: "Overview",
  sectionEligibility: "Eligibility",
  sectionAgeLimit: "Age Limit",
  sectionDocuments: "Documents Required",
  sectionHowToApply: "Step-by-Step Application Process",
  sectionFees: "Application Fees",
  sectionImportantDates: "Important Dates",
  sectionSelection: "Selection Process",
  sectionMistakes: "Common Mistakes to Avoid",
  sectionFAQ: "Frequently Asked Questions",
  sectionOfficialLinks: "Official Links",

  tocLabel: "On this page",
  relatedGuidesLabel: "Related Guides",
  backToHub: "Back to Jobs Guide",
  checklistTitle: "Documents Checklist",
  checklistInstruction: "Tick off each document before submitting your application.",
  officialSourceLabel: "Official source",
  lastVerifiedLabel: "Last verified",
  authorLabel: "Written by",
  reviewerLabel: "Reviewed by",

  // ── Status / editorial labels ────────────────────────────────────────────
  statusDraft: "Draft",
  statusReview: "Under Review",
  statusPublished: "Published",

  // ── Disclaimer and warnings ──────────────────────────────────────────────
  disclaimerTitle: "Disclaimer",
  disclaimerText:
    "IndiaAssist.online is an independent information platform. This is NOT a government website. All information is provided for guidance only. Always verify details on the official government portal before applying.",

  scamWarningTitle: "Avoid Scams",
  scamWarningText:
    "No legitimate government recruitment body charges fees via private agents, WhatsApp, or unofficial websites. Always verify fee payment methods on the official website listed at the bottom of this guide. If asked to pay via UPI or cash to an agent, it is a scam.",

  overdueWarningTitle: "Information May Be Outdated",
  overdueWarningText: (days: number) =>
    `This guide was last verified ${days} day${days === 1 ? "" : "s"} ago and may need updating. Check the official source before acting on any dates, fees, or eligibility criteria.`,

  editorPlaceholder: "[EDITOR TO WRITE]",
  editorPlaceholderVisible: "⚠ Content pending — editor to complete this section.",

  // ── Accessibility ────────────────────────────────────────────────────────
  breadcrumbHome: "Home",
  breadcrumbJobsGuide: "Jobs Guide",
  skipToContent: "Skip to main content",
};
