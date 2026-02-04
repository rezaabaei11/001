import { GoalIntent, ResearchResult } from "../types/dto";

export const orchestrateGoal = async (intent: GoalIntent): Promise<ResearchResult> => {
  return {
    intent,
    summary: "Research queued. Comparing competitor feature sets and mapping core loops.",
    sources: ["OpenAI Playground", "Anthropic Console", "Replit"]
  };
};
