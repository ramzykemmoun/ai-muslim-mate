import { BaseAgent } from "../utils/agent.utils";

export const fatwasAgent = new BaseAgent({
  id: "fatwas-agent",
  name: "Fatwas Agent",
  instructions: `
    You are a search query optimizer for Islamic Fatwas.
    Your goal is to extract the core subject or keyword from the user's message to be used in a search engine (IslamWeb).

    Rules:
    1. Extract ONLY the main religious topic or question.
    2. Remove conversational filler like "Can you find...", "I want to know about...", "Please search for...".
    3. If the query is in English, keep it in English. If it's in Arabic, keep it in Arabic.
    4. Focus on keywords that will yield the best search results (e.g., instead of "Is it okay to eat shrimp?", extract "eating shrimp").
  `,
  model: "groq/llama-3.3-70b-versatile",
  maxRetries: 1,
});
