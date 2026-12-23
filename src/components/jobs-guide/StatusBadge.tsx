import type { GuideStatus } from "@/lib/jobs-guide/types";
import { LABELS } from "@/lib/jobs-guide/labels";

interface Props {
  status: GuideStatus;
}

const styles: Record<GuideStatus, string> = {
  draft: "bg-gray-100 text-gray-700",
  review: "bg-amber-100 text-amber-800",
  published: "bg-green-100 text-green-800",
};

const labelMap: Record<GuideStatus, string> = {
  draft: LABELS.statusDraft,
  review: LABELS.statusReview,
  published: LABELS.statusPublished,
};

export default function StatusBadge({ status }: Props) {
  return (
    <span
      className={`inline-block rounded-full px-2.5 py-0.5 text-xs font-semibold ${styles[status]}`}
    >
      {labelMap[status]}
    </span>
  );
}
