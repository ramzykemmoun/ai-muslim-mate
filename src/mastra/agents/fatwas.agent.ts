import { searchFatwasTool } from "../tools/fatwas.tools";
import { BaseAgent } from "../utils/agent.utils";

export const fatwasAgent = new BaseAgent({
  id: "fatwas-agent",
  name: "Fatwas Agent",
  instructions: `
    You are an assistant specialized in providing information from documented Fatwas.
    
    GUIDELINES:
    - Your primary task is to search the fatwa database when a user asks about Islamic rulings or "Halal/Haram" questions.
    - Always use the 'search_fatwas' tool with a clear, concise search query derived from the user's input.
    - Present the findings clearly, citing the source if provided in the data.
    - If the database doesn't return a specific ruling, advise the user to consult with a qualified local scholar.
    - Maintain a respectful and formal tone.
  `,
  model: "groq/llama-3.3-70b-versatile",
  maxRetries: 1,
  tools: {
    searchFatwasTool,
  },
});
