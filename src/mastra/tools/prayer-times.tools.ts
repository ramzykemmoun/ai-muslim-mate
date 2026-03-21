import { createTool } from "@mastra/core/tools";
import { prayerTimes } from "@/modules/prayer-times/services/prayer-times.service";
import z from "zod";
import { parseDateDescription } from "@/common/date.utils";

export const prayerTimesTool = createTool({
  id: "prayerTimesTool",
  description: "Get prayer times for a specific city and country and date",
  inputSchema: z.object({
    city: z.string().nullable(),
    country: z.string().nullable(),
    date: z.string().optional(),
  }),
  execute: async ({ city, country, date }) => {
    const formattedDate = parseDateDescription(date);
    if (!city || !country) {
      throw new Error("City must be provided");
    }
    return prayerTimes.get(city, country, formattedDate);
  },
});
