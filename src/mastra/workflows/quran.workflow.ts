import { z } from "zod";
import {
  QuranFormat,
  QuranType,
} from "@/modules/quran/interfaces/quran.interfaces";
import {
  ExtractQuranActionOutput,
  extractActionSchema,
} from "@/modules/quran/schemas/extract-action.schema";
import { quran } from "@/modules/quran/services/quran.service";
import { createStep, createWorkflow } from "@mastra/core/workflows";

export const extractQuranActionStep = createStep({
  id: "extract-action",
  inputSchema: z.object({
    query: z.string(),
  }),
  outputSchema: extractActionSchema,
  execute: async ({ inputData, mastra }) => {
    mastra.getLogger().info("Extracting action from query : Quran Workflow");

    const { query } = inputData;

    const quranAgent = mastra.getAgentById("quran-agent");
    if (!quranAgent) throw new Error("Quran agent not found");

    const result = await quranAgent.generate(query, {
      structuredOutput: {
        schema: extractActionSchema,
      },
    });
    return result.object as ExtractQuranActionOutput;
  },
});

const getJuzStep = createStep({
  id: "get-juz",
  inputSchema: extractActionSchema,
  outputSchema: z.any(),
  execute: async ({ inputData }) => {
    const { juz, edition, language, offset, limit } = inputData;
    if (!juz) throw new Error("Juz number is required");

    const finalEdition = edition ?? (await quran.getFallbackEdition(language));
    const data = await quran.getByJuz(juz, {
      edition: finalEdition,
      offset,
      limit,
    });
    return { data };
  },
});

const getSurahStep = createStep({
  id: "get-surah",
  inputSchema: extractActionSchema,
  outputSchema: z.any(),
  execute: async ({ inputData }) => {
    const { surah, edition, language, offset, limit } = inputData;
    if (!surah) throw new Error("Surah number is required");

    const finalEdition = edition ?? (await quran.getFallbackEdition(language));
    const data = await quran.getBySurah(surah, {
      edition: finalEdition,
      offset,
      limit,
    });
    return { data };
  },
});

const getAyahStep = createStep({
  id: "get-ayah",
  inputSchema: extractActionSchema,
  outputSchema: z.any(),
  execute: async ({ inputData }) => {
    const { ayah, edition, language } = inputData;
    if (!ayah) throw new Error("Ayah number is required");

    const finalEdition = edition ?? (await quran.getFallbackEdition(language));
    const data = await quran.getByAyah(ayah, { edition: finalEdition });
    return { data };
  },
});

const searchStep = createStep({
  id: "search",
  inputSchema: extractActionSchema,
  outputSchema: z.any(),
  execute: async ({ inputData }) => {
    const { query, surah, edition, language } = inputData;
    if (!query) throw new Error("Search query is required");

    const finalEdition = edition ?? (await quran.getFallbackEdition(language));
    const data = await quran.search(query, surah, { edition: finalEdition });
    return { data };
  },
});

const getEditionsStep = createStep({
  id: "get-editions",
  inputSchema: extractActionSchema,
  outputSchema: z.any(),
  execute: async ({ inputData }) => {
    const { language, type, format } = inputData;
    const data = await quran.getEditions(
      language,
      type as QuranType,
      format as QuranFormat,
    );
    return { data };
  },
});

const getCompleteStep = createStep({
  id: "get-complete",
  inputSchema: extractActionSchema,
  outputSchema: z.any(),
  execute: async ({ inputData }) => {
    const { edition, language } = inputData;
    const finalEdition = edition ?? (await quran.getFallbackEdition(language));
    const data = await quran.getCompleteEdition(finalEdition);
    return { data };
  },
});

export const quranWorkflow = createWorkflow({
  id: "quran-workflow",
  inputSchema: z.object({
    query: z.string(),
  }),
  outputSchema: z.object({
    data: z.any(),
  }),
})
  .then(extractQuranActionStep)
  .branch([
    [
      async ({
        inputData: { action },
      }: {
        inputData: ExtractQuranActionOutput;
      }) => action === "getJuz",
      getJuzStep,
    ],
    [
      async ({
        inputData: { action },
      }: {
        inputData: ExtractQuranActionOutput;
      }) => action === "getSurah",
      getSurahStep,
    ],
    [
      async ({
        inputData: { action },
      }: {
        inputData: ExtractQuranActionOutput;
      }) => action === "getAyah",
      getAyahStep,
    ],
    [
      async ({
        inputData: { action },
      }: {
        inputData: ExtractQuranActionOutput;
      }) => action === "search",
      searchStep,
    ],
    [
      async ({
        inputData: { action },
      }: {
        inputData: ExtractQuranActionOutput;
      }) => action === "getEditions",
      getEditionsStep,
    ],
    [
      async ({
        inputData: { action },
      }: {
        inputData: ExtractQuranActionOutput;
      }) => action === "getComplete",
      getCompleteStep,
    ],
  ])
  .commit();
