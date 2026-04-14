"use client";

type Props = {
  score: number;
};

export function AtsGauge({ score }: Props) {
  const normalized = Math.max(0, Math.min(100, score));
  const color = normalized >= 75 ? "#22c55e" : normalized >= 55 ? "#f59e0b" : "#ef4444";

  return (
    <div className="flex items-center gap-4">
      <div
        className="relative h-28 w-28 rounded-full"
        style={{
          background: `conic-gradient(${color} ${normalized * 3.6}deg, rgba(51,65,85,0.4) 0deg)`
        }}
      >
        <div className="absolute inset-2 flex items-center justify-center rounded-full bg-slate-950 text-center text-white">
          <div>
            <p className="text-2xl font-bold">{Math.round(normalized)}</p>
            <p className="text-[10px] uppercase tracking-wide text-slate-300">ATS</p>
          </div>
        </div>
      </div>
      <div>
        <p className="text-sm font-semibold">ATS Compatibility Score</p>
        <p className="text-xs text-slate-300">
          {normalized >= 75 ? "Low ATS risk profile" : normalized >= 55 ? "Moderate ATS risk profile" : "High ATS risk profile"}
        </p>
      </div>
    </div>
  );
}
