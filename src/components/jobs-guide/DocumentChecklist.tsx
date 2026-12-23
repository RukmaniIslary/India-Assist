"use client";

import { useState } from "react";
import { CheckSquare, Square } from "lucide-react";
import { LABELS } from "@/lib/jobs-guide/labels";

interface Props {
  documents: string[];
}

/**
 * Interactive document checklist.
 * State is local — no server round-trip needed.
 * Renders a plain list on screens where JS is unavailable (progressive enhancement).
 */
export default function DocumentChecklist({ documents }: Props) {
  const [checked, setChecked] = useState<boolean[]>(
    () => new Array(documents.length).fill(false)
  );

  const toggle = (i: number) =>
    setChecked((prev) => prev.map((v, idx) => (idx === i ? !v : v)));

  const doneCount = checked.filter(Boolean).length;
  const allDone = doneCount === documents.length;

  return (
    <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
      <div className="mb-3 flex items-center justify-between">
        <div>
          <p className="text-sm font-semibold text-gray-900">
            {LABELS.checklistTitle}
          </p>
          <p className="mt-0.5 text-xs text-gray-500">
            {LABELS.checklistInstruction}
          </p>
        </div>
        <span
          className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${
            allDone
              ? "bg-green-100 text-green-800"
              : "bg-gray-100 text-gray-700"
          }`}
        >
          {doneCount} / {documents.length}
        </span>
      </div>

      {/* Progress bar */}
      <div
        role="progressbar"
        aria-valuenow={doneCount}
        aria-valuemin={0}
        aria-valuemax={documents.length}
        aria-label="Documents collected"
        className="mb-4 h-1.5 w-full overflow-hidden rounded-full bg-gray-100"
      >
        <div
          className="h-full rounded-full bg-blue-600 transition-all duration-300"
          style={{
            width: `${documents.length > 0 ? (doneCount / documents.length) * 100 : 0}%`,
          }}
        />
      </div>

      <ul className="space-y-2">
        {documents.map((doc, i) => (
          <li key={i}>
            <button
              onClick={() => toggle(i)}
              className={`flex w-full items-start gap-3 rounded-lg px-3 py-2.5 text-left text-sm transition-colors ${
                checked[i]
                  ? "bg-green-50 text-green-800"
                  : "bg-gray-50 text-gray-700 hover:bg-blue-50 hover:text-blue-800"
              }`}
              aria-pressed={checked[i]}
              aria-label={`${checked[i] ? "Unmark" : "Mark"} "${doc}" as collected`}
            >
              {checked[i] ? (
                <CheckSquare
                  className="mt-0.5 h-4 w-4 flex-shrink-0 text-green-600"
                  aria-hidden="true"
                />
              ) : (
                <Square
                  className="mt-0.5 h-4 w-4 flex-shrink-0 text-gray-400"
                  aria-hidden="true"
                />
              )}
              <span className={checked[i] ? "line-through opacity-70" : ""}>
                {doc}
              </span>
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
