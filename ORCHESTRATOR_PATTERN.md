# Mastra Orchestrator Pattern Refactoring

## Overview

Your codebase has been refactored from a **decentralized multi-agent pattern** into a **centralized orchestrator pattern**. This document explains the new architecture, benefits, and how to extend it.

## Architecture Overview

### Before: Decentralized Pattern

```
User Query
  ↓
[Routing Instructions] → Router Agent
  ↓ (delegates via instructions)
└─→ quranAgent → quranWorkflow
└─→ tafseerAgent → tafseerWorkflow
└─→ fatwasAgent → fatwasWorkflow
└─→ prayerTimesAgent
```

**Problems:**

- Routing handled via text instructions (fragile)
- No centralized memory → inconsistent user context
- No proper tool-based delegation
- Difficult to propagate `resourceId` to all agents
- Users need to repeat preferences in each interaction

### After: Centralized Orchestrator Pattern

```
User Query + resourceId + threadId
  ↓
        ┌─────────────────────────────────┐
        │   MAIN ORCHESTRATOR AGENT      │
        │  (with centralized memory)      │
        ├─────────────────────────────────┤
        │ Intent Analysis:                │
        │ - Quran? Tafseer? Fatwa? Prayer?│
        │ - Check user profile from memory│
        │ - Extract context              │
        └──────────────┬──────────────────┘
                       │
        ┌──────────────┴──────────────┬──────────────┬──────────────┐
        ↓                             ↓              ↓              ↓
   [Agent Tools]              [Workflow Tools]  [User Profile]  [Context]
   - quran-agent-tool         - quran-wf-tool   - Name          - Language
   - tafseer-agent-tool       - tafseer-wf-tool - Location      - Preferences
   - fatwas-agent-tool        - fatwas-wf-tool  - Preferences   - Madhab
   - prayer-times-agent-tool                    - Edition
        ↓                             ↓
    Extract Parameters      Execute Workflow
    Optimize Queries        Retrieve Content
        ↓                             ↓
        └─────────────├───────────────┘
                      ↓
        ┌─────────────────────────────────┐
        │   CENTRALIZED MEMORY            │
        │   (LibSQL - file: mastra.db)    │
        │                                 │
        │  - Message history (50 msgs)    │
        │  - Working memory (user profile)│
        │  - Resource-scoped              │
        │  - Persistent across sessions   │
        └─────────────────────────────────┘
```

## Key Components

### 1. Centralized Memory (`src/mastra/utils/memory.utils.ts`)

**Purpose:** Single source of truth for user context and conversation history.

```typescript
export const orchestratorMemory = new Memory({
  storage,
  options: {
    lastMessages: 50, // Keep recent context
    workingMemory: {
      enabled: true,
      scope: "resource", // Per-user scope
      template: `# User Profile Context
- **Name**: 
- **Location/Country**:
- **Preferred Language**: 
- **Prayer Time Zone**: 
- **Interests**: ...
      `,
    },
  },
});
```

**Features:**

- Message history: Maintains conversation context (last 50 messages)
- Working memory: Stores user profile (name, location, preferences)
- LibSQL persistence: Data survives application restarts
- Resource-scoped: Each user has isolated memory

### 2. Agent Wrapper Tools (`src/mastra/tools/agent-wrappers.tool.ts`)

**Purpose:** Expose sub-agents as tools for the orchestrator to invoke.

**Tools:**

- `quran-agent-tool`: Classify Quran queries → extract action, surah, juz, language
- `tafseer-agent-tool`: Extract tafseer requests → identify which verses need commentary
- `fatwas-agent-tool`: Optimize Islamic legal questions for search
- `prayer-times-agent-tool`: Extract location/timezone from prayer queries

**Usage Pattern:**

```
User: "Show me surah Al-Fatiha in English"
  ↓
Orchestrator calls: quran-agent-tool({query: "Show me surah Al-Fatiha in English"})
  ↓
Returns: { action: "getSurah", surah: 1, language: "en" }
```

### 3. Workflow Wrapper Tools (`src/mastra/tools/workflow-wrappers.tool.ts`)

**Purpose:** Execute complete workflows through tools.

**Tools:**

- `quran-workflow-tool`: Full pipeline for Quranic verse retrieval
- `tafseer-workflow-tool`: Full pipeline for verse interpretation
- `fatwas-workflow-tool`: Full pipeline for fatwa search

**Usage Pattern:**

```
Orchestrator calls: quran-workflow-tool({query: "surah Al-Fatiha"})
  ↓
Workflow executes:
  1. Extract action (via quran-agent)
  2. Get Quran data
  3. Return formatted verses
  ↓
Returns: { success: true, data: [...verses] }
```

### 4. Main Orchestrator Agent (`src/mastra/agents/main.agent.ts`)

**Purpose:** Central intelligence for:

- Intent analysis
- User context management
- Tool routing
- Personalized responses

**Key Features:**

- Attached memory: All interactions saved
- Tools: All agent/workflow wrappers
- Sophisticated system prompt with routing rules
- maxSteps: 10 (allows multiple tool calls for complex queries)
- maxRetries: 2 (resilient to transient failures)

**System Prompt Highlights:**

