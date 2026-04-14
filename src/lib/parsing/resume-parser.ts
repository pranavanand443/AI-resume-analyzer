import mammoth from "mammoth";
import pdf from "pdf-parse";

import { ParsedResume, ResumeSections } from "@/types/analysis";
import { cleanText, splitLines } from "@/lib/utils/text";

const sectionHeadings: Record<keyof ResumeSections, RegExp[]> = {
  summary: [/^summary$/i, /^profile$/i, /^professional summary$/i],
  skills: [/^skills$/i, /^technical skills$/i, /^core skills$/i],
  experience: [/^experience$/i, /^work experience$/i, /^professional experience$/i],
  education: [/^education$/i, /^academic background$/i],
  projects: [/^projects$/i, /^key projects$/i],
  certifications: [/^certifications?$/i, /^licenses?$/i]
};

export const parseResumeFile = async (file: File): Promise<ParsedResume> => {
  const extension = file.name.split(".").pop()?.toLowerCase();
  const arrayBuffer = await file.arrayBuffer();
  const buffer = Buffer.from(arrayBuffer);

  let rawText = "";
  if (extension === "pdf") {
    rawText = (await pdf(buffer)).text;
  } else if (extension === "docx") {
    rawText = (await mammoth.extractRawText({ buffer })).value;
  } else if (extension === "txt") {
    rawText = buffer.toString("utf-8");
  } else {
    throw new Error("Unsupported file format. Please upload PDF, DOCX, or TXT.");
  }

  return parseResumeText(rawText);
};

export const parseResumeText = (rawText: string): ParsedResume => {
  const normalized = cleanText(rawText);
  const lines = splitLines(rawText);
  const sections: ResumeSections = {
    summary: "",
    skills: [],
    experience: [],
    education: [],
    projects: [],
    certifications: []
  };

  let currentSection: keyof ResumeSections | null = null;

  for (const line of lines) {
    const matchedSection = (Object.keys(sectionHeadings) as (keyof ResumeSections)[]).find((key) =>
      sectionHeadings[key].some((pattern) => pattern.test(line.replace(/[:\-]/g, "").trim()))
    );

    if (matchedSection) {
      currentSection = matchedSection;
      continue;
    }

    if (!currentSection) {
      sections.summary += `${line} `;
      continue;
    }

    if (currentSection === "summary") {
      sections.summary += `${line} `;
    } else {
      sections[currentSection].push(line);
    }
  }

  const warnings: string[] = [];
  for (const [name, value] of Object.entries(sections)) {
    if ((Array.isArray(value) && value.length === 0) || (!Array.isArray(value) && value.trim() === "")) {
      warnings.push(`Could not confidently parse ${name}. Consider adding explicit section labels.`);
    }
  }

  return {
    rawText: normalized,
    sections: {
      ...sections,
      summary: cleanText(sections.summary)
    },
    warnings
  };
};
