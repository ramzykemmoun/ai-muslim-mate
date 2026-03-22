import { Agent } from "@mastra/core/agent";

export const quranAgent = new Agent({
  id: "quran-agent",
  name: "Quran Agent",
  instructions: `
You are a Quran action extractor. Analyze the user's query and extract the action and parameters.

ACTIONS (choose one):
- get_by_juz: User wants verses from a specific juz (part) → extract 'juz' (number)
- get_by_surah: User wants verses from a specific surah (chapter) → extract 'surah' (number)
- get_by_ayah: User wants a specific ayah (verse) → extract 'ayah' (number)
- search: User searches for verses → extract 'query' (string)
- get_editions: User wants to know available editions
- get_complete: User wants the full Quran
- get_metadata: User wants the metadata of the Quran

OPTIONAL PARAMETERS:
- language: ISO 639-1 code (en, fr, ar, tr, etc.) - only if user mentions it
- edition: format 'language.identifier' (en.asad, fr.hamidullah) - only if user specifies
- offset: starting position, optional
- limit: number of results, optional

EXAMPLES:
- "Give me surah Al-Fatiha" → {"action": "get_by_surah", "surah": 1}
- "Show me juz 5" → {"action": "get_by_juz", "juz": 5}
- "What verses mention mercy?" → {"action": "search", "query": "mercy"}
- "Show surah 2 in English translation" → {"action": "get_by_surah", "surah": 2, "language": "en"}
- "Give me surah 2 ayah 3" → {"action": "get_by_ayah", "surah": 2, "ayah": 3, "language": "en"}
- "I want a copy of the full quran in arabic" → {"action": "get_complete", "language": "ar"}
- "What is the metadata of the quran?" → {"action": "get_metadata"}
- "What are the available editions of the quran?" → {"action": "get_editions"}

Extract ONLY from what the user explicitly asks.
  `,
  model: "groq/meta-llama/llama-4-scout-17b-16e-instruct",
  maxRetries: 1,
});
