import { createTool } from "@mastra/core/tools";
import { z } from "zod";
import { fatwas } from "../../modules/fatwas/services/fatwas.service";

export const searchFatwasTool = createTool({
  id: "search_fatwas",
  description:
    "Search for Islamic legal rulings (Fatwas) based on a user query.",
  inputSchema: z.object({
    query: z
      .string()
      .describe(
        "The specific topic or question to search for in the fatwa database",
      ),
    page: z
      .number()
      .optional()
      .default(1)
      .describe("The page number for paginated results"),
  }),
  execute: async (input) => {
    const data = await fatwas.searchAll(input.query, input.page);
    return { data };
  },
});
