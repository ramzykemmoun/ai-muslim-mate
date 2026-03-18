import { Mastra } from "@mastra/core/mastra";
import { PinoLogger } from "@mastra/loggers";
import { LibSQLStore } from "@mastra/libsql";
import {
  Observability,
  DefaultExporter,
  SensitiveDataFilter,
} from "@mastra/observability";
import { quranAgent } from "./agents/quran.agent";
import { quranWorkflow } from "./workflows/quran.workflow";
import { fatwas } from "@/modules/fatwas/services/fatwas.service";

export const mastra = new Mastra({
  agents: { quranAgent },
  workflows: { quranWorkflow },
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
fatwas.searchAll("zakat", 2).then((results) => {
  console.log(results);
});
