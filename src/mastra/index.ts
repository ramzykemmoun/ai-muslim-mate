import { Mastra } from "@mastra/core/mastra";

import { quranAgent } from "./agents/quran.agent";
import { fatwasAgent } from "./agents/fatwas.agent";
import { tafseerAgent } from "./agents/tafseer.agent";
import { quranWorkflow } from "./workflows/quran.workflow";
import { fatwasWorkflow } from "./workflows/fatwas.workflow";
import { tafseerWorkflow } from "./workflows/tafseer.worfklow";
import { routeWorkflow } from "./workflows/route.workflow";
import { prayerTimesAgent } from "./agents/prayer-times.agent";
import { routeAgent } from "./agents/route.agent";
import { logger } from "./utils/logger.utils";
import { observability } from "./utils/observability.utils";
import { storage } from "./utils/memory.utils";

export const mastra = new Mastra({
  agents: {
    quranAgent,
    fatwasAgent,
    tafseerAgent,
    prayerTimesAgent,
    routeAgent,
  },
  workflows: {
    quranWorkflow,
    fatwasWorkflow,
    tafseerWorkflow,
    routeWorkflow,
  },
  storage,
  logger,
  observability,
});
