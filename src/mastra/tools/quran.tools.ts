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
    - A complete list of all Surahs including their number, Arabic name (e.g., سُورَةُ ٱلْفَاتِحَةِ), English name (e.g., Al-Faatiha), English translation, number of Ayahs per Surah, and Revelation Type (Meccan/Medinan).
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
  description: "Récupère le contenu d'un Juz spécifique du Coran (1-30)",
  inputSchema: z.object({
    juz: z.number().describe("Le numéro du Juz"),
    language: z.string().optional(),
    edition: z.string().optional(),
    offset: z.number().optional(),
    limit: z.number().optional(),
  }),
  execute: async (input) => {
    const finalEdition =
      input.edition ?? (await quran.getFallbackEdition(input.language));
    return quran.getByJuz(input.juz, {
      edition: finalEdition,
      offset: input.offset,
      limit: input.limit,
    });
  },
  outputSchema: z.any(),
});

export const getSurahTool = createTool({
  id: "get_surah",
  description: "Récupère les versets d'une sourate spécifique (1-114)",
  inputSchema: z.object({
    surah: z.string().describe("Surah number"),
    language: z.string().optional(),
    edition: z.string().optional(),
    offset: z.string().optional(),
    limit: z.string().optional(),
  }),
  execute: async (input) => {
    console.log({ input });
    const finalEdition =
      input.edition ?? (await quran.getFallbackEdition(input.language));
    return quran.getBySurah(Number(input.surah), {
      edition: finalEdition,
      offset: Number(input.offset),
      limit: Number(input.limit),
    });
  },
  outputSchema: z.any(),
});

export const getAyahTool = createTool({
  id: "get_ayah",
  description: "Récupère un verset spécifique par son numéro global (1-6236)",
  inputSchema: z.object({
    ayah: z.number().describe("Le numéro global de l'ayah"),
    language: z.string().optional(),
    edition: z.string().optional(),
  }),
  execute: async (input) => {
    const finalEdition =
      input.edition ?? (await quran.getFallbackEdition(input.language));
    return quran.getByAyah(input.ayah, { edition: finalEdition });
  },
  outputSchema: z.any(),
});

export const searchQuranTool = createTool({
  id: "search_quran",
  description: "Recherche un texte ou un mot-clé dans le Coran",
  inputSchema: z.object({
    query: z.string().describe("Le texte à rechercher"),
    surah: z.number().optional().describe("Optionnel: limiter à une sourate"),
    language: z.string().optional(),
    edition: z.string().optional(),
  }),
  execute: async (input) => {
    const finalEdition =
      input.edition ?? (await quran.getFallbackEdition(input.language));
    return quran.search(input.query, input.surah, {
      edition: finalEdition,
    });
  },
  outputSchema: z.any(),
});

export const getEditionsTool = createTool({
  id: "get_editions",
  description: "Liste les éditions disponibles (traductions, récitations)",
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
  description: "Récupère l'intégralité du Coran pour une édition donnée",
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
