"use client";

import { LABELS } from "@/lib/jobs-guide/labels";

export interface TocSection {
  id: string;
  label: string;
}

interface Props {
  sections: TocSection[];
}

/**
 * Sticky table of contents for guide pages.
 * Uses in-page anchor links — no JS scroll library needed.
 */
export default function TableOfContents({ sections }: Props) {
  if (sections.length === 0) return null;

  return (
    <nav
      aria-label={LABELS.tocLabel}
      className="rounded-xl border border-gray-200 bg-white p-4 shadow-sm"
    >
      <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-gray-500">
        {LABELS.tocLabel}
      </p>
      <ol className="space-y-1.5">
        {sections.map((s) => (
          <li key={s.id}>
            <a
              href={`#${s.id}`}
              className="block rounded-md px-2 py-1.5 text-sm text-gray-700 transition-colors hover:bg-blue-50 hover:text-blue-700"
            >
              {s.label}
            </a>
          </li>
        ))}
      </ol>
    </nav>
  );
}
