import { Mastra } from "@mastra/core/mastra";
import { routeAgent } from "./agents/route.agent";
import { logger } from "./utils/logger.utils";
import { observability } from "./utils/observability.utils";
import { storage } from "./utils/memory.utils";

export const mastra = new Mastra({
  agents: {
    routeAgent,
  },
  storage,
  logger,
  observability,
});
