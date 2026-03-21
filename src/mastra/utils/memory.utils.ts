import { LibSQLStore } from "@mastra/libsql";
import { Memory } from "@mastra/memory";

export const storage = new LibSQLStore({
  id: "mastra-storage",
  url: "file:./mastra.db",
});

export const globalMemory = new Memory({
  storage,
  options: {
    workingMemory: {
      enabled: true,
      scope: "resource",
      template: `# User Profile
      - **Name**:
      - **Location**:
      - **Interests**:
      - **Preferences**:
      - **Long-term Goals**:
      `,
    },
  },
});
