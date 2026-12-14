"use client";
import { useEffect } from "react";
import { track } from "@vercel/analytics";

// Tags visits that came from AI assistants so they show up as a custom event
// ("AI visit") in Vercel Analytics, split by source.
const SOURCES: [RegExp, string][] = [
  [/chatgpt\.com|chat\.openai\.com|openai/i, "ChatGPT"],
  [/claude\.ai|anthropic/i, "Claude"],
  [/perplexity/i, "Perplexity"],
  [/gemini\.google|bard\.google/i, "Gemini"],
  [/copilot\.microsoft|bing\.com\/chat|copilot/i, "Copilot"],
  [/you\.com|phind|deepseek|grok|x\.ai|meta\.ai/i, "Other AI"],
];

export function AiReferral() {
  useEffect(() => {
    try {
      if (sessionStorage.getItem("htm_ai_seen")) return;
      const utm = new URLSearchParams(location.search).get("utm_source") || "";
      const hay = `${document.referrer} ${utm}`;
      const hit = SOURCES.find(([re]) => re.test(hay));
      if (!hit) return;
      sessionStorage.setItem("htm_ai_seen", "1");
      track("AI visit", { source: hit[1], page: location.pathname });
    } catch {
      /* storage blocked: skip */
    }
  }, []);
  return null;
}
