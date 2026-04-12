import { Hono } from "hono";
import { HonoBindings, HonoVariables } from "@mastra/hono";
import {
  ExtractHadithActionOutput,
  extractHadithActionSchema,
} from "../schemas/hadith.schemas";
import { hadith } from "../services/hadith.service";

const hadithRoutes = new Hono<{
  Bindings: HonoBindings;
  Variables: HonoVariables;
}>();

hadithRoutes.get("/chat", async (c) => {
  const query = c.req.query("query");
  if (!query) {
    return c.json({
      error: "Query is required",
    });
  }

  const mastra = c.get("mastra");
  const hadithAgent = mastra?.getAgentById("hadith-agent");

  if (!hadithAgent) {
    return c.json({
      error: "Hadith agent not found",
    });
  }

  const result = await hadithAgent.generate(query, {
    structuredOutput: {
      schema: extractHadithActionSchema,
    },
  });

  const output = result.object as ExtractHadithActionOutput;
  try {
    const data = await hadith.getHadith({
      hadithArabic: output.hadithArabic,
      hadithEnglish: output.hadithEnglish,
      hadithUrdu: output.hadithUrdu,
      hadithNumber: output.hadithNumber,
      book: output.book,
      chapter: output.chapter,
      status: output.status,
      paginate: output.paginate,
    });
    if (data.status === 404) {
      return c.json({
        error: "Hadith not found",
      });
    }

    return c.json({
      query,
      data,
    });
  } catch (error) {
    return c.json({
      error: "Failed to fetch hadith",
    });
  }
});
export default hadithRoutes;
