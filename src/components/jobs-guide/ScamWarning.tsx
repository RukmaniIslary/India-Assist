import { AlertTriangle } from "lucide-react";
import { LABELS } from "@/lib/jobs-guide/labels";

export default function ScamWarning() {
  return (
    <div
      role="alert"
      className="flex gap-3 rounded-xl border border-red-200 bg-red-50 p-4"
    >
      <AlertTriangle
        className="mt-0.5 h-5 w-5 flex-shrink-0 text-red-600"
        aria-hidden="true"
      />
      <div>
        <p className="text-sm font-semibold text-red-800">
          {LABELS.scamWarningTitle}
        </p>
        <p className="mt-0.5 text-sm text-red-700">{LABELS.scamWarningText}</p>
      </div>
    </div>
  );
}
