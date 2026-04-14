import Link from "next/link";
import { ArrowRight, BarChart3, FileSearch2, ShieldCheck } from "lucide-react";

const highlights = [
  {
    title: "Recruiter-grade scoring",
    description: "ATS + hiring-fit analysis in seconds.",
    icon: FileSearch2
  },
  {
    title: "Clear recommendations",
    description: "Actionable, priority-based improvement plan.",
    icon: ShieldCheck
  },
  {
    title: "Premium dashboard",
    description: "Charts, rewrites, and export-ready reports.",
    icon: BarChart3
  }
];

export default function LandingPage() {
  return (
    <main className="mx-auto min-h-screen max-w-7xl px-6 py-12 md:px-10">
      <section className="glass three-d-card grid items-center gap-8 rounded-2xl p-8 lg:grid-cols-2">
        <div>
          <p className="text-sm uppercase tracking-wider text-blue-300">ResumeIQ</p>
          <h1 className="mt-3 text-4xl font-bold leading-tight md:text-5xl">Build a Resume That Gets Shortlisted</h1>
          <p className="mt-4 max-w-xl text-slate-300">Upload resume. Add JD. Get precise improvements.</p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link href="/analyze" className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-5 py-3 font-medium text-white hover:bg-blue-500">Start Analysis <ArrowRight className="h-4 w-4" /></Link>
            <Link href="/dashboard" className="rounded-xl border border-slate-500 px-5 py-3 font-medium text-slate-200 hover:bg-slate-700/40">View Dashboard</Link>
          </div>
        </div>
        <div className="rounded-2xl bg-gradient-to-br from-blue-500/20 to-violet-500/10 p-6">
          <div className="grid grid-cols-2 gap-3 text-sm">
            <div className="rounded-xl border border-slate-600/40 bg-slate-950/30 p-3">
              <p className="text-slate-400">ATS Score</p>
              <p className="mt-1 text-xl font-semibold text-blue-200">0-100</p>
            </div>
            <div className="rounded-xl border border-slate-600/40 bg-slate-950/30 p-3">
              <p className="text-slate-400">Keyword Gaps</p>
              <p className="mt-1 text-xl font-semibold text-blue-200">Prioritized</p>
            </div>
            <div className="rounded-xl border border-slate-600/40 bg-slate-950/30 p-3">
              <p className="text-slate-400">Bullet Rewrites</p>
              <p className="mt-1 text-xl font-semibold text-blue-200">STAR / XYZ</p>
            </div>
            <div className="rounded-xl border border-slate-600/40 bg-slate-950/30 p-3">
              <p className="text-slate-400">Exports</p>
              <p className="mt-1 text-xl font-semibold text-blue-200">PDF / JSON</p>
            </div>
          </div>
        </div>
      </section>

      <section className="mt-10 grid gap-4 md:grid-cols-3">
        {highlights.map((item) => {
          const Icon = item.icon;
          return (
            <article key={item.title} className="card three-d-card p-5">
              <Icon className="h-6 w-6 text-blue-300" />
              <h2 className="mt-3 font-semibold">{item.title}</h2>
              <p className="mt-2 text-sm text-slate-300">{item.description}</p>
            </article>
          );
        })}
      </section>
    </main>
  );
}
