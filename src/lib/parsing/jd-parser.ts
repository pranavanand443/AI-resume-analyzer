import { ParsedJobDescription } from "@/types/analysis";
import { cleanText, splitLines } from "@/lib/utils/text";

const roleDomains: Record<ParsedJobDescription["domain"], string[]> = {
  engineering: ["engineer", "backend", "frontend", "full stack", "system design"],
  product: ["product manager", "roadmap", "stakeholder", "gtm"],
  data: ["analyst", "data science", "machine learning", "sql", "python"],
  marketing: ["campaign", "brand", "seo", "growth"],
  sales: ["pipeline", "quota", "account", "crm"],
  general: []
};

export const parseJobDescription = (rawText: string): ParsedJobDescription => {
  const normalized = cleanText(rawText);
  const lines = splitLines(rawText);

  const requiredSkills = lines.filter((line) => /required|must have|qualification/i.test(line));
  const preferredSkills = lines.filter((line) => /preferred|nice to have|bonus/i.test(line));
  const responsibilities = lines.filter((line) => /^[\-•]|responsib/i.test(line));

  const seniority: ParsedJobDescription["seniority"] = /senior|lead|staff|principal/i.test(normalized)
    ? "senior"
    : /junior|entry|fresher|intern/i.test(normalized)
      ? "fresher"
      : "mid-level";

  const domain =
    (Object.entries(roleDomains).find(([key, terms]) => key !== "general" && terms.some((term) => normalized.includes(term)))?.[0] as
      | ParsedJobDescription["domain"]
      | undefined) ?? "general";

  return {
    rawText: normalized,
    responsibilities,
    requiredSkills,
    preferredSkills,
    seniority,
    domain
  };
};
