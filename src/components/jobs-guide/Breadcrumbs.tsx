import Link from "next/link";
import { LABELS } from "@/lib/jobs-guide/labels";

export interface Crumb {
  label: string;
  href?: string; // omit for the current (last) crumb
}

interface Props {
  crumbs: Crumb[];
}

/**
 * Renders accessible breadcrumbs with BreadcrumbList JSON-LD structured data.
 */
export default function Breadcrumbs({ crumbs }: Props) {
  const allCrumbs: Crumb[] = [
    { label: LABELS.breadcrumbHome, href: "/" },
    { label: LABELS.breadcrumbJobsGuide, href: "/jobs-guide" },
    ...crumbs,
  ];

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: allCrumbs.map((crumb, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: crumb.label,
      item: crumb.href
        ? `https://indiaassist.online${crumb.href}`
        : undefined,
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <nav aria-label="Breadcrumb" className="text-sm text-gray-500">
        <ol className="flex flex-wrap items-center gap-1">
          {allCrumbs.map((crumb, i) => {
            const isLast = i === allCrumbs.length - 1;
            return (
              <li key={i} className="flex items-center gap-1">
                {i > 0 && (
                  <span aria-hidden="true" className="text-gray-400">
                    /
                  </span>
                )}
                {crumb.href && !isLast ? (
                  <Link
                    href={crumb.href}
                    className="hover:text-blue-700 transition-colors"
                  >
                    {crumb.label}
                  </Link>
                ) : (
                  <span
                    aria-current={isLast ? "page" : undefined}
                    className={isLast ? "font-medium text-gray-900" : ""}
                  >
                    {crumb.label}
                  </span>
                )}
              </li>
            );
          })}
        </ol>
      </nav>
    </>
  );
}
