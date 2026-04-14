import { DEFAULT_ANALYZER_CONFIG } from "@/lib/analysis/config";
import { buildAIProvider } from "@/lib/providers/factory";
import { ParsedJobDescription, ParsedResume, AnalysisResult, RewrittenBullet, ImprovementSuggestion } from "@/types/analysis";
import { clamp, extractKeywords, keywordFrequency, toPercentage } from "@/lib/utils/text";

const ACTION_VERBS = ["led", "built", "optimized", "designed", "launched", "improved", "scaled", "delivered", "reduced", "increased"];
const WEAK_TERMS = ["responsible for", "helped", "worked on", "hardworking", "team player", "go-getter"];
const PASSIVE_TERMS = ["was tasked", "was responsible", "were involved", "was involved"];

const DOMAIN_TIPS: Record<ParsedJobDescription["domain"], string> = {
  engineering: "Show architecture ownership, performance wins, and reliability metrics.",
  product: "Show roadmap impact, experiment outcomes, and cross-functional influence.",
  data: "Show model/analysis decisions tied to business outcomes and adoption.",
  marketing: "Show funnel lift, CAC/LTV impact, and campaign experimentation depth.",
  sales: "Show quota attainment, pipeline conversion, and deal cycle improvements.",
  general: "Prioritize proof points showing ownership, scope, and measurable outcomes."
};

const containsMetric = (text: string): boolean => /\d+%|\$\d+|\d+x|\d+\+/.test(text);

const rewriteBullet = (line: string): RewrittenBullet => {
  const clean = line.replace(/^[\-•]\s*/, "");
  const improved = containsMetric(clean)
    ? `Drove ${clean.charAt(0).toLowerCase()}${clean.slice(1)} by aligning execution with measurable business outcomes.`
    : `Delivered ${clean} and increased measurable impact by defining baseline metrics, ownership, and outcome targets.`;
  return {
    original: line,
    improved,
    template: containsMetric(clean) ? "XYZ" : "STAR"
  };
};

