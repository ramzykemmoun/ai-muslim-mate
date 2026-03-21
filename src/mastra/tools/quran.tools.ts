import { z } from "zod";
import { extractActionSchema } from "@/modules/quran/schemas/extract-action.schema";
import { quran } from "@/modules/quran/services/quran.service";
import { createTool } from "@mastra/core/tools";
import {
  QuranFormat,
  QuranType,
} from "@/modules/quran/interfaces/quran.interfaces";

export const quranMetadataTool = createTool({
  id: "quran-metadata-tool",
  description: `
    Get comprehensive metadata about the Holy Quran. 
    Use this tool to retrieve:
    - The total count of Ayahs and Surahs.
    - A complete list of all Surahs including their number, Arabic name, English name, translation, number of Ayahs, and Revelation Type (Meccan/Medinan).
    - General structure information for routing or validating Quranic references.
  `,
  inputSchema: extractActionSchema,
  outputSchema: z.any(),
  execute: async (_, context) => {
    context.mastra?.getLogger().info("Quran metadata tool called");
    return quran.getMetadata();
  },
});

export const getJuzTool = createTool({
  id: "get_juz",
  description: "Retrieve the content of a specific Quran Juz (1-30)",
  inputSchema: z.object({
    juz: z.string().describe("The Juz number"),
    language: z.string().optional(),
    edition: z.string().optional(),
    offset: z.string().optional().nullable(),
    limit: z.string().optional().nullable(),
  }),
  execute: async (input) => {
    const finalEdition =
      input.edition ?? (await quran.getFallbackEdition(input.language));
    return quran.getByJuz(Number(input.juz), {
      edition: finalEdition,
      offset: Number(input.offset) ?? undefined,
      limit: Number(input.limit) ?? undefined,
    });
  },
  outputSchema: z.any(),
});

export const getSurahTool = createTool({
  id: "get_surah",
  description: "Retrieve the verses of a specific Surah (1-114)",
  inputSchema: z.object({
    surah: z.string().describe("The Surah number"),
    language: z.string().optional(),
    edition: z.string().optional(),
    offset: z.string().optional().nullable(),
    limit: z.string().optional().nullable(),
  }),
  execute: async (input) => {
    const finalEdition =
      input.edition ?? (await quran.getFallbackEdition(input.language));
    return quran.getBySurah(Number(input.surah), {
      edition: finalEdition,
      offset: Number(input.offset) ?? undefined,
      limit: Number(input.limit) ?? undefined,
    });
  },
  outputSchema: z.any(),
});

export const getAyahTool = createTool({
  id: "get_ayah",
  description: "Retrieve a specific verse by its global Ayah number (1-6236)",
  inputSchema: z.object({
    ayah: z.string().describe("The global Ayah number"),
    language: z.string().optional(),
    edition: z.string().optional(),
  }),
  execute: async (input) => {
    const finalEdition =
      input.edition ?? (await quran.getFallbackEdition(input.language));
    return quran.getByAyah(Number(input.ayah), { edition: finalEdition });
  },
  outputSchema: z.any(),
});

export const searchQuranTool = createTool({
  id: "search_quran",
  description: "Search for specific text or keywords within the Quran",
  inputSchema: z.object({
    query: z.string().describe("The text to search for"),
    surah: z
      .string()
      .optional()
      .describe("Optional: limit search to a specific Surah"),
    language: z.string().optional(),
    edition: z.string().optional(),
  }),
  execute: async (input) => {
    const finalEdition =
      input.edition ?? (await quran.getFallbackEdition(input.language));
    return quran.search(input.query, Number(input.surah) ?? undefined, {
      edition: finalEdition,
    });
  },
  outputSchema: z.any(),
});

export const getEditionsTool = createTool({
  id: "get_editions",
  description: "List available editions (translations, recitations)",
  inputSchema: z.object({
    language: z.string().optional(),
    type: z.enum(QuranType).optional(),
    format: z.enum(QuranFormat).optional(),
  }),
  execute: async (input) => {
    return quran.getEditions(input.language, input.type, input.format);
  },
  outputSchema: z.any(),
});

export const getCompleteEditionTool = createTool({
  id: "get_complete_edition",
  description: "Retrieve the entire Quran for a specific edition",
  inputSchema: z.object({
    language: z.string().optional(),
    edition: z.string().optional(),
  }),
  execute: async (input) => {
    const finalEdition =
      input.edition ?? (await quran.getFallbackEdition(input.language));
    return quran.getCompleteEdition(finalEdition);
  },
  outputSchema: z.any(),
});
