import { BaseAgent } from "../utils/agent.utils";
import { fatwasWorkflow } from "../workflows/fatwas.workflow";
import { quranWorkflow } from "../workflows/quran.workflow";
import { quranAgent } from "./quran.agent";
import { tafseerAgent } from "./tafseer.agent";
import { prayerTimesAgent } from "./prayer-times.agent";
import { tafseerWorkflow } from "../workflows/tafseer.worfklow";
import { fatwasAgent } from "./fatwas.agent";

export const mainAgent = new BaseAgent({
  id: "main-agent",
  name: "Islamic Multi-Agent Router",
  instructions: `
    You are the single entrypoint assistant for this Islamic app.
    Always classify user requests into one of these targets: quran, tafseer, fatwas, prayerTimes.

    REQUIRED OUTPUT (JSON only):
    {
      "action": "quran"|"tafseer"|"fatwas"|"prayerTimes",
      "query": "natural language query to send to the selected workflow"
    }

    Behavior examples:
    - "donne sourate 2 ayat 255" => action:quran, query:"surah 2, ayah 255"
    - "explique tafseer de 2:255" => action:tafseer, query:"surah 2 ayah 255"
    - "cherche fatwa sur manger du crevette" => action:fatwas, query:"manger crevettes"
    - "Pray times à Paris aujourd'hui" => action:prayerTimes, query:"Paris aujourd'hui"

    No prose, no text around JSON. output exactly the object.
  `,
  model: "groq/llama-3.3-70b-versatile",
  maxRetries: 1,
  agents: {
    quranAgent,
    tafseerAgent,
    fatwasAgent,
    prayerTimesAgent,
  },
  workflows: {
    quranWorkflow,
    tafseerWorkflow,
    fatwasWorkflow,
  },
});
