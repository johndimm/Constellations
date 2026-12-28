/**
 * AI entry point. deepseekService handles every provider (deepseek / openai / anthropic):
 * callAltLlm reads getLlmProvider() at call time to pick the API.
 */
export * from "./aiUtils.js";
export {
  classifyStartPair,
  classifyEntity,
  fetchConnections,
  fetchPersonWorks,
  fetchConnectionPath,
  findWikipediaTitle,
  defaultStartPairResult,
} from "./deepseekService.js";
export type { LockedPair } from "./deepseekService.js";
