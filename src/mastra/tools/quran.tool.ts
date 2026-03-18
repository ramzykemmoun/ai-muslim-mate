import { quran } from "../../modules/quran/services/quran.service";
import { createTool } from "@mastra/core/tools";

export const quranMetadataTool = createTool({
  id: "quran-metadata-tool",
  description: `
    Get comprehensive metadata about the Holy Quran. 
    Use this tool to retrieve:
    - The total count of Ayahs and Surahs.
    - A complete list of all Surahs including their number, Arabic name (e.g., سُورَةُ ٱلْفَاتِحَةِ), English name (e.g., Al-Faatiha), English translation, number of Ayahs per Surah, and Revelation Type (Meccan/Medinan).
    - General structure information for routing or validating Quranic references.
  `,
  execute: async () => quran.getMetadata(),
});
