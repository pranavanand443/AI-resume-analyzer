"use client";

import { useMemo, useState } from "react";
import { ImprovementSuggestion } from "@/types/analysis";

type Props = {
  suggestions: ImprovementSuggestion[];
};

const ORDER = ["high", "medium", "low"] as const;

export function PriorityBoard({ suggestions }: Props) {
  const [selectedPriority, setSelectedPriority] = useState<"all" | "high" | "medium" | "low">("all");

  const filtered = useMemo(() => {
    const data = selectedPriority === "all" ? suggestions : suggestions.filter((item) => item.priority === selectedPriority);
    return data.sort((a, b) => ORDER.indexOf(a.priority) - ORDER.indexOf(b.priority));
  }, [selectedPriority, suggestions]);

  return (
    <div>
      <div className="mb-4 flex items-center justify-between gap-3">
        <p className="text-sm text-slate-300">Filter recommendations by urgency.</p>
        <select
          className="rounded-lg border border-slate-600 bg-slate-900 px-3 py-2 text-sm text-slate-100"
          value={selectedPriority}
          onChange={(event) => setSelectedPriority(event.target.value as "all" | "high" | "medium" | "low")}
        >
          <option value="all">All Priorities</option>
          <option value="high">High</option>
          <option value="medium">Moderate</option>
          <option value="low">Low</option>
        </select>
      </div>

      <div className="space-y-3">
        {filtered.map((item, index) => (
          <details key={`${item.section}-${item.issue}-${index}`} className="rounded-lg border border-slate-700 bg-slate-900/40 p-3" open={item.priority === "high"}>
            <summary className="cursor-pointer list-none">
              <div className="flex items-center justify-between gap-2">
                <p className="text-sm font-medium capitalize">{index + 1}. {item.section}</p>
                <span className={`rounded-full px-2 py-1 text-[10px] uppercase tracking-wide ${item.priority === "high" ? "bg-red-500/20 text-red-200" : item.priority === "medium" ? "bg-amber-500/20 text-amber-200" : "bg-emerald-500/20 text-emerald-200"}`}>{item.priority === "medium" ? "moderate" : item.priority}</span>
              </div>
              <p className="mt-1 text-sm text-slate-300">{item.issue}</p>
            </summary>
            <p className="mt-3 border-t border-slate-700 pt-3 text-sm text-blue-100">{item.recommendation}</p>
          </details>
        ))}
      </div>
    </div>
  );
}
