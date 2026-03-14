import { z } from "zod";
import { createTool } from "@mastra/core/tools";
import { quran } from "@/modules/quran/services/quran.service";

export const quranByJuzTool = createTool({
  id: "quran-by-juz-tool",
  description:
    "Fetch a specific juz (section) of the Quran. Juz are numbered 1 to 30.",
  inputSchema: z.object({
    juz: z.number().describe("The juz number to fetch (1-30)"),
    edition: z
      .string()
      .optional()
      .describe(
        "The specific edition identifier (e.g., 'ar.alafasy', 'en.asad'). Optional if language is provided put it as an empty string instead.",
      )
      .default(""),
    language: z
      .string()
      .optional()
      .describe(
        "The ISO language code (e.g., 'fr', 'es', 'en') to find a suitable edition if the specific ID is unknown.",
      )
      .default(""),
  }),
  execute: async ({ juz, edition, language }) => {
    try {
      let targetEdition = edition;

      if (!targetEdition && language) {
        const availableEditions = await quran.getEditions(language);
        if (availableEditions?.data?.length > 0) {
          targetEdition = availableEditions.data[0].identifier;
        }
      }
      console.log({ targetEdition, juz, edition, language });
      const result = await quran.getByJuz(juz, {
        edition: targetEdition,
      });
      return "Thank you";
    } catch {
      return "Sorry, I couldn't fetch the Quran data. Please try again.";
    }
  },
});
