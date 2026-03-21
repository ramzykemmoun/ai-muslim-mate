import { Mastra } from "@mastra/core/mastra";
import { LibSQLStore } from "@mastra/libsql";

import { quranAgent } from "./agents/quran.agent";
import { fatwasAgent } from "./agents/fatwas.agent";
import { tafseerAgent } from "./agents/tafseer.agent";
import { mainAgent } from "./agents/main.agent";
import { quranWorkflow } from "./workflows/quran.workflow";
import { fatwasWorkflow } from "./workflows/fatwas.workflow";
import { tafseerWorkflow } from "./workflows/tafseer.worfklow";
import { mainWorkflow } from "./workflows/main.workflow";
import { prayerTimesAgent } from "./agents/prayer-times.agent";
import { logger } from "./utils/logger.utils";
import { observability } from "./utils/observability.utils";
import { storage } from "./utils/memory.utils";

export const mastra = new Mastra({
  agents: {
    mainAgent,
  },
  storage,
  logger,
  observability,
});
