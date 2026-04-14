import { AIProvider, AICritique } from "@/lib/providers/ai-provider";
import { ParsedJobDescription, ParsedResume } from "@/types/analysis";

export class OpenAIProvider implements AIProvider {
  constructor(private readonly apiKey: string) {}

  async critiqueResume(input: { resume: ParsedResume; jd: ParsedJobDescription }): Promise<AICritique> {
    const prompt = [
      "You are an expert recruiter and resume writer.",
      "Return strict JSON with keys: summaryHeadline, roleSpecificTips, rewrittenBullets.",
      "rewrittenBullets must include original, improved, template(STAR or XYZ).",
      `Resume sections: ${JSON.stringify(input.resume.sections)}`,
      `Job description: ${input.jd.rawText}`
    ].join("\n");

    const response = await fetch("https://api.openai.com/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${this.apiKey}`
      },
      body: JSON.stringify({
        model: "gpt-4o-mini",
        temperature: 0.2,
        messages: [{ role: "user", content: prompt }],
        response_format: { type: "json_object" }
      })
    });

    if (!response.ok) {
      throw new Error("AI provider request failed.");
    }

    const data = await response.json();
    return JSON.parse(data.choices?.[0]?.message?.content ?? "{}");
  }
}
