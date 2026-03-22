import { serve } from "@hono/node-server";
import { Hono } from "hono";
import { appendTrailingSlash } from "hono/trailing-slash";

import {
  type HonoBindings,
  type HonoVariables,
  MastraServer,
} from "@mastra/hono";
import { mastra } from "./mastra/index.js";
import quranRoutes from "./modules/quran/routes/quran.routes.js";
import { config } from "dotenv";
config();

const app = new Hono<{
  Bindings: HonoBindings;
  Variables: HonoVariables;
}>();

const server = new MastraServer({ app, mastra });

await server.init();

app.route("/quran", quranRoutes);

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
