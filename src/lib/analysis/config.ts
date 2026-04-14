import { AnalyzerConfig } from "@/types/analysis";

export const DEFAULT_ANALYZER_CONFIG: AnalyzerConfig = {
  weights: {
    skillsMatch: 0.25,
    experienceRelevance: 0.2,
    keywordAlignment: 0.2,
    impactStrength: 0.15,
    atsCompatibility: 0.1,
    readability: 0.1
  },
  keywordStuffingThreshold: 0.09
};
