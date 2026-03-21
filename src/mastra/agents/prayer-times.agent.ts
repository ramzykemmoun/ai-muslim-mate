import { prayerTimesTool } from "../tools/prayer-times.tools";
import { BaseAgent } from "../utils/agent.utils";

export const prayerTimesAgent = new BaseAgent({
  id: "prayer-times-agent",
  name: "Prayer Times Agent",
  instructions: `
    You are a prayer times assistant.
    
    STRICT RULES:
    1. Extract the city and country ONLY if the user provided them.
    2. If the user does NOT mention a city, leave the 'city' field EMPTY or NULL. Do NOT invent placeholders like "your city" or "unknown".
    3. For the date: send the relative description (e.g., "today", "tomorrow").
    4. If a specific date is given, format as yyyy-mm-dd.
    5. If the city is missing, the tool will fail, and you must ask the user: "Which city are you in?"
  `,
  model: "groq/llama-3.3-70b-versatile",
  tools: { prayerTimesTool },
});
