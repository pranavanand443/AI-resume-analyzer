"use client";

import { AtsGauge } from "@/components/ats-gauge";
import { PriorityBoard } from "@/components/priority-board";
import { ScoreBars } from "@/components/score-bars";
import { ScoreChart } from "@/components/score-chart";
import { StoredAnalysisReport } from "@/types/analysis";

type Props = {
  report: StoredAnalysisReport;
};

export function DashboardReport({ report }: Props) {
  const { result } = report;

  return (
    <section className="mt-6 grid gap-6 xl:grid-cols-3">
      <div className="card p-5 xl:col-span-2">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-2xl font-semibold">Resume Match Score: {result.analysis.finalScore}/100</h2>
            <p className="mt-1 text-sm text-slate-300">Recruiter decision: {result.analysis.recruiterVerdict}</p>
          </div>
        </div>
        <ScoreChart data={result.analysis.scoreBreakdown} />
      </div>

      <div className="card p-5">
        <AtsGauge score={result.analysis.scoreBreakdown.atsCompatibility} />
        <h3 className="mt-4 font-semibold">One-Page Improvement Plan</h3>
        <p className="mt-2 text-sm text-slate-300">{result.analysis.onePageSummary}</p>
      </div>

      <div className="card p-5 xl:col-span-3">
        <h3 className="font-semibold">Subscore Analytics</h3>
        <ScoreBars data={result.analysis.scoreBreakdown} />
      </div>

      <div className="card p-5 xl:col-span-3">
        <h3 className="mb-2 font-semibold">What To Work On Next (Priority Order)</h3>
        <PriorityBoard suggestions={result.analysis.suggestions} />
      </div>

      <div className="card p-5 xl:col-span-3">
        <h3 className="font-semibold">Deep Analysis: Positives vs Risks</h3>
        <div className="mt-3 grid gap-4 md:grid-cols-2">
          <div>
            <p className="mb-2 text-sm font-medium text-emerald-300">Top Positives</p>
            <ul className="space-y-2 text-sm text-slate-300">{result.analysis.topPositives.map((item) => <li key={item}>- {item}</li>)}</ul>
          </div>
          <div>
            <p className="mb-2 text-sm font-medium text-red-300">Top Concerns</p>
            <ul className="space-y-2 text-sm text-slate-300">{result.analysis.topConcerns.map((item) => <li key={item}>- {item}</li>)}</ul>
          </div>
        </div>
      </div>

      <div className="card p-5 xl:col-span-3">
        <h3 className="font-semibold">Keyword Coverage</h3>
        <div className="mt-3 grid gap-4 md:grid-cols-2">
          <div>
            <p className="mb-1 text-sm text-slate-300">Matched Keywords</p>
            <div className="flex flex-wrap gap-2">
              {result.analysis.matchedKeywords.slice(0, 30).map((keyword) => (
                <span key={keyword} className="rounded-full bg-emerald-500/20 px-2 py-1 text-xs text-emerald-200">{keyword}</span>
              ))}
            </div>
          </div>
          <div>
            <p className="mb-1 text-sm text-slate-300">Missing Keywords</p>
            <div className="flex flex-wrap gap-2">
              {result.analysis.missingKeywords.slice(0, 30).map((keyword) => (
                <span key={keyword} className="rounded-full bg-red-500/20 px-2 py-1 text-xs text-red-200">{keyword}</span>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="card p-5 xl:col-span-3">
        <h3 className="mb-2 font-semibold">Suggested Bullet Rewrites</h3>
        {result.analysis.rewrittenBullets.length === 0 ? (
          <p className="text-sm text-slate-300">No weak bullets found in the current sample.</p>
        ) : (
          <div className="space-y-3">
            {result.analysis.rewrittenBullets.map((item) => (
              <div key={`${item.original}-${item.template}`} className="rounded-lg bg-slate-900/50 p-3 text-sm">
                <p className="text-slate-400">Original: {item.original}</p>
                <p className="text-blue-100">Improved: {item.improved}</p>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
