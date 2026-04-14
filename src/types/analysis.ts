export type ResumeSections = {
  summary: string;
  skills: string[];
  experience: string[];
  education: string[];
  projects: string[];
  certifications: string[];
};

export type ParsedResume = {
  rawText: string;
  sections: ResumeSections;
  warnings: string[];
};

export type ParsedJobDescription = {
  rawText: string;
  responsibilities: string[];
  requiredSkills: string[];
  preferredSkills: string[];
  seniority: "fresher" | "mid-level" | "senior";
  domain: "engineering" | "product" | "data" | "marketing" | "sales" | "general";
};

export type ScoreBreakdown = {
  skillsMatch: number;
  experienceRelevance: number;
  keywordAlignment: number;
  impactStrength: number;
  atsCompatibility: number;
  readability: number;
};

export type AnalyzerConfig = {
  weights: ScoreBreakdown;
  keywordStuffingThreshold: number;
};

export type ScoredReason = {
  title: string;
  scoreDelta: number;
  rationale: string;
};

export type RecruiterVerdict = "Would shortlist" | "Maybe" | "No";

export type ImprovementSuggestion = {
  section: keyof ResumeSections | "general";
  issue: string;
  recommendation: string;
  priority: "high" | "medium" | "low";
};

export type RewrittenBullet = {
  original: string;
  improved: string;
  template: "STAR" | "XYZ";
};

export type AnalysisResult = {
  finalScore: number;
  scoreBreakdown: ScoreBreakdown;
  scoringReasons: ScoredReason[];
  matchedKeywords: string[];
  missingKeywords: string[];
  overusedTerms: string[];
  weakBullets: string[];
  rewrittenBullets: RewrittenBullet[];
  suggestions: ImprovementSuggestion[];
  strengths: string[];
  atsRisks: string[];
  recruiterVerdict: RecruiterVerdict;
  topConcerns: string[];
  topPositives: string[];
  onePageSummary: string;
};

export type AnalyzeResponse = {
  parsedResume: ParsedResume;
  parsedJobDescription: ParsedJobDescription;
  analysis: AnalysisResult;
};

export type StoredAnalysisReport = {
  id: string;
  createdAt: string;
  resumeLabel: string;
  jdLabel: string;
  result: AnalyzeResponse;
};
