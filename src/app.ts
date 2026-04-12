import "dotenv/config";
import { serve } from "@hono/node-server";
import { Hono } from "hono";

import {
  type HonoBindings,
  type HonoVariables,
  MastraServer,
} from "@mastra/hono";
import { mastra } from "./mastra/index.js";
import quranRoutes from "./modules/quran/routes/quran.routes.js";
import hadithRoutes from "./modules/hadith/routes/hadith.routes.js";
import fatwasRoutes from "./modules/fatwas/controllers/fatwas.controller.js";

const app = new Hono<{
  Bindings: HonoBindings;
  Variables: HonoVariables;
}>();

const server = new MastraServer({ app, mastra });

await server.init();

app.route("/quran", quranRoutes);
app.route("/hadith", hadithRoutes);
app.route("/fatwas", fatwasRoutes);

app.get("/", (c) => {
  return c.text("Hello Mastra!");
});

serve(
  {
    fetch: app.fetch,
    port: 8008,
  },
  (info) => {
    console.log(`Server is running on http://localhost:${info.port}`);
  },
);
