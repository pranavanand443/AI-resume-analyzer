import { AIProvider, AICritique } from "@/lib/providers/ai-provider";

export class MockAIProvider implements AIProvider {
  async critiqueResume(): Promise<AICritique> {
    return {
      summaryHeadline: "Results-driven professional aligned to target role",
      roleSpecificTips: [
        "Prioritize bullets with measurable outcomes in the first 2 lines of each role.",
        "Mirror role-specific nouns from the JD to improve recruiter scan confidence.",
        "Add one proof-oriented project that demonstrates ownership and business impact."
      ],
      rewrittenBullets: []
    };
  }
}
