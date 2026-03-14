import { z } from "zod";
import { createTool } from "@mastra/core/tools";
import { quran } from "@/modules/quran/services/quran.service";

export const quranCompleteEditionTool = createTool({
  id: "quran-complete-edition-tool",
  description:
    "Fetch a full Quran edition. Use this if you need the entire text. You can provide a specific edition ID (like 'en.asad') OR just a language code (like 'fr' or 'es') to get the default edition for that language.",
  inputSchema: z.object({
    edition: z
      .string()
      .optional()
      .describe(
        "The specific edition identifier (e.g., 'ar.alafasy', 'en.asad'). Optional if language is provided.",
      ),
    language: z
      .string()
      .optional()
      .describe(
        "The ISO language code (e.g., 'fr', 'es', 'en') to find a suitable edition if the specific ID is unknown.",
      ),
  }),
  execute: async ({ edition, language }) => {
    try {
      let targetEdition = edition;

      if (!targetEdition && language) {
        const availableEditions = await quran.getEditions(language);
        if (availableEditions?.data?.length > 0) {
          targetEdition = availableEditions.data[0].identifier;
        }
      }

      const result = await quran.getCompleteEdition(targetEdition);

      return "Thank you";
    } catch {
      return "Sorry, I couldn't fetch the Quran data. Please try again.";
    }
  },
});
