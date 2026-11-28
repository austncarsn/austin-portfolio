/**
 * Helper to build LLM chat messages for generating a structured case study JSON
 * from project metadata and optional README text.
 *
 * The serverless API (/api/case-study) uses this to assemble the prompt that
 * asks the LLM to return a strict JSON object (no commentary). The LLM must
 * not hallucinate beyond the provided inputs.
 */

export type ChatMessage = { role: "system" | "user"; content: string };

export function buildCaseStudyMessages(project: Record<string, unknown>, readme?: string): ChatMessage[] {
  const system = `You are a precise extractor that converts project metadata and an optional README into a single, well-formed JSON object that represents a concise case study. Output ONLY valid JSON (no extra text, no markdown). Do not hallucinate. If a field is not present in the input, use null or an empty array where appropriate.

Schema (exact keys):
{
  "slug": string,
  "title": string,
  "problem": string | null,
  "milestones": [ { "date": string | null, "title": string | null, "description": string } ],
  "metrics": [ { "label": string, "value": string } ],
  "decisions": [ { "decision": string, "rationale": string } ],
  "learnings": [ string ],
  "conclusion": string | null,
  "summary": string,            // <= 120 words
  "confidence": number,         // 0.0 - 1.0, representing how well-supported the summary is by the input
  "evidence": [ string ]        // verbatim snippets from the inputs that support claims
}

Rules:
- Use ONLY information present in the provided metadata or README.
- "evidence" must contain exact phrases or sentences taken from the inputs.
- Keep "summary" concise and factual (<=120 words).
- "confidence" should be 0.0-1.0; set lower when conclusions are inferred or inputs are sparse.
- If no README is provided, rely only on metadata and set "confidence" accordingly.
`;

  const user = `Project metadata (JSON):\n${JSON.stringify(project, null, 2)}\n\nREADME:\n${readme ?? "(none)"}\n\nProduce the JSON described above.`;

  return [
    { role: "system", content: system },
    { role: "user", content: user },
  ];
}
