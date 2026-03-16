import { quran } from "@/modules/quran/services/quran.service";
import { createStep, createWorkflow } from "@mastra/core/workflows";
import { z } from "zod";

const extractActionStep = createStep({
  id: "extract-action",
  inputSchema: z.object({
    query: z.string(),
  }),
  outputSchema: z.object({
    action: z.string(),
    value: z.string(),
  }),
  execute: async ({ inputData, mastra }) => {
    const { query } = inputData;

    const quranAgent = mastra.getAgentById("quran-agent");
    if (!quranAgent) throw new Error("Quran agent not found");

    const result = await quranAgent.generate(query, {
      structuredOutput: {
        schema: z.object({
          action: z.string(),
          value: z.string(),
        }),
      },
    });

    return result.object;
  },
});

const getJuzStep = createStep({
  id: "get-juz",
  inputSchema: z.object({
    action: z.string(),
    value: z.string(),
  }),
  outputSchema: z.any(),
  execute: async ({ inputData }) => {
    const juz = parseInt(inputData.value);
    const data = await quran.getByJuz(juz);
    return { data };
  },
});

const getSurahStep = createStep({
  id: "get-surah",
  inputSchema: z.object({
    action: z.string(),
    value: z.string(),
  }),
  outputSchema: z.any(),
  execute: async ({ inputData }) => {
    const surah = parseInt(inputData.value);
    const data = await quran.getBySurah(isNaN(surah) ? 1 : surah);
    return { data };
  },
});

const searchStep = createStep({
  id: "search",
  inputSchema: z.object({
    action: z.string(),
    value: z.string(),
  }),
  outputSchema: z.any(),
  execute: async ({ inputData }) => {
    const data = await quran.search(inputData.value);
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
    [async ({ inputData }) => inputData.action === "getJuz", getJuzStep],
    [async ({ inputData }) => inputData.action === "getSurah", getSurahStep],
    [async ({ inputData }) => inputData.action === "search", searchStep],
  ])
  .commit();
