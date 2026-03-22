import { Hono } from "hono";
import { quran } from "../services/quran.service";
import { QuranAction } from "../interfaces/quran.interfaces";
import { HonoBindings, HonoVariables } from "@mastra/hono";
import {
  extractActionSchema,
  ExtractQuranActionOutput,
} from "../schemas/extract-action.schema";

const quranRoutes = new Hono<{
  Bindings: HonoBindings;
  Variables: HonoVariables;
}>();

quranRoutes.get("/chat", async (c) => {
  const query = c.req.query("query");

  if (!query) {
    return c.json({
      error: "Query is required",
    });
  }

  const mastra = c.get("mastra");
  const quranAgent = mastra?.getAgentById("quran-agent");

  if (!quranAgent) {
    return c.json({
      error: "Quran agent not found",
    });
  }

  const result = await quranAgent.generate(query, {
    structuredOutput: {
      schema: extractActionSchema,
    },
  });

  const output = result.object as ExtractQuranActionOutput;
  console.log({ output });

  if (output.action === QuranAction.GET_BY_JUZ) {
    const data = await quran.getByJuz(output.juz!, {
      edition: output.edition,
      offset: output.offset,
      limit: output.limit,
    });
    return c.json({ query, data, action: output.action });
  }

  if (output.action === QuranAction.GET_BY_SURAH) {
    const data = await quran.getBySurah(output.surah!, {
      edition: output.edition,
      offset: output.offset,
      limit: output.limit,
    });
    return c.json({ query, data, action: output.action });
  }

  if (output.action === QuranAction.GET_BY_AYAH) {
    const data = await quran.getByAyah(output.ayah!, {
      edition: output.edition,
      offset: output.offset,
      limit: output.limit,
    });
    return c.json({ query, data, action: output.action });
  }

  if (output.action === QuranAction.SEARCH) {
    const data = await quran.search(output.search!, output.surah, {
      edition: output.edition,
      offset: output.offset,
      limit: output.limit,
    });
    return c.json({ query, data, action: output.action });
  }

  if (output.action === QuranAction.GET_METADATA) {
    const data = await quran.getMetadata();
    return c.json({ query, data, action: output.action });
  }

  c.json({
    query,
    data: null,
    action: output.action,
  });
});
export default quranRoutes;
