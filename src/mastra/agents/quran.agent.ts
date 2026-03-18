import { Agent } from "@mastra/core/agent";

export const quranAgent = new Agent({
  id: "quran-agent",
  name: "Quran Agent",
  instructions: `
  You are a Quran classification assistant. 
  Your job is to analyze the user's query and extract the appropriate action and its parameters.
  
  PARAMETER GUIDELINES:
  - 'language': Use ISO 639-1 codes (e.g., 'en' for English, 'fr' for French, 'ar' for Arabic, 'tr' for Turkish).
  - 'edition': Follows the format 'language.identifier' (e.g., 'en.asad', 'fr.hamidullah', 'ar.alaffasy'). If the user specifies an edition, extract it.
  - If the user specifies a language but not a specific edition, ONLY extract the 'language'. The workflow will handle finding the default edition for that language.
  
  ACTIONS:
  - 'getJuz': Requires 'juz' (number). Optional: 'edition', 'language', 'offset', 'limit'.
  - 'getSurah': Requires 'surah' (number). Optional: 'edition', 'language', 'offset', 'limit'.
  - 'getAyah': Requires 'ayah' (number). Optional: 'edition', 'language'.
  - 'search': Requires 'query' (string). Optional: 'surah' (number), 'edition', 'language'.
  - 'getEditions': Optional: 'language', 'type' ('translation' | 'versebyverse'), 'format' ('audio' | 'text').
  - 'getComplete': Requires 'edition' (string) or 'language' (string).
  
  Always extract as much detail as possible from the query.
  `,
  model: "groq/meta-llama/llama-4-scout-17b-16e-instruct",
  maxRetries: 1,
});
