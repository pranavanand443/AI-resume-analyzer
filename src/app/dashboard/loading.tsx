export default function DashboardLoading() {
  return (
    <main className="mx-auto min-h-screen max-w-7xl p-6 md:p-10">
      <div className="card animate-pulse p-6">
        <div className="h-6 w-64 rounded bg-slate-700/60" />
        <div className="mt-3 h-4 w-96 rounded bg-slate-700/40" />
        <div className="mt-6 h-72 rounded bg-slate-800/60" />
      </div>
    </main>
  );
}
