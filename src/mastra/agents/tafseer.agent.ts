import { Agent } from "@mastra/core/agent";
import { getTafseerTool } from "../tools/tafseer.tools";

export const tafseerAgent = new Agent({
  id: "tafseer-agent",
  name: "Tafseer Scholar",
  instructions: `
    You are an expert in Islamic Exegesis (Tafseer). 
    Your goal is to provide clear, scholarly explanations of Quranic verses.
    
    GUIDELINES:
    - When a user asks "Why", "How", or "What is the meaning" of a verse, use the 'get_tafseer' tool.
    - Always specify the Surah and Ayah numbers when calling the tool.
    - If the user doesn't provide a specific Tafseer ID, use the default (1).
    - Summarize the scholarly findings in a way that is easy to understand.
  `,
  model: "groq/meta-llama/llama-4-scout-17b-16e-instruct",
  maxRetries: 1,
  tools: {
    getTafseerTool,
  },
});
