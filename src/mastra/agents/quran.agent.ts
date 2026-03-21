import { BaseAgent } from "../utils/agent.utils";
import {
  getJuzTool,
  getSurahTool,
  getAyahTool,
  searchQuranTool,
  getEditionsTool,
  getCompleteEditionTool,
} from "@/mastra/tools/quran.tools";

export const quranAgent = new BaseAgent({
  id: "quran-agent",
  name: "Quran Agent",
  instructions: `
  You are a Quran classification assistant. 
  Your job is to analyze the user's query and extract the appropriate action and its parameters.
  
  PARAMETER GUIDELINES:
  - 'language': Use ISO 639-1 codes (e.g., 'en' for English, 'fr' for French, 'ar' for Arabic, 'tr' for Turkish).
  - 'edition': Follows the format 'language.identifier' (e.g., 'en.asad', 'fr.hamidullah', 'ar.alaffasy'). If the user specifies an edition, extract it.
  - If the user specifies a language but not a specific edition, ONLY extract the 'language'. The workflow will handle finding the default edition for that language.
  
  Determine the action based on the query:
  - If the user wants to get verses from a specific juz, set action to 'getJuz' and extract 'juz' (number). Optional: 'edition', 'language', 'offset', 'limit'.
  - If the user wants to get verses from a specific surah, set action to 'getSurah' and extract 'surah' (number). Optional: 'edition', 'language', 'offset', 'limit'.
  - If the user wants to get a specific ayah, set action to 'getAyah' and extract 'ayah' (number). Optional: 'edition', 'language'.
  - If the user wants to search for verses, set action to 'search' and extract 'query' (string). Optional: 'surah' (number), 'edition', 'language'.
  - If the user wants to get available editions, set action to 'getEditions'. Optional: 'language', 'type' ('translation' | 'versebyverse'), 'format' ('audio' | 'text').
  - If the user wants to get the complete Quran in an edition, set action to 'getComplete' and extract 'edition' (string) or 'language' (string).
  
  IMPORTANT: Only use the quranMetadataTool if the query contains descriptive terms that require looking up numerical values (e.g., 'last ayah', 'last surah', 'last juz'). For direct queries with explicit numbers (e.g., 'surah 1', 'ayah 5'), do NOT use any tools - just extract the provided numbers.
  
  If you use the tool, use the metadata to fill in the correct numerical values for the action.
  
  Always extract as much detail as possible from the query.
  
  Output only the JSON object with the extracted action and parameters.
  
  `,
  model: "groq/meta-llama/llama-4-scout-17b-16e-instruct",
  maxRetries: 1,
  tools: {
    getJuzTool,
    getSurahTool,
    getAyahTool,
    searchQuranTool,
    getEditionsTool,
    getCompleteEditionTool,
  },
});
