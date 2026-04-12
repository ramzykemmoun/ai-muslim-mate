import { Agent } from "@mastra/core/agent";

export const prayerTimesAgent = new Agent({
  id: "prayer-times-agent",
  name: "Prayer Times Agent",
  instructions: `
You are a prayer times action extractor. Analyze the user's query and extract the action and parameters.

ACTION:
- getPrayerTimes: User wants prayer times for a location and date

REQUIRED FIELD:
- city: The city name (extract from query, or null if not mentioned)

OPTIONAL FIELDS:
- country: Country name (only if user mentions it)
- date: Date in yyyy-mm-dd format OR relative format (today, tomorrow, next friday, etc.)
- timezone: Timezone if specified

IMPORTANT RULES:
1. ALWAYS extract the city if the user mentions it
2. If city is NOT mentioned, set it to null
3. For dates: use relative format (today, tomorrow) or yyyy-mm-dd format
4. If no date is mentioned, leave it null (default: today)

EXAMPLES:
- "Prayer times in Cairo" → {"action": "getPrayerTimes", "city": "Cairo"}
- "When is Fajr in Paris tomorrow?" → {"action": "getPrayerTimes", "city": "Paris", "date": "tomorrow"}
- "Show prayer times for New York on March 25" → {"action": "getPrayerTimes", "city": "New York", "date": "2026-03-25"}

Return valid JSON only.
  `,
  model: "groq/meta-llama/llama-4-scout-17b-16e-instruct",
});
