import { StoredAnalysisReport } from "@/types/analysis";

const KEY = "ai-resume-analyzer-reports";

export const loadReports = (): StoredAnalysisReport[] => {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem(KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as StoredAnalysisReport[];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
};

export const saveReport = (report: StoredAnalysisReport): StoredAnalysisReport[] => {
  const reports = loadReports();
  const next = [report, ...reports.filter((item) => item.id !== report.id)].slice(0, 20);
  window.localStorage.setItem(KEY, JSON.stringify(next));
  return next;
};
