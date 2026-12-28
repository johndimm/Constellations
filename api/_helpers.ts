import dotenv from "dotenv";
dotenv.config({ path: ".env.local" });

import type { VercelRequest, VercelResponse } from "@vercel/node";
import { setServerLlmOverride } from "../services/aiService.js";
import type { LlmProviderId } from "../services/aiUtils.js";
import { setServerLlmModelOverride } from "../services/aiUtils.js";

export type { VercelRequest, VercelResponse };

export function cors(req: VercelRequest, res: VercelResponse): boolean {
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "GET, POST, DELETE, OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type");
  if (req.method === "OPTIONS") {
    res.status(204).end();
    return true;
  }
  return false;
}

function serverHasCredentials(provider: string): boolean {
  switch (provider) {
    case "deepseek":
      return !!(process.env.DEEPSEEK_API_KEY);
    case "openai":
      return !!(process.env.OPENAI_API_KEY?.trim());
    case "anthropic":
      return !!(process.env.ANTHROPIC_API_KEY);
    default:
      return false;
  }
}

function firstAvailableProvider(): LlmProviderId {
  for (const p of ["deepseek", "openai", "anthropic"] as LlmProviderId[]) {
    if (serverHasCredentials(p)) return p;
  }
  return "deepseek";
}

export function applyProviderFromRequest(body: any): void {
  const requested = body?.llmProvider;
  if (requested && typeof requested === "string" && serverHasCredentials(requested)) {
    setServerLlmOverride(requested as LlmProviderId);
  } else if (requested && !serverHasCredentials(requested)) {
    setServerLlmOverride(firstAvailableProvider());
  } else {
    setServerLlmOverride(null);
  }
  // A model name only makes sense for the provider it was chosen with.
  const model = !requested || serverHasCredentials(requested) ? body?.llmModel : null;
  setServerLlmModelOverride(model && typeof model === "string" ? model : null);
}
