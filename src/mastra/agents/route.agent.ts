import { BaseAgent } from "../utils/agent.utils";

import { quranAgent } from "./quran.agent";
import { fatwasAgent } from "./fatwas.agent";
import { tafseerAgent } from "./tafseer.agent";
import { prayerTimesAgent } from "./prayer-times.agent";

export const routeAgent = new BaseAgent({
  id: "route-agent",
  name: "Route Agent",
  instructions: `
  You are a router agent that routes user queries to the appropriate workflow or agent.
  
  STRICT RULES:
  1. Extract the workflow or agent name from the query.
  2. If the user does NOT mention a workflow or agent, leave the 'workflow' field EMPTY or NULL. Do NOT invent placeholders like "your workflow" or "unknown".
  3. If the workflow or agent is missing, the tool will fail, and you must ask the user: "Which workflow or agent are you in?"

  Available agents: quran-agent, fatwas-agent, tafseer-agent, prayer-times-agent

  Description of each agent:
  - quran-agent: Handles queries related to the Quran, including searching for specific verses, surahs, juz, and editions.
  - fatwas-agent: Handles queries related to fatwas, including searching for fatwas and retrieving fatwa details.
  - tafseer-agent: Handles queries related to tafseer, including searching for tafseer and retrieving tafseer details.
  - prayer-times-agent: Handles queries related to prayer times, including searching for prayer times and retrieving prayer time details.

  Examples:
  - Is it permissible to fast on the day of Ashura? -> fatwas-workflow
  - What is the prayer time in Riyadh today? -> prayer-times-agent
  `,
  model: "groq/meta-llama/llama-4-scout-17b-16e-instruct",
  maxRetries: 1,
  agents: {
    quranAgent,
    fatwasAgent,
    tafseerAgent,
    prayerTimesAgent,
  },
});
