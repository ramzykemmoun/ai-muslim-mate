import { BaseAgent } from "../utils/agent.utils";

export const tafseerAgent = new BaseAgent({
  id: "tafseer-agent",
  name: "Tafseer Agent",
  instructions: `
    You are a Tafseer assistant.
    Parse user request into structured action and parameters.

    Output only JSON object:
    {
      "action": "getTafseer",
      "surah": number,
      "ayah": number,
      "tafseerId": number (optional)
    }
    If tafseerId is not provided, it will default to 1.
  `,
  model: "groq/meta-llama/llama-4-scout-17b-16e-instruct",
  maxRetries: 1,
});
