import { z } from "zod";
import { createWorkflow, createStep } from "@mastra/core/workflows";

const extractRouteSchema = z.object({
  workflowId: z
    .enum(["quran-workflow", "fatwas-workflow", "tafseer-workflow"])
    .optional(),
  agentId: z.enum(["prayer-times-agent"]).optional(),
  query: z.string(),
});

type ExtractRouteSchema = z.infer<typeof extractRouteSchema>;

const mainStep = createStep({
  id: "main-step",
  inputSchema: z.object({ query: z.string() }),
  outputSchema: z.any(),
  execute: async ({ inputData: { query }, mastra }) => {
    const routeAgent = mastra.getAgentById("route-agent");
    if (!routeAgent) throw new Error("Route agent not found");
    const result = await routeAgent.generate(query, {
      structuredOutput: { schema: extractRouteSchema },
    });

    const { workflowId, agentId } = result.object as ExtractRouteSchema;
    console.log(workflowId, agentId);
    if (!workflowId && !agentId) {
      throw new Error("No workflow or agent found");
    }
    if (workflowId) {
      const workflow = mastra.getWorkflowById(workflowId);
      if (!workflow) throw new Error("Workflow not found");

      const run = await workflow.createRun();
      const output = await run.start({ inputData: { query } });

      return output;
    }
    if (agentId) {
      const agent = mastra.getAgentById(agentId);
      if (!agent) throw new Error("Agent not found");
      const output = await agent.generate(query);
      return output.text;
    }
  },
});

export const routeWorkflow = createWorkflow({
  id: "route-workflow",
  inputSchema: z.object({ query: z.string() }),
  outputSchema: z.any(),
})
  .then(mainStep)
  .commit();
