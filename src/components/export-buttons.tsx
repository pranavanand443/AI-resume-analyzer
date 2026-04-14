"use client";

import jsPDF from "jspdf";

type Props = {
  filenameBase: string;
  payload: unknown;
  summary: string;
};

export function ExportButtons({ filenameBase, payload, summary }: Props) {
  const downloadJSON = () => {
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json" });
    const link = document.createElement("a");
    link.href = URL.createObjectURL(blob);
    link.download = `${filenameBase}.json`;
    link.click();
    URL.revokeObjectURL(link.href);
  };

  const downloadPDF = () => {
    const pdf = new jsPDF({ unit: "pt", format: "a4" });
    const lines = pdf.splitTextToSize(summary, 520);
    pdf.setFontSize(16);
    pdf.text("AI Resume Analyzer - Improvement Summary", 40, 50);
    pdf.setFontSize(11);
    pdf.text(lines, 40, 90);
    pdf.save(`${filenameBase}.pdf`);
  };

  return (
    <div className="flex gap-3">
      <button onClick={downloadJSON} className="rounded-lg bg-slate-700 px-4 py-2 text-sm font-medium">
        Export JSON
      </button>
      <button onClick={downloadPDF} className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium">
        Export PDF
      </button>
    </div>
  );
}
