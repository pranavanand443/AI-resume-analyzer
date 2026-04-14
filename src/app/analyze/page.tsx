"use client";

import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { useDropzone } from "react-dropzone";
import { AlertCircle, CheckCircle2, FileUp } from "lucide-react";

import { AnalyzeResponse, StoredAnalysisReport } from "@/types/analysis";
import { saveReport } from "@/lib/utils/report-storage";

type SampleJD = {
  id: string;
  title: string;
  content: string;
};

export default function AnalyzePage() {
  const router = useRouter();
  const [file, setFile] = useState<File | null>(null);
  const [resumeText, setResumeText] = useState("");
  const [jdText, setJdText] = useState("");
  const [samples, setSamples] = useState<SampleJD[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [done, setDone] = useState(false);

  useEffect(() => {
    fetch("/api/sample-jds")
      .then((res) => res.json())
      .then(setSamples)
      .catch(() => undefined);
  }, []);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop: (accepted) => setFile(accepted[0] ?? null),
    multiple: false,
    accept: {
      "application/pdf": [".pdf"],
      "application/vnd.openxmlformats-officedocument.wordprocessingml.document": [".docx"],
      "text/plain": [".txt"]
    }
  });

  const canSubmit = useMemo(() => jdText.length > 30 && (!!file || resumeText.length > 50), [jdText, file, resumeText]);

  const analyze = async () => {
    try {
      setLoading(true);
      setDone(false);
      setError(null);
      const body = new FormData();
      body.append("jdText", jdText);
      if (file) body.append("resumeFile", file);
      if (!file) body.append("resumeText", resumeText);

      const response = await fetch("/api/analyze", { method: "POST", body });
      const payload = (await response.json()) as AnalyzeResponse & { error?: string };

      if (!response.ok) throw new Error(payload.error ?? "Failed to analyze resume.");

      const report: StoredAnalysisReport = {
        id: crypto.randomUUID(),
        createdAt: new Date().toISOString(),
        resumeLabel: file?.name ?? "Pasted Resume Text",
        jdLabel: jdText.slice(0, 80),
        result: payload
      };

      saveReport(report);
      setDone(true);
      router.push("/dashboard");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Unexpected error occurred");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="mx-auto min-h-screen max-w-7xl p-6 md:p-10">
      <header className="mb-8">
        <h1 className="text-3xl font-bold tracking-tight">Analyze Resume</h1>
        <p className="mt-2 text-sm text-slate-300">Upload your resume and job description to generate a deep report in the dashboard.</p>
      </header>

      <section className="grid gap-6 lg:grid-cols-2">
        <div className="card p-5">
          <h2 className="mb-3 text-lg font-semibold">Resume Upload</h2>
          <div {...getRootProps()} className={`rounded-xl border border-dashed p-8 text-center transition ${isDragActive ? "border-blue-400 bg-blue-500/10" : "border-slate-500/50"}`}>
            <input {...getInputProps()} />
            <FileUp className="mx-auto mb-2 h-8 w-8 text-blue-300" />
            <p className="text-sm text-slate-300">Drag and drop PDF/DOCX/TXT, or click to browse.</p>
            <p className="mt-2 text-xs text-slate-400">{file ? `Selected: ${file.name}` : "No file selected"}</p>
          </div>
          <p className="my-3 text-center text-xs text-slate-400">or paste resume text</p>
          <textarea
            className="h-40 w-full rounded-xl border border-slate-600 bg-slate-950/40 p-3 text-sm"
            placeholder="Paste resume text here if you do not upload a file"
            value={resumeText}
            onChange={(event) => setResumeText(event.target.value)}
          />
        </div>

        <div className="card p-5">
          <h2 className="mb-3 text-lg font-semibold">Job Description</h2>
          <div className="mb-3 flex flex-wrap gap-2">
            {samples.map((sample) => (
              <button
                key={sample.id}
                className="rounded-full border border-slate-500 px-3 py-1 text-xs capitalize hover:bg-slate-700"
                onClick={() => setJdText(sample.content)}
              >
                {sample.title}
              </button>
            ))}
          </div>
          <textarea
            className="h-60 w-full rounded-xl border border-slate-600 bg-slate-950/40 p-3 text-sm"
            placeholder="Paste target job description"
            value={jdText}
            onChange={(event) => setJdText(event.target.value)}
          />
        </div>
      </section>

      <div className="mt-6 flex items-center gap-3">
        <button className="rounded-xl bg-blue-600 px-6 py-3 font-semibold disabled:opacity-40" onClick={analyze} disabled={!canSubmit || loading}>
          {loading ? "Analyzing..." : "Analyze And Save Report"}
        </button>
        {done ? <span className="inline-flex items-center gap-1 text-green-300"><CheckCircle2 className="h-4 w-4" />Report saved to dashboard</span> : null}
        {error ? <span className="inline-flex items-center gap-1 text-red-300"><AlertCircle className="h-4 w-4" />{error}</span> : null}
      </div>
    </main>
  );
}
