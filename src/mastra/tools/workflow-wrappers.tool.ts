import { z } from "zod";
import { createTool } from "@mastra/core/tools";

/**
 * WORKFLOW WRAPPER TOOLS
 * ====================
 * These tools expose workflows to the main orchestrator agent.
 * Each tool wraps a workflow to enable the orchestrator to execute complex processes.
 */

/* ============================================================================
   QURAN WORKFLOW TOOL
   ============================================================================
   Purpose: Execute the complete Quran retrieval workflow.
   Flow: Extract structured action from query → Execute action (getSurah, getJuz, getAyah, etc.)
   When to use: User asks for direct Quranic verse retrieval with full processing.
*/
export const quranWorkflowTool = createTool({
  id: "quran-workflow-tool",
  title: "Quran Content Retrieval Workflow",
  description:
    "Executes complete Quranic content retrieval: analyzes query → extracts action/parameters → fetches verses. Handles getSurah, getJuz, getAyah, search, getEditions. Use when user asks for specific Quranic content.",
  inputSchema: z.object({
    query: z
      .string()
      .describe(
        "Natural language query for Quranic content (e.g., 'Show me surah Al-Fatiha', 'What is ayah 255 from surah 2')",
      ),
  }),
  outputSchema: z.object({
    success: z.boolean(),
    data: z
      .any()
      .optional()
      .describe(
        "Retrieved Quranic verses with metadata (surah, ayah, text, edition)",
      ),
    error: z.string().optional().describe("Error message if execution failed"),
  }),
  execute: async ({ inputData, mastra }) => {
    try {
      const quranWorkflow = mastra.getWorkflowById("quran-workflow");
      if (!quranWorkflow) throw new Error("Quran workflow not found");

      const result = await quranWorkflow.run({
        input: { query: inputData.query },
      });

      return {
        success: true,
        data: result.output,
      };
    } catch (error) {
      return {
        success: false,
        error:
          error instanceof Error ? error.message : "Failed to retrieve Quran",
      };
    }
  },
});

/* ============================================================================
   TAFSEER WORKFLOW TOOL
   ============================================================================
   Purpose: Execute the complete Tafseer retrieval workflow.
   Flow: Extract surah/ayah from query → Fetch tafseer commentary.
   When to use: User asks for Quranic interpretation/explanation.
*/
export const tafseerWorkflowTool = createTool({
  id: "tafseer-workflow-tool",
  title: "Tafseer Commentary Retrieval Workflow",
  description:
    "Executes complete tafseer retrieval: analyzes query → extracts surah/ayah → fetches Islamic commentary. Use when user wants explanation or interpretation of Quranic verses.",
  inputSchema: z.object({
    query: z
      .string()
      .describe(
        "Query for tafseer explanation (e.g., 'Explain the meaning of ayah 1 from surah Al-Fatiha')",
      ),
  }),
  outputSchema: z.object({
    success: z.boolean(),
    data: z
      .any()
      .optional()
      .describe("Tafseer commentary with surah/ayah references"),
    error: z.string().optional().describe("Error message if execution failed"),
  }),
  execute: async ({ inputData, mastra }) => {
    try {
      const tafseerWorkflow = mastra.getWorkflowById("tafseer-workflow");
      if (!tafseerWorkflow) throw new Error("Tafseer workflow not found");

      const result = await tafseerWorkflow.run({
        input: { query: inputData.query },
      });

      return {
        success: true,
        data: result.output,
      };
    } catch (error) {
      return {
        success: false,
        error:
          error instanceof Error ? error.message : "Failed to retrieve tafseer",
      };
    }
  },
});

/* ============================================================================
   FATWAS WORKFLOW TOOL
   ============================================================================
   Purpose: Execute the complete Fatwa search workflow.
   Flow: Optimize search query → Search Islamic fatwa database.
   When to use: User asks about Islamic rulings or religious legal opinions.
*/
export const fatwasWorkflowTool = createTool({
  id: "fatwas-workflow-tool",
  title: "Islamic Fatwa Search Workflow",
  description:
    "Executes complete fatwa search: optimizes query for search → retrieves Islamic rulings and legal opinions. Use when user asks about 'Is it haram...', 'Can I...', or Islamic legal questions.",
  inputSchema: z.object({
    query: z
      .string()
      .describe(
        "Islamic question or topic (e.g., 'Is it permissible to eat shellfish?', 'What are the rules for Zakat?')",
      ),
  }),
  outputSchema: z.object({
    success: z.boolean(),
    data: z.any().optional().describe("Retrieved fatwas with Islamic rulings"),
    error: z.string().optional().describe("Error message if execution failed"),
  }),
  execute: async ({ inputData, mastra }) => {
    try {
      const fatwasWorkflow = mastra.getWorkflowById("fatwas-workflow");
      if (!fatwasWorkflow) throw new Error("Fatwas workflow not found");

      const result = await fatwasWorkflow.run({
        input: { query: inputData.query },
      });

      return {
        success: true,
        data: result.output,
      };
    } catch (error) {
      return {
        success: false,
        error:
          error instanceof Error ? error.message : "Failed to retrieve fatwas",
      };
    }
  },
});

export const workflowWrapperTools = {
  quranWorkflowTool,
  tafseerWorkflowTool,
  fatwasWorkflowTool,
};
