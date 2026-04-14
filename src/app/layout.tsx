import type { Metadata } from "next";
import Link from "next/link";
import { BrainCircuit } from "lucide-react";
import { Sora } from "next/font/google";
import "./globals.css";
import { ThemeToggle } from "@/components/theme-toggle";

const sora = Sora({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-sora"
});

export const metadata: Metadata = {
  title: "ResumeIQ",
  description: "Recruiter-grade resume feedback with transparent ATS scoring"
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" data-theme="dark">
      <body className={sora.variable}>
        <div className="border-b border-slate-700/60 bg-slate-950/40 backdrop-blur">
          <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 md:px-10">
            <Link href="/" className="brand-logo inline-flex items-center gap-2 text-lg font-semibold text-blue-200">
              <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-blue-600/90 text-white shadow-md">
                <BrainCircuit className="h-4 w-4" />
              </span>
              <span>ResumeIQ</span>
            </Link>
            <div className="flex items-center gap-2 text-sm">
              <Link href="/analyze" className="rounded-lg border border-slate-600 px-3 py-1.5 text-slate-200 hover:bg-slate-700/50">Analyze Resume</Link>
              <Link href="/dashboard" className="rounded-lg border border-slate-600 px-3 py-1.5 text-slate-200 hover:bg-slate-700/50">Insights Dashboard</Link>
              <ThemeToggle />
            </div>
          </nav>
        </div>
        {children}
      </body>
    </html>
  );
}
