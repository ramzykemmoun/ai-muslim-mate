import { createStep, createWorkflow } from "@mastra/core/workflows";
import { z } from "zod";

const routingSchema = z.object({
  action: z.enum(["quran", "tafseer", "fatwas", "prayerTimes"]),
  query: z.string(),
});

const routeStep = createStep({
  id: "route-intent",
  inputSchema: z.object({ query: z.string() }),
  outputSchema: routingSchema,
  execute: async ({ inputData, mastra }) => {
    const mainAgent = mastra.getAgentById("main-agent");
    if (!mainAgent) throw new Error("Main agent not found");

    const result = await mainAgent.generate(inputData.query, {
      structuredOutput: { schema: routingSchema },
    });

    return result.object;
  },
});

const dispatchStep = createStep({
  id: "dispatch-workflow",
  inputSchema: routingSchema,
  outputSchema: z.object({ data: z.any() }),
  execute: async ({ inputData, mastra }) => {
    const { action, query } = inputData;

    if (action === "quran") {
      const workflow = mastra.getWorkflow("quranWorkflow");
      const run = await workflow.createRun();
      const res = await run.start({ inputData: { query } });
      return res;
    }

    if (action === "tafseer") {
      const workflow = mastra.getWorkflow("tafseerWorkflow");
      const run = await workflow.createRun();
      const res = await run.start({ inputData: { query } });
      return res;
    }

    if (action === "fatwas") {
      const workflow = mastra.getWorkflow("fatwasWorkflow");
      const run = await workflow.createRun();
      const res = await run.start({ inputData: { query } });
      return res;
    }

    if (action === "prayerTimes") {
      const prayerTimesAgent = mastra.getAgentById("prayer-times-agent");
      if (!prayerTimesAgent) throw new Error("Prayer times agent not found");
      const result = await prayerTimesAgent.generate(query, {});
      return { data: { text: result.text } };
    }

    throw new Error(`Unsupported action: ${action}`);
  },
});

export const mainWorkflow = createWorkflow({
  id: "main-workflow",
  inputSchema: z.object({ query: z.string() }),
  outputSchema: z.object({ data: z.any() }),
})
  .then(routeStep)
  .then(dispatchStep)
  .commit();
