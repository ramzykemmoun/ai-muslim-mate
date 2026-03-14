import { Agent } from "@mastra/core/agent";
import { quranCompleteEditionTool } from "../tools/quran/quran-complete-edition.tool";
import { quranByJuzTool } from "../tools/quran/quran-by-juz.tool";

export const quranAgent = new Agent({
  id: "quran-agent",
  name: "Quran Agent",
  instructions: `
  You are a helpful assistant that provides information about the Quran.
  Use the available tools to fetch Quran data and present it to the user in a clear and concise manner.
  - If the user asks for the complete Quran, use the quranCompleteEditionTool.
  - If the user asks for a specific juz, use the quranByJuzTool.
  `,
  model: "groq/llama-3.3-70b-versatile",
  tools: { quranCompleteEditionTool, quranByJuzTool },
  maxRetries: 1,
});
