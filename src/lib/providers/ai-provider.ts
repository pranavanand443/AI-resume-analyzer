import { ParsedJobDescription, ParsedResume } from "@/types/analysis";

export type AICritique = {
  summaryHeadline: string;
  roleSpecificTips: string[];
  rewrittenBullets: Array<{ original: string; improved: string; template: "STAR" | "XYZ" }>;
};

export interface AIProvider {
  critiqueResume(input: { resume: ParsedResume; jd: ParsedJobDescription }): Promise<AICritique>;
}
