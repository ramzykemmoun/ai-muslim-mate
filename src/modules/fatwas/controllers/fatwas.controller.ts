import { Hono } from "hono";
import { HonoBindings, HonoVariables } from "@mastra/hono";
import {
  ExtractFatwasActionOutput,
  extractFatwasActionSchema,
} from "../schemas/extract-action.schema";
import { fatwas } from "../services/fatwas.service";

const fatwasRoutes = new Hono<{
  Bindings: HonoBindings;
  Variables: HonoVariables;
}>();

fatwasRoutes.get("/chat", async (c) => {
  const query = c.req.query("query");
  if (!query) {
    return c.json({
      error: "Query is required",
    });
  }

  const mastra = c.get("mastra");
  const hadithAgent = mastra?.getAgentById("hadith-agent");

  if (!hadithAgent) {
    return c.json({
      error: "Hadith agent not found",
    });
  }

  const result = await hadithAgent.generate(query, {
    structuredOutput: {
      schema: extractFatwasActionSchema,
    },
  });

  const output = result.object as ExtractFatwasActionOutput;
  const data = await fatwas.searchAll(output.query, 1);

  return c.json({
    query,
    data,
  });
});
export default fatwasRoutes;
