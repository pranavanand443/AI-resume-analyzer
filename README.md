# AI Resume Analyzer

A production-ready, explainable AI Resume Analyzer built with Next.js + TypeScript + Tailwind. It parses resumes (PDF/DOCX/TXT), compares against a target job description, computes transparent ATS-oriented scores, and provides recruiter-style feedback with actionable rewrites.

## Why this architecture

- **Next.js full-stack app** keeps frontend and backend in one deployable unit.
- **Hybrid analysis engine** combines deterministic scoring (trust + explainability) with pluggable AI critique.
- **Provider abstraction** supports no-key fallback (`MockAIProvider`) and easy future LLM provider upgrades.
- **Modular core logic** (`parsing`, `analysis`, `providers`, `types`) enables clean maintenance and testing.

## Features

- Resume upload: PDF / DOCX / TXT + fallback pasted text.
- Job description input: paste text or pick built-in sample JDs.
- Parsed resume sections: summary, skills, experience, education, projects, certifications.
- JD intelligence extraction: responsibilities, required skills, preferred skills, seniority, domain.
- Explainable weighted score (0-100) with configurable weights.
- Subscores:
  - Skills match
  - Experience relevance
  - Keyword alignment
  - Impact strength
  - ATS compatibility
  - Formatting/readability
- ATS risk checks:
  - table-like formatting
  - icon/symbol risks
  - missing section labels
  - keyword stuffing signal
- Smart suggestions:
  - missing keyword priorities
  - weak bullet detection
  - rewritten bullets (STAR/X-Y-Z style)
  - role-level improvements by seniority
- Recruiter view:
  - verdict: `Would shortlist` / `Maybe` / `No`
  - top positives and concerns
- Export:
  - JSON report
  - one-page PDF summary

## Folder structure

```text
ai-resume-analyzer/
  src/
    app/
      api/
        analyze/route.ts
        sample-jds/route.ts
      globals.css
      layout.tsx
      page.tsx
    components/
      export-buttons.tsx
      score-chart.tsx
    lib/
      analysis/
        config.ts
        resume-analyzer.ts
      parsing/
        jd-parser.ts
        resume-parser.ts
      providers/
        ai-provider.ts
        factory.ts
        mock-provider.ts
        openai-provider.ts
      utils/
        text.ts
    types/
      analysis.ts
  public/
    samples/
      jds/
        senior-backend-engineer.txt
        product-manager-growth.txt
      resumes/
        sample-resume.txt
  tests/
    analysis.test.ts
  .env.example
  README.md
  package.json
  tsconfig.json
  vitest.config.ts
```

## Setup

1. Install Node.js 20+.
2. Install dependencies:

```bash
npm install
```

3. Create env file:

```bash
cp .env.example .env.local
```

4. Run dev server:

```bash
npm run dev
```

Open `http://localhost:3000`.

## Optional LLM provider setup

By default, app uses mock provider fallback (works without API key):

```env
AI_PROVIDER=mock
```

To use OpenAI provider:

```env
AI_PROVIDER=openai
OPENAI_API_KEY=your_key_here
```

## Test & quality commands

```bash
npm run lint
npm run test
npm run build
```

## Scoring logic

Weights are configurable in `src/lib/analysis/config.ts`.

Final score formula:

```text
final =
  skillsMatch * 0.25 +
  experienceRelevance * 0.20 +
  keywordAlignment * 0.20 +
  impactStrength * 0.15 +
  atsCompatibility * 0.10 +
  readability * 0.10
```

Design choices:
- Penalizes keyword stuffing and ATS parsing risks.
- Rewards measurable outcomes, role alignment, and strong action language.
- Exposes reasoning via score contributors and concerns.

## Security & robustness

- File type and size validation.
- Input schema validation via Zod.
- Graceful parsing failures with user-facing errors.
- Non-crashing fallback mode when no AI key is available.

## Future improvements

- Add OCR fallback for scanned PDFs.
- Add richer grammar checking and tense consistency module.
- Add stronger section parser using layout-aware document models.
- Expand role/domain taxonomies and confidence scoring.
- Support signed report links and team collaboration mode.