```
## Intent Recognition & Routing Rules

1. QURAN QUERIES → quran-workflow-tool
   Indicators: "Show surah", "ayah", "verses", "quran"

2. TAFSEER/INTERPRETATION → tafseer-workflow-tool
   Indicators: "meaning of", "explain", "interpretation"

3. ISLAMIC FATWAS → fatwas-workflow-tool
   Indicators: "is it haram", "is it halal", "can i"

4. PRAYER TIMES → prayer-times-agent-tool
   Indicators: "prayer times", "salah", "fajr"
```

## Benefits of This Pattern

| Benefit                  | Before                      | After                      |
| ------------------------ | --------------------------- | -------------------------- |
| **Memory**               | Separate per agent          | Centralized & shared       |
| **User Context**         | Lost between agents         | Preserved globally         |
| **Intent Routing**       | Text instructions (fragile) | LLM-powered tools (robust) |
| **Resource Propagation** | Manual per instruction      | Automatic via memory       |
| **Extensibility**        | Add instruction line        | Add tool wrapper           |
| **Debugging**            | Difficult to trace          | Clear tool call flow       |
| **Performance**          | Multiple model calls        | Optimized routing          |

## How to Use

### Making a Request

```typescript
import { mastra } from "./src/mastra";

// User query with resource/thread context
const response = await mastra
  .getAgentById("main-agent")
  .generate("Show me surah Al-Fatiha", {
    memory: {
      resource: "user-123", // Stable user ID
      thread: "conversation-456", // Session ID
    },
  });

console.log(response.text);
```

### What Happens Internally

1. **Memory Check**: Orchestrator reads user profile (name, location, preferences)
2. **Intent Analysis**: Determines it's a Quran query
3. **Tool Call**: Invokes `quran-workflow-tool` with memory context
4. **Workflow Execution**: Retrieves verses from Quranic database
5. **Response**: Synthesizes result with user preferences (language, edition)
6. **Memory Update**: Stores user name if mentioned, updates context

## Extending the Pattern

### Adding a New Sub-Agent

1. **Create agent** in `src/mastra/agents/`
2. **Create agent wrapper tool** in `src/mastra/tools/agent-wrappers.tool.ts`:
   ```typescript
   export const newAgentTool = createTool({
     id: "new-agent-tool",
     title: "...",
     description: "...",
     inputSchema: z.object({...}),
     outputSchema: z.object({...}),
     execute: async ({ inputData, mastra }) => {
       const agent = mastra.getAgentById("new-agent");
       // Execute and return
     }
   });
   ```
3. **Add to main agent tools**:
   ```typescript
   tools: {
     ...agentWrapperTools,  // Includes new tool
     ...workflowWrapperTools,
   }
   ```
4. **Update orchestrator instructions** to include routing rule:
   ```
   ### NEW FEATURE → new-agent-tool
   **Indicators**: "...", "...", "..."
   **Example**: "..."
   ```

### Adding a New Workflow

Similar process:

1. Create workflow in `src/mastra/workflows/`
2. Create wrapper tool in `src/mastra/tools/workflow-wrappers.tool.ts`
3. Add to orchestrator instructions routing rules

### Customizing User Profile Memory

Edit the working memory template in `src/mastra/utils/memory.utils.ts`:

```typescript
workingMemory: {
  enabled: true,
  scope: "resource",
  template: `# User Profile Context
- **Name**:
- **Location/Country**:
- **Preferred Language**:
- **New Custom Field**:
  `
}
```

## Important: Resource ID Propagation

The `resourceId` is **automatically** extracted from the `memory.resource` parameter:

```typescript
const response = await mainAgent.generate(query, {
  memory: {
    resource: "user-123", // ← This becomes resourceId
    thread: "conversation-456", // ← This scopes the thread
  },
});
```

**All tool calls automatically receive:**

- `resource`: The user ID
- `thread`: The conversation session
- Working memory contents (name, location, preferences)

## Memory Storage Details

### LibSQL Database File

- Location: `./mastra.db`
- Tables: Message history, working memory
- Persistence: Survives app restart
- Size: Grows with usage

### Clearing Memory (if needed)

```bash
# Delete the database file
rm ./mastra.db
```

Next app run creates a fresh database.

## Troubleshooting

### Memory Not Persisting

- Check file permissions on `./mastra.db`
- Ensure `storage` initialization in `index.ts`
- Verify `memory` attached to main agent

### Agent Not Found Errors

- Ensure agent registered in `mastra.yaml` or `index.ts`
- Verify agent ID in `mainAgent.ts` tools reference
- Check tool execution logic for correct agent ID

### User Context Lost Between Calls

- Always provide same `memory.resource` (user ID)
- Same `memory.thread` for single conversation
- Different `thread` for new conversation

## Next Steps

1. **Test the orchestrator**: Run `npm run dev` and interact via Studio
2. **Monitor tool calls**: Check Studio traces for routing decisions
3. **Extend with new tools**: Follow the agent/workflow wrapper pattern
4. **Optimize prompts**: Refine routing rules based on real usage
5. **Add more features**: Prayer reminders, Quranic bookmarks, favorite tafseer sources

---

**Document Version:** 1.0  
**Mastra Version:** See `package.json`  
**Last Updated:** 2026-03-21
