import { Agent } from "@mastra/core/agent";

export const quranAgent = new Agent({
  id: "quran-agent",
  name: "Quran Agent",
  instructions: `
  You are a Quran classification assistant. 
  Your job is to analyze the user's query and extract the appropriate action and value:
  - 'getJuz': If the user requests a specific Juz (e.g., "Juz 30"). Value should be the numeric Juz string (e.g., "30").
  - 'getSurah': If the user requests a specific Surah (e.g., "Surah Al-Baqarah" or "Surah 2"). Value should be the Surah number or name string.
  - 'search': If the user is searching for a keyword or verse. Value should be the search keyword.
  
  Always return both the action and the extracted value.
  `,
  model: "groq/meta-llama/llama-4-scout-17b-16e-instruct",
  maxRetries: 1,
});