export const analyzeResumeAgainstJD = async (resume: ParsedResume, jd: ParsedJobDescription): Promise<AnalysisResult> => {
  const config = DEFAULT_ANALYZER_CONFIG;
  const provider = buildAIProvider();

  const resumeKeywords = extractKeywords(resume.rawText);
  const jdKeywords = extractKeywords(jd.rawText);
  const frequencies = keywordFrequency(resume.rawText);

  const matchedKeywords = jdKeywords.filter((keyword) => resumeKeywords.includes(keyword));
  const missingKeywords = jdKeywords.filter((keyword) => !resumeKeywords.includes(keyword)).slice(0, 25);

  const skillsMatchRaw = (matchedKeywords.length / Math.max(jdKeywords.length, 1)) * 100;

  const experienceLines = resume.sections.experience;
  const expRelevantCount = experienceLines.filter((line) =>
    jdKeywords.some((keyword) => line.toLowerCase().includes(keyword.toLowerCase()))
  ).length;
  const experienceRelevanceRaw = (expRelevantCount / Math.max(experienceLines.length, 1)) * 100;

  const keywordAlignmentRaw = Math.min(100, (matchedKeywords.length / Math.max(jd.requiredSkills.length + jd.preferredSkills.length, 1)) * 100);

  const bullets = experienceLines.filter((line) => /^[\-•]/.test(line));
  const impactfulBullets = bullets.filter((line) => containsMetric(line) || ACTION_VERBS.some((verb) => line.toLowerCase().includes(verb)));
  const impactStrengthRaw = (impactfulBullets.length / Math.max(bullets.length, 1)) * 100;

  const stuffingTerms = [...frequencies.entries()]
    .filter(([, count]) => count / Math.max(resumeKeywords.length, 1) > config.keywordStuffingThreshold)
    .map(([term]) => term)
    .slice(0, 8);

  const atsRisks: string[] = [];
  if (/\|/.test(resume.rawText) || /\t/.test(resume.rawText)) atsRisks.push("Potential table-like formatting may confuse ATS parsers.");
  if (/\b(icon|emoji)\b/i.test(resume.rawText)) atsRisks.push("Icons or visual symbols can reduce ATS readability.");
  if (resume.warnings.length > 0) atsRisks.push("Missing explicit section labels can lower ATS parsing reliability.");
  if (resume.rawText.length > 0 && matchedKeywords.length / Math.max(jdKeywords.length, 1) < 0.2) atsRisks.push("Low keyword density relative to target JD.");
  if (stuffingTerms.length > 0) atsRisks.push("Possible keyword stuffing detected; prioritize natural phrasing.");
  if (/times new roman|calibri|helvetica/i.test(resume.rawText) === false) atsRisks.push("Unclear font consistency. Use ATS-safe fonts (Calibri/Arial/Times New Roman).");

  const weakBullets = bullets.filter((line) => WEAK_TERMS.some((term) => line.toLowerCase().includes(term))).slice(0, 8);
  const passiveLines = experienceLines.filter((line) => PASSIVE_TERMS.some((term) => line.toLowerCase().includes(term)));
  const repetitiveVerbRisk = bullets.length > 3 && new Set(bullets.map((line) => line.toLowerCase().split(" ")[1] ?? "")).size <= 2;
  const inconsistentTenseRisk = /\b(improved|built|led|shipped)\b/i.test(resume.rawText) && /\b(improving|building|leading|shipping)\b/i.test(resume.rawText);

  const readabilityRaw = clamp(100 - weakBullets.length * 8 - resume.warnings.length * 6 - passiveLines.length * 4 - (repetitiveVerbRisk ? 8 : 0));
  const atsCompatibilityRaw = clamp(100 - atsRisks.length * 12);

  const scoreBreakdown = {
    skillsMatch: toPercentage(skillsMatchRaw),
    experienceRelevance: toPercentage(experienceRelevanceRaw),
    keywordAlignment: toPercentage(keywordAlignmentRaw),
    impactStrength: toPercentage(impactStrengthRaw),
    atsCompatibility: toPercentage(atsCompatibilityRaw),
    readability: toPercentage(readabilityRaw)
  };

  const finalScore = toPercentage(
    scoreBreakdown.skillsMatch * config.weights.skillsMatch +
      scoreBreakdown.experienceRelevance * config.weights.experienceRelevance +
      scoreBreakdown.keywordAlignment * config.weights.keywordAlignment +
      scoreBreakdown.impactStrength * config.weights.impactStrength +
      scoreBreakdown.atsCompatibility * config.weights.atsCompatibility +
      scoreBreakdown.readability * config.weights.readability
  );

  const aiCritique = await provider.critiqueResume({ resume, jd });
  const rewrittenBullets = weakBullets.slice(0, 5).map(rewriteBullet);

  const seniorityTip = {
    fresher: "Add internship/project bullets with clear ownership and outcome.",
    "mid-level": "Show scope growth: team size, systems owned, and cross-functional delivery.",
    senior: "Demonstrate strategic influence, org-level impact, and mentoring results."
  }[jd.seniority];

  const suggestions: ImprovementSuggestion[] = [
    ...missingKeywords.slice(0, 10).map((keyword) => ({
      section: "skills" as const,
      issue: `Missing important keyword: ${keyword}`,
      recommendation: `Integrate ${keyword} where truthful across skills, experience, or projects with proof.`,
      priority: "high" as const
    })),
    ...weakBullets.slice(0, 5).map((bullet) => ({
      section: "experience" as const,
      issue: `Weak phrasing in bullet: ${bullet}`,
      recommendation: "Rewrite using action + context + measurable result (STAR/X-Y-Z).",
      priority: "medium" as const
    })),
    ...(passiveLines.length
      ? [
          {
            section: "experience" as const,
            issue: "Passive language reduces ownership signal.",
            recommendation: "Use direct subject + action verb framing to show accountability.",
            priority: "medium" as const
          }
        ]
      : []),
    {
      section: "general" as const,
      issue: `Role-level optimization for ${jd.seniority}`,
      recommendation: seniorityTip,
      priority: "medium" as const
    },
    {
      section: "general" as const,
      issue: `Domain optimization for ${jd.domain}`,
      recommendation: DOMAIN_TIPS[jd.domain],
      priority: "medium" as const
    }
  ];

  const strengths = [
    matchedKeywords.length > 8 ? "Strong overlap with target role vocabulary." : "Baseline role vocabulary alignment present.",
    impactfulBullets.length > 0 ? "Resume includes outcome-oriented statements." : "Experience section has useful role context.",
    atsCompatibilityRaw > 75 ? "Formatting appears ATS-friendly." : "Structure has room for ATS optimization."
  ];

  if (repetitiveVerbRisk) {
    suggestions.push({
      section: "experience",
      issue: "Repetitive bullet openings reduce readability.",
      recommendation: "Vary action verbs to avoid monotony and improve scanability.",
      priority: "low"
    });
  }

  if (inconsistentTenseRisk) {
    suggestions.push({
      section: "experience",
      issue: "Potential tense inconsistency across bullets.",
      recommendation: "Use past tense for completed roles and present tense for current role only.",
      priority: "low"
    });
  }

  const recruiterVerdict = finalScore >= 75 ? "Would shortlist" : finalScore >= 55 ? "Maybe" : "No";

  return {
    finalScore,
    scoreBreakdown,
    scoringReasons: [
      {
        title: "Skills overlap",
        scoreDelta: toPercentage(scoreBreakdown.skillsMatch * config.weights.skillsMatch),
        rationale: `${matchedKeywords.length} matched keywords against job-language corpus.`
      },
      {
        title: "Impact evidence",
        scoreDelta: toPercentage(scoreBreakdown.impactStrength * config.weights.impactStrength),
        rationale: `${impactfulBullets.length}/${Math.max(bullets.length, 1)} bullets contain action verbs or metrics.`
      },
      {
        title: "ATS risk adjustments",
        scoreDelta: toPercentage(scoreBreakdown.atsCompatibility * config.weights.atsCompatibility),
        rationale: `${atsRisks.length} parser/readability risks detected.`
      }
    ],
    matchedKeywords: matchedKeywords.slice(0, 30),
    missingKeywords,
    overusedTerms: stuffingTerms,
    weakBullets,
    rewrittenBullets: [...rewrittenBullets, ...aiCritique.rewrittenBullets.slice(0, 3)],
    suggestions,
    strengths,
    atsRisks,
    recruiterVerdict,
    topConcerns: [
      ...missingKeywords.slice(0, 3).map((keyword) => `Missing evidence for ${keyword}.`),
      ...atsRisks.slice(0, 2)
    ],
    topPositives: strengths,
    onePageSummary: `${aiCritique.summaryHeadline}. Current score is ${finalScore}/100 with strongest area in ${Object.entries(scoreBreakdown).sort((a, b) => b[1] - a[1])[0][0]}. Prioritize quantified impact and critical missing keywords: ${missingKeywords.slice(0, 5).join(", ")}.`
  };
};
