import { Mastra } from "@mastra/core/mastra";
import { PinoLogger } from "@mastra/loggers";
import { LibSQLStore } from "@mastra/libsql";
import {
  Observability,
  DefaultExporter,
  SensitiveDataFilter,
} from "@mastra/observability";
import { quranAgent } from "./agents/quran.agent";
import { fatwasAgent } from "./agents/fatwas.agent";
import { quranWorkflow } from "./workflows/quran.workflow";
import { fatwasWorkflow } from "./workflows/fatwas.workflow";
import { prayerTimesAgent } from "./agents/prayer-times.agent";

export const mastra = new Mastra({
  agents: { quranAgent, fatwasAgent, prayerTimesAgent },
  workflows: { quranWorkflow, fatwasWorkflow },
  storage: new LibSQLStore({
    id: "mastra-storage",
    url: "file:./mastra.db",
  }),
  logger: new PinoLogger({
    name: "Mastra",
    level: "info",
  }),
  observability: new Observability({
    configs: {
      default: {
        serviceName: "mastra",
        exporters: [new DefaultExporter()],
        spanOutputProcessors: [new SensitiveDataFilter()],
      },
    },
  }),
});
