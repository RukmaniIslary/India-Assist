import { Clock } from "lucide-react";
import { LABELS } from "@/lib/jobs-guide/labels";
import { daysSinceVerification } from "@/lib/jobs-guide/validation";

interface Props {
  lastVerifiedDate: string;
}

export default function OverdueWarning({ lastVerifiedDate }: Props) {
  const days = daysSinceVerification(lastVerifiedDate);

  return (
    <div
      role="alert"
      className="flex gap-3 rounded-xl border border-amber-200 bg-amber-50 p-4"
    >
      <Clock
        className="mt-0.5 h-5 w-5 flex-shrink-0 text-amber-600"
        aria-hidden="true"
      />
      <div>
        <p className="text-sm font-semibold text-amber-800">
          {LABELS.overdueWarningTitle}
        </p>
        <p className="mt-0.5 text-sm text-amber-700">
          {LABELS.overdueWarningText(days)}
        </p>
      </div>
    </div>
  );
}
