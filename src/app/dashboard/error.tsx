"use client";

export default function DashboardError({ reset }: { reset: () => void }) {
  return (
    <main className="mx-auto min-h-screen max-w-7xl p-6 md:p-10">
      <div className="card p-8 text-center">
        <h1 className="text-xl font-semibold">Dashboard failed to load</h1>
        <p className="mt-2 text-sm text-slate-300">Please try again. If this repeats, rerun analysis from the Analyze page.</p>
        <button onClick={reset} className="mt-4 rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium">Retry</button>
      </div>
    </main>
  );
}
