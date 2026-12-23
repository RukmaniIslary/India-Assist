import Link from "next/link";
import { ArrowRight, CalendarCheck } from "lucide-react";
import type { GuideData } from "@/lib/jobs-guide/types";
import { ALL_CATEGORIES } from "@/lib/jobs-guide/types";

interface Props {
  guide: GuideData;
}

export default function GuideCard({ guide }: Props) {
  const meta = ALL_CATEGORIES.find((c) => c.slug === guide.category);
  const color = meta?.color ?? "bg-blue-600";
  const label = meta?.label ?? guide.category;

  return (
    <Link
      href={`/jobs-guide/${guide.slug}`}
      className="group flex flex-col rounded-xl border border-gray-200 bg-white p-5 shadow-sm transition-all hover:border-blue-200 hover:shadow-md"
    >
      {/* Category pill */}
      <div className="mb-3 flex items-center gap-2">
        <span
          className={`inline-block rounded-full px-2.5 py-0.5 text-xs font-semibold text-white ${color}`}
        >
          {label}
        </span>
        <span className="text-xs capitalize text-gray-400">{guide.sector}</span>
      </div>

      {/* Title */}
      <h3 className="flex-1 text-sm font-semibold leading-snug text-gray-900 transition-colors group-hover:text-blue-700">
        {guide.title}
      </h3>

      {/* Meta row */}
      <div className="mt-3 flex items-center justify-between border-t border-gray-100 pt-3">
        {guide.lastVerifiedDate && guide.lastVerifiedDate !== "[EDITOR TO WRITE]" && (
          <span className="flex items-center gap-1 text-xs text-gray-400">
            <CalendarCheck className="h-3.5 w-3.5" aria-hidden="true" />
            {guide.lastVerifiedDate}
          </span>
        )}
        <span className="ml-auto flex items-center gap-1 text-xs font-medium text-blue-600 group-hover:underline">
          Read guide
          <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
        </span>
      </div>
    </Link>
  );
}
