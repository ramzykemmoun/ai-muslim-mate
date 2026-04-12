import { Mastra } from "@mastra/core/mastra";
import { quranAgent } from "./agents/quran.agent";
import { prayerTimesAgent } from "./agents/prayer-times.agent";
import { fatwasAgent } from "./agents/fatwas.agent";
import { tafseerAgent } from "./agents/tafseer.agent";
import { hadithAgent } from "./agents/hadith.agent";

import { logger } from "./utils/logger.utils";
import { observability } from "./utils/observability.utils";
import { storage } from "./utils/memory.utils";

export const mastra = new Mastra({
  agents: {
    quranAgent,
    prayerTimesAgent,
    fatwasAgent,
    tafseerAgent,
    hadithAgent,
  },
  storage,
  logger,
  observability,
});
