import { fatwas } from "../../modules/fatwas/services/fatwas.service";
import { createStep, createWorkflow } from "@mastra/core/workflows";
import { z } from "zod";

const extractFatwaQuery = createStep({
  id: "extract-fatwa-query",
  inputSchema: z.object({
    query: z.string(),
  }),
  outputSchema: z.string(),
  execute: async ({ inputData, mastra }) => {
    const fatwasAgent = mastra.getAgentById("fatwas-agent");
    if (!fatwasAgent) throw new Error("Fatwas agent not found");

    const result = await fatwasAgent.generate(inputData.query);
    console.log(result.text);
    return result.text;
  },
});

export const searchFatwas = createStep({
  id: "search-fatwas",
  inputSchema: z.string(),
  outputSchema: z.object({
    data: z.any(),
  }),
  execute: async ({ inputData }) => {
    console.log({ inputData });
    const data = await fatwas.searchAll(inputData, 1);
    return { data };
  },
});

export const fatwasWorkflow = createWorkflow({
  id: "fatwas-workflow",
  inputSchema: z.object({
    query: z.string(),
  }),
  outputSchema: z.object({
    data: z.any(),
  }),
})
  .then(extractFatwaQuery)
  .then(searchFatwas)
  .commit();
