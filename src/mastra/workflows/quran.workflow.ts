import {
  QuranFormat,
  QuranType,
} from "@/modules/quran/interfaces/quran.interfaces";
import { quran } from "@/modules/quran/services/quran.service";
import { createStep, createWorkflow } from "@mastra/core/workflows";
import { z } from "zod";

const extractActionSchema = z.object({
  action: z.string(),
  juz: z.number().optional(),
  surah: z.number().optional(),
  ayah: z.number().optional(),
  query: z.string().optional(),
  edition: z.union([z.string(), z.array(z.string())]).optional(),
  language: z.string().optional(),
  type: z.string().optional(),
  format: z.string().optional(),
  offset: z.number().optional(),
  limit: z.number().optional(),
});

type ExtractActionOutput = z.infer<typeof extractActionSchema>;

const extractActionStep = createStep({
  id: "extract-action",
  inputSchema: z.object({
    query: z.string(),
  }),
  outputSchema: extractActionSchema,
  execute: async ({ inputData, mastra }) => {
    const { query } = inputData;

    const quranAgent = mastra.getAgentById("quran-agent");
    if (!quranAgent) throw new Error("Quran agent not found");

    const result = await quranAgent.generate(query, {
      structuredOutput: {
        schema: extractActionSchema,
      },
    });

    return result.object as ExtractActionOutput;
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
  .then(extractActionStep)
  .branch([
    [
      async ({ inputData }: { inputData: ExtractActionOutput }) =>
        inputData.action === "getJuz",
      getJuzStep,
    ],
    [
      async ({ inputData }: { inputData: ExtractActionOutput }) =>
        inputData.action === "getSurah",
      getSurahStep,
    ],
    [
      async ({ inputData }: { inputData: ExtractActionOutput }) =>
        inputData.action === "getAyah",
      getAyahStep,
    ],
    [
      async ({ inputData }: { inputData: ExtractActionOutput }) =>
        inputData.action === "search",
      searchStep,
    ],
    [
      async ({ inputData }: { inputData: ExtractActionOutput }) =>
        inputData.action === "getEditions",
      getEditionsStep,
    ],
    [
      async ({ inputData }: { inputData: ExtractActionOutput }) =>
        inputData.action === "getComplete",
      getCompleteStep,
    ],
  ])
  .commit();
