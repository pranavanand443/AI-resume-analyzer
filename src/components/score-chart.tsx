"use client";

import { Radar, RadarChart, PolarGrid, PolarAngleAxis, ResponsiveContainer } from "recharts";

type Props = {
  data: Record<string, number>;
};

export function ScoreChart({ data }: Props) {
  const chartData = Object.entries(data).map(([metric, score]) => ({ metric, score }));

  return (
    <div className="h-72 w-full">
      <ResponsiveContainer>
        <RadarChart data={chartData}>
          <PolarGrid />
          <PolarAngleAxis dataKey="metric" tick={{ fill: "#dbeafe", fontSize: 12 }} />
          <Radar dataKey="score" stroke="#60a5fa" fill="#3b82f6" fillOpacity={0.35} />
        </RadarChart>
      </ResponsiveContainer>
    </div>
  );
}
