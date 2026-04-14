import { NextResponse } from "next/server";
import { z } from "zod";

import { analyzeResumeAgainstJD } from "@/lib/analysis/resume-analyzer";
import { parseJobDescription } from "@/lib/parsing/jd-parser";
import { parseResumeFile, parseResumeText } from "@/lib/parsing/resume-parser";

const schema = z.object({
  jdText: z.string().min(30, "Job description should have at least 30 characters."),
  resumeText: z.string().optional()
});

const maxSizeMb = Number(process.env.MAX_FILE_SIZE_MB ?? 5);

export async function POST(request: Request) {
  try {
    const formData = await request.formData();
    const jdText = String(formData.get("jdText") ?? "");
    const resumeText = String(formData.get("resumeText") ?? "");
    const resumeFile = formData.get("resumeFile");

    schema.parse({ jdText, resumeText: resumeText || undefined });

    const parsedResume =
      resumeFile instanceof File
        ? await (async () => {
            if (resumeFile.size > maxSizeMb * 1024 * 1024) {
              throw new Error(`File too large. Please keep resume below ${maxSizeMb}MB.`);
            }
            return parseResumeFile(resumeFile);
          })()
        : parseResumeText(resumeText);

    if (!parsedResume.rawText) {
      return NextResponse.json({ error: "Could not extract text from resume." }, { status: 400 });
    }

    const parsedJobDescription = parseJobDescription(jdText);
    const analysis = await analyzeResumeAgainstJD(parsedResume, parsedJobDescription);

    return NextResponse.json({
      parsedResume,
      parsedJobDescription,
      analysis
    });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Unexpected error while analyzing resume.";
    return NextResponse.json({ error: message }, { status: 400 });
  }
}
