import { z } from "zod";
import { createTool } from "@mastra/core/tools";

/**
 * AGENT WRAPPER TOOLS
 * ==================
 * These tools expose sub-agents to the main orchestrator agent.
 * Each tool encapsulates an agent's functionality in a way the orchestrator can invoke.
 */

/* ============================================================================
   QURAN AGENT TOOL
   ============================================================================
   Purpose: Classify Quran queries and extract structured action parameters.
   When to use: User asks about Quranic verses, surahs, juz, or Quran editions.
*/
export const quranAgentTool = createTool({
  id: "quran-agent-tool",
  title: "Quran Query Processor",
  description:
    "Processes Quranic queries to extract action (getSurah, getJuz, getAyah, search, getEditions, getComplete) and parameters like surah number, juz number, language, edition. Use this when the user asks about Quranic verses, surahs, or any Quran-related queries.",
  inputSchema: z.object({
    query: z.string().describe("The user's query about Quranic content"),
  }),
  outputSchema: z.object({
    action: z.enum([
      "getSurah",
      "getJuz",
      "getAyah",
      "search",
      "getEditions",
      "getComplete",
    ]),
    surah: z.number().optional().describe("Surah number (1-114)"),
    juz: z.number().optional().describe("Juz number (1-30)"),
    ayah: z.number().optional().describe("Ayah number"),
    query: z.string().optional().describe("Search query string"),
    edition: z.string().optional().describe("Quran edition (e.g., 'en.asad')"),
    language: z.string().optional().describe("ISO 639-1 language code"),
    offset: z.number().optional().describe("Pagination offset"),
    limit: z.number().optional().describe("Pagination limit"),
  }),
  execute: async ({ inputData, mastra }) => {
    const quranAgent = mastra.getAgentById("quran-agent");
    if (!quranAgent) throw new Error("Quran agent not found");

    const result = await quranAgent.generate(inputData.query, {
      structuredOutput: {
        schema: z.object({
          action: z.enum([
            "getSurah",
            "getJuz",
            "getAyah",
            "search",
            "getEditions",
            "getComplete",
          ]),
          surah: z.number().optional(),
          juz: z.number().optional(),
          ayah: z.number().optional(),
          query: z.string().optional(),
          edition: z.string().optional(),
          language: z.string().optional(),
          offset: z.number().optional(),
          limit: z.number().optional(),
        }),
      },
    });

    return result.object || { action: "getSurah" };
  },
});

/* ============================================================================
   TAFSEER AGENT TOOL
   ============================================================================
   Purpose: Extract tafseer (Islamic commentary) requests with surah/ayah numbers.
   When to use: User asks for interpretation or explanation of Quranic verses.
*/
export const tafseerAgentTool = createTool({
  id: "tafseer-agent-tool",
  title: "Tafseer Query Processor",
  description:
    "Processes tafseer (Quranic commentary) queries to extract surah, ayah, and optional tafseer ID. Use this when the user asks for interpretation, meaning, or explanation of specific Quranic verses.",
  inputSchema: z.object({
    query: z.string().describe("The user's query about Quranic interpretation"),
  }),
  outputSchema: z.object({
    action: z.enum(["getTafseer"]),
    surah: z.number().describe("Surah number (1-114)"),
    ayah: z.number().describe("Ayah number"),
    tafseerId: z
      .number()
      .optional()
      .describe("Optional tafseer source ID (defaults to 1)"),
  }),
  execute: async ({ inputData, mastra }) => {
    const tafseerAgent = mastra.getAgentById("tafseer-agent");
    if (!tafseerAgent) throw new Error("Tafseer agent not found");

    const result = await tafseerAgent.generate(inputData.query, {
      structuredOutput: {
        schema: z.object({
          action: z.enum(["getTafseer"]),
          surah: z.number(),
          ayah: z.number(),
          tafseerId: z.number().optional(),
        }),
      },
    });

    return result.object || { action: "getTafseer", surah: 1, ayah: 1 };
  },
});

/* ============================================================================
   FATWAS AGENT TOOL
   ============================================================================
   Purpose: Extract Islamic fatwa search queries.
   When to use: User asks about Islamic rulings, legal opinions, or specific Sharia questions.
*/
export const fatwasAgentTool = createTool({
  id: "fatwas-agent-tool",
  title: "Fatwa Query Optimizer",
  description:
    "Optimizes Islamic fatwa search queries by extracting the core religious topic/keyword. Strips conversational filler and preserves language. Use this when the user asks about Islamic rulings, fatwas, or specific Sharia questions.",
  inputSchema: z.object({
    query: z.string().describe("The user's question about Islamic fatwas"),
  }),
  outputSchema: z.object({
    optimizedQuery: z
      .string()
      .describe("Cleaned search query for fatwa database"),
    language: z.enum(["en", "ar"]).describe("Query language"),
    topic: z.string().optional().describe("Main religious topic"),
  }),
  execute: async ({ inputData, mastra }) => {
    const fatwasAgent = mastra.getAgentById("fatwas-agent");
    if (!fatwasAgent) throw new Error("Fatwas agent not found");

    const result = await fatwasAgent.generate(inputData.query, {
      structuredOutput: {
        schema: z.object({
          optimizedQuery: z.string(),
          language: z.enum(["en", "ar"]),
          topic: z.string().optional(),
        }),
      },
    });

    return result.object || { optimizedQuery: inputData.query, language: "en" };
  },
});

/* ============================================================================
   PRAYER TIMES AGENT TOOL
   ============================================================================
   Purpose: Extract location/timezone info for prayer time queries.
   When to use: User asks about prayer times, salah timings, or prayer schedules.
*/
export const prayerTimesAgentTool = createTool({
  id: "prayer-times-agent-tool",
  title: "Prayer Times Query Processor",
  description:
    "Processes prayer time queries to extract location information, date, and timezone details. Use this when the user asks about prayer times, salah timings, or prayer schedules for specific locations.",
  inputSchema: z.object({
    query: z.string().describe("The user's query about prayer times"),
  }),
  outputSchema: z.object({
    location: z.string().optional().describe("City or location name"),
    latitude: z.number().optional().describe("Latitude coordinate"),
    longitude: z.number().optional().describe("Longitude coordinate"),
    method: z
      .string()
      .optional()
      .describe("Calculation method (e.g., ISNA, MWL)"),
    date: z.string().optional().describe("Date in YYYY-MM-DD format"),
  }),
  execute: async ({ inputData, mastra }) => {
    const prayerTimesAgent = mastra.getAgentById("prayer-times-agent");
    if (!prayerTimesAgent) throw new Error("Prayer times agent not found");

    const result = await prayerTimesAgent.generate(inputData.query, {
      structuredOutput: {
        schema: z.object({
          location: z.string().optional(),
          latitude: z.number().optional(),
          longitude: z.number().optional(),
          method: z.string().optional(),
          date: z.string().optional(),
        }),
      },
    });

    return result.object || { location: "undefined" };
  },
});

export const agentWrapperTools = {
  quranAgentTool,
  tafseerAgentTool,
  fatwasAgentTool,
  prayerTimesAgentTool,
};
