import { analyzeResumeAgainstJD } from "@/lib/analysis/resume-analyzer";
import { parseJobDescription } from "@/lib/parsing/jd-parser";
import { parseResumeText } from "@/lib/parsing/resume-parser";

describe("resume analyzer", () => {
  it("returns explainable score and suggestions", async () => {
    const resume = parseResumeText(`
SUMMARY
Backend engineer with 5 years experience
SKILLS
Node.js
TypeScript
AWS
EXPERIENCE
- Built API platform that improved request latency by 38%
- Responsible for debugging issues
EDUCATION
B.Tech Computer Science
`);

    const jd = parseJobDescription(`
Senior Backend Engineer
Responsibilities:
- Build scalable APIs
- Optimize performance
Required: TypeScript, Node.js, AWS, system design
Preferred: mentoring, observability
`);

    const result = await analyzeResumeAgainstJD(resume, jd);

    expect(result.finalScore).toBeGreaterThan(0);
    expect(result.scoreBreakdown.skillsMatch).toBeGreaterThan(0);
    expect(result.suggestions.length).toBeGreaterThan(0);
    expect(result.recruiterVerdict).toMatch(/Would shortlist|Maybe|No/);
  });
});
