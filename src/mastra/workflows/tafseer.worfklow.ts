import { z } from "zod";
import { tafseer } from "@/modules/tafseer/services/tafseer.service";
import {
  tafseerActionSchema,
  TafseerActionOutput,
} from "@/modules/tafseer/schemas/extract-action.schema";
import { createStep, createWorkflow } from "@mastra/core/workflows";

export const extractTafseerActionStep = createStep({
  id: "extract-tafseer-action",
  inputSchema: z.object({ query: z.string() }),
  outputSchema: tafseerActionSchema,
  execute: async ({ inputData, mastra }) => {
    mastra
      .getLogger()
      .info("Extracting tafseer action from query: Tafseer Workflow");

    const tafseerAgent = mastra.getAgentById("tafseer-agent");
    if (!tafseerAgent) throw new Error("Tafseer agent not found");

    const result = await tafseerAgent.generate(inputData.query, {
      structuredOutput: { schema: tafseerActionSchema },
    });

    return result.object as TafseerActionOutput;
  },
});

const getTafseerStep = createStep({
  id: "get-tafseer",
  inputSchema: tafseerActionSchema,
  outputSchema: z.object({ data: z.any() }),
  execute: async ({ inputData }) => {
    const { surah, ayah, tafseerId } = inputData;

    if (!surah || !ayah) {
      throw new Error("Surah and Ayah numbers are required to fetch Tafseer");
    }

    const finalTafseerId = tafseerId ?? 1;
    const data = await tafseer.getTafseer(surah, ayah, finalTafseerId);
    return { data };
  },
});

export const tafseerWorkflow = createWorkflow({
  id: "tafseer-workflow",
  inputSchema: z.object({ query: z.string() }),
  outputSchema: z.object({ data: z.any() }),
})
  .then(extractTafseerActionStep)
  .then(getTafseerStep)
  .commit();
