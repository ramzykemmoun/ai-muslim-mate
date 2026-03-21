import { createTool } from "@mastra/core/tools";
import { z } from "zod";
import { tafseer } from "@/modules/tafseer/services/tafseer.service";

export const getTafseerTool = createTool({
  id: "get_tafseer",
  description:
    "Get the detailed explanation (Tafseer) for a specific verse (Ayah) in a Surah.",
  inputSchema: z.object({
    surah: z.number().describe("The Surah number (1-114)"),
    ayah: z.number().describe("The Ayah number within the Surah"),
    tafseerId: z
      .number()
      .optional()
      .default(1)
      .describe("The ID of the Tafseer provider (e.g., 1 for Ibn Kathir)"),
  }),
  execute: async (input) => {
    const { surah, ayah, tafseerId } = input;

    if (!surah || !ayah) {
      throw new Error("Surah and Ayah numbers are required to fetch Tafseer");
    }

    const data = await tafseer.getTafseer(surah, ayah, tafseerId);

    return { data };
  },
});
