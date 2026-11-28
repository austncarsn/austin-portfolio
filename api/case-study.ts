/* eslint-disable @typescript-eslint/no-explicit-any, @typescript-eslint/no-unused-vars */
// Minimal Vercel-style serverless handler that uses an LLM to generate a structured case study JSON.
// Expects either: POST { slug } or POST { project: {...}, readme?: string }
// Requires OPENAI_API_KEY (and optionally OPENAI_MODEL) in env.

import { projects } from "../src/data/projects";
import { buildCaseStudyMessages } from "../src/lib/ai/caseStudyPrompt";

export default async function handler(req: any, res: any) {
  try {
    // Require a server-side API key for this endpoint to prevent public abuse.
    const serverKey = process.env.CASE_STUDY_API_KEY;
    if (!serverKey) {
      console.error("/api/case-study error: CASE_STUDY_API_KEY not configured");
      return res.status(500).json({ error: "Server misconfiguration" });
    }

    const providedKey =
      req && req.headers && (req.headers["x-case-study-key"] || req.headers["X-Case-Study-Key"]);
    if (!providedKey || providedKey !== serverKey) {
      return res.status(401).json({ error: "Unauthorized" });
    }

    if (!process.env.OPENAI_API_KEY) {
      return res.status(500).json({ error: "Missing OPENAI_API_KEY in environment" });
    }

    const method = req.method && req.method.toUpperCase();
    let slug: string | undefined;
    let project: any = undefined;

    if (method === "GET") {
      slug = (req.query && (req.query.slug as string)) || undefined;
    } else {
      const body = req.body || {};
      slug = body.slug;
      project = body.project;
      if (body.readme) {
        // log for observability but do not include client-supplied readme
        console.warn("/api/case-study: client-supplied readme ignored");
      }
    }

    // Basic validation for client-provided project objects.
    if (project) {
      const ok =
        typeof project === "object" &&
        project !== null &&
        (typeof project.slug === "string" || typeof project.title === "string");
      if (!ok)
        return res
          .status(400)
          .json({ error: "Invalid project object; expected `slug` or `title` string" });
    }

    if (!project) {
      if (!slug) {
        return res
          .status(400)
          .json({ error: "Provide either a slug query or project in POST body" });
      }

      project = projects.find((p) => p.slug === slug);
      if (!project) return res.status(404).json({ error: `Project not found: ${slug}` });
    }

    const messages = buildCaseStudyMessages(project);

    const openaiUrl = "https://api.openai.com/v1/chat/completions";
    const model = process.env.OPENAI_MODEL || "gpt-4o-mini";

    // Add a timeout to upstream requests to avoid hanging serverless executions.
    const controller = new AbortController();
    const timeoutMs = Number(process.env.CASE_STUDY_TIMEOUT_MS) || 15000;
    const timeoutId = setTimeout(() => controller.abort(), timeoutMs);

    let resp: any;
    try {
      resp = await fetch(openaiUrl, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${process.env.OPENAI_API_KEY}`,
        },
        body: JSON.stringify({ model, messages, temperature: 0.0, max_tokens: 900 }),
        signal: controller.signal,
      });
    } catch (err: any) {
      clearTimeout(timeoutId);
      if (err && err.name === "AbortError") {
        return res.status(504).json({ error: "OpenAI request timed out" });
      }
      console.error("/api/case-study fetch error", err);
      return res.status(502).json({ error: "Upstream request failed", detail: String(err) });
    } finally {
      clearTimeout(timeoutId);
    }

    if (!resp.ok) {
      const text = await resp.text().catch(() => "");
      console.error("/api/case-study upstream non-ok", resp.status, text);
      return res.status(502).json({ error: "Upstream error", status: resp.status, detail: text });
    }

    const llm = await resp.json();

    const content = llm?.choices?.[0]?.message?.content ?? llm?.choices?.[0]?.text ?? null;
    if (!content) {
      if (process.env.CASE_STUDY_DEBUG === "true")
        return res.status(502).json({ error: "No content from LLM", raw: llm });
      return res.status(502).json({ error: "No content from LLM" });
    }

    // Try to parse JSON from the assistant content. Be permissive and extract the first JSON object.
    let parsed: any = null;
    try {
      parsed = JSON.parse(content);
    } catch (e) {
      const match = content.match(/(\{[\s\S]*\})/m);
      if (match) {
        try {
          parsed = JSON.parse(match[1]);
        } catch (e2) {
          parsed = null;
        }
      }
    }

    if (!parsed) {
      if (process.env.CASE_STUDY_DEBUG === "true")
        return res.status(502).json({ error: "Could not parse JSON from LLM", raw: content, llm });
      return res.status(502).json({ error: "LLM output could not be parsed as valid JSON" });
    }

    // Production returns only the validated parsed object. Debug mode includes raw LLM output.
    if (process.env.CASE_STUDY_DEBUG === "true") {
      return res.status(200).json({ parsed, raw: content, llm });
    }

    return res.status(200).json(parsed);
  } catch (err: any) {
    console.error("/api/case-study error", err);
    return res.status(500).json({ error: String(err) });
  }
}
