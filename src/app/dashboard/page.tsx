"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

import { DashboardReport } from "@/components/dashboard-report";
import { loadReports } from "@/lib/utils/report-storage";
import { StoredAnalysisReport } from "@/types/analysis";

export default function DashboardPage() {
  const [reports, setReports] = useState<StoredAnalysisReport[]>([]);

  useEffect(() => {
    const loaded = loadReports();
    setReports(loaded);
  }, []);
  const latestReport = reports[0];

  return (
    <main className="mx-auto min-h-screen max-w-7xl p-6 md:p-10">
      <header className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Dashboard</h1>
          <p className="mt-2 text-sm text-slate-300">Deep analytics for your resume analyses. Reports persist until you run a new analysis.</p>
        </div>
        <Link href="/analyze" className="rounded-xl bg-blue-600 px-4 py-2 text-sm font-medium">New Analysis</Link>
      </header>

      {reports.length === 0 ? (
        <section className="card p-10 text-center">
          <h2 className="text-xl font-semibold">No reports yet</h2>
          <p className="mt-2 text-slate-300">Run your first analysis and your report will appear here.</p>
          <div className="mt-5">
            <Link href="/analyze" className="rounded-xl bg-blue-600 px-5 py-3 text-sm font-medium">Go To Analyze</Link>
          </div>
        </section>
      ) : (
        latestReport ? <DashboardReport report={latestReport} /> : null
      )}
    </main>
  );
}
