# Mastra Centralized Orchestrator Pattern - Refactoring Guide

## Overview

Your Mastra codebase has been successfully refactored from a **decentralized routing pattern** into a **centralized orchestrator pattern** using Mastra's native agents-as-tools and workflows-as-tools capabilities.

## What Changed

### Before: Text-Instruction Routing

```
mainAgent (with text-based routing instructions)
  ├─ "use quran-workflow if about quran"
  ├─ "use tafseer-workflow if about tafseer"
  └─ "use fatwas-workflow if about fatwas"
```

**Problems:**

- Fragile instruction-based routing
- No centralized memory
- Lost user context between calls
- Difficult to maintain and debug

### After: Intelligent LLM-Powered Orchestration + Centralized Memory

```
mainAgent (Intelligent orchestrator with attached tools)
  ├─ agents: [quranAgent, tafseerAgent, fatwasAgent, prayerTimesAgent]
  │   └─ Mastra auto-converts to tools: agent-quranAgent, agent-tafseerAgent, etc.
  ├─ workflows: [quranWorkflow, tafseerWorkflow, fatwasWorkflow]
  │   └─ Mastra auto-converts to tools: workflow-quranWorkflow, workflow-tafseerWorkflow, etc.
  └─ memory: orchestratorMemory (Centralized, attached)
      ├─ Message history (50 messages)
      ├─ Working memory (user profile)
      └─ Persistent to file (mastra.db)
```

**Benefits:**

- Intelligent intent analysis by LLM
- Centralized memory for all agents
- Automatic tool conversion (no custom code needed)
- Clean, maintainable architecture
- Full context propagation to sub-agents

## Architecture

### 1. Centralized Memory

**File:** `src/mastra/utils/memory.utils.ts`

```typescript
export const orchestratorMemory = new Memory({
  storage, // LibSQL file storage (mastra.db)
  options: {
    lastMessages: 50, // Message history for context
    workingMemory: {
      enabled: true,
      scope: "resource", // Per-user memory
      template: `# User Profile
- Name
- Location
- Language preference
- Islamic school
- etc.`,
    },
  },
});
```

**Storage:** LibSQL file at `./mastra.db` (persistent across restarts)

### 2. Main Orchestrator Agent

**File:** `src/mastra/agents/main.agent.ts`

```typescript
export const mainAgent = new Agent({
  id: "main-agent",
  name: "Islamic Assistant Orchestrator",

  // Centralized memory attached
  memory: orchestratorMemory,

  // Sub-agents (auto-converted to tools)
  agents: {
    quranAgent, // → tool: agent-quranAgent
    tafseerAgent, // → tool: agent-tafseerAgent
    fatwasAgent, // → tool: agent-fatwasAgent
    prayerTimesAgent, // → tool: agent-prayerTimesAgent
  },

  // Workflows (auto-converted to tools)
  workflows: {
    quranWorkflow, // → tool: workflow-quranWorkflow
    tafseerWorkflow, // → tool: workflow-tafseerWorkflow
    fatwasWorkflow, // → tool: workflow-fatwasWorkflow
  },

  // Sophisticated system prompt with routing rules
  instructions: `# Intent Recognition...`,

  model: "groq/meta-llama/llama-4-scout-17b-16e-instruct",
  maxRetries: 2,
  maxSteps: 10, // Allow multiple tool calls
});
```

### 3. System Prompt Structure

The main agent's instructions include:

**Section 1: Identity & Purpose**

- What the orchestrator does
- Overall responsibilities

**Section 2: Core Capabilities**

- Lists all available agents and workflows
- Explains what each can do

**Section 3: Intent Recognition & Routing**

```
1. QURAN QUERIES → workflow-quranWorkflow
2. TAFSEER/INTERPRETATION → workflow-tafseerWorkflow
3. ISLAMIC FATWAS → workflow-fatwasWorkflow
4. PRAYER TIMES → agent-prayerTimesAgent
```

**Section 4: User Context & Memory Management**

- How to read user profile from memory
- How to update profile with new info
- How to apply preferences automatically

**Section 5: Response Strategy**

- Step-by-step process for handling queries
- Memory-first approach
- Context propagation

## How It Works

### Request Flow

```
1. User Query
   "Show me surah Al-Fatiha"
   + resource: "user-123"
   + thread: "conv-456"
   ↓

2. Orchestrator Intent Analysis
   - Check working memory for user profile (name, location, preferences)
   - Analyze query to determine intent: "This is a Quran query"
   - Decide which tool to invoke: "Use workflow-quranWorkflow"
   ↓

3. Tool Call
   - Invoke: workflow-quranWorkflow
   - Pass: query + all user context from memory
   ↓

4. Workflow Execution
   - Extract action (surah, ayah, language)
   - Retrieve Quranic data
   - Format response
   ↓

5. Response
   - Apply user preferences (language, edition)
   - Include personalization (user's name, location)
   - Update memory with interaction history
   ↓

6. Memory Update
   - Store in message history
   - Update working memory if new info discovered
   - Persistent to mastra.db
```

### Tool Naming Convention

Mastra auto-generates tool names from the **object key** (not the `id`):

```typescript
agents: {
  quranAgent,        // Key: "quranAgent" → Tool name: "agent-quranAgent"
  tafseerAgent,      // Key: "tafseerAgent" → Tool name: "agent-tafseerAgent"
}

workflows: {
  quranWorkflow,     // Key: "quranWorkflow" → Tool name: "workflow-quranWorkflow"
}
```

In stream responses and when calling from orchestrator:

- Use the generated tool names: `agent-quranAgent`, `workflow-quranWorkflow`, etc.

## Memory Propagation

The `resource` and `thread` parameters automatically propagate to all tools:

```typescript
const response = await mainAgent.generate(query, {
  memory: {
    resource: "user-123", // User ID (stable)
    thread: "conversation-456", // Session ID
  },
});
```

**What gets passed down:**

- `resource`: User identifier
- `thread`: Conversation session
- Message history (last 50 messages)
- Working memory (user profile, preferences)

All sub-agents and workflows receive this context automatically!

## Usage Examples

### Example 1: Simple Quran Query

```typescript
const response = await mastra
  .getAgentById("main-agent")
  .generate("Show me surah Al-Fatiha", {
    memory: {
      resource: "user-123",
      thread: "session-1",
    },
  });

// Orchestrator does:
// 1. Check memory → user preferences
// 2. Analyze query → "Quran query"
// 3. Call workflow-quranWorkflow
// 4. Synthesize response with user preferences
```

### Example 2: Building User Context

```typescript
// First message
const response1 = await mainAgent.generate(
  "Assalamu alaikum! I'm Ahmed from Cairo. Show me surah Al-Ihlas.",
  { memory: { resource: "user-123", thread: "session-1" } },
);
// Orchestrator stores: name="Ahmed", location="Cairo"

// Second message
const response2 = await mainAgent.generate("What are prayer times tomorrow?", {
  memory: { resource: "user-123", thread: "session-1" },
});
// Orchestrator knows: location="Cairo" → Uses stored location
// No need for user to repeat: "prayer times in Cairo"
```

### Example 3: Complex Intent

```typescript
const response = await mainAgent.generate(
  "Explain surah 2 ayah 255 and tell me about the scholarly ruling on selling interest-based contracts",
  { memory: { resource: "user-123", thread: "session-1" } },
);
// Orchestrator does:
// 1. Recognizes TWO intents: tafseer + fatwa
// 2. Calls workflow-tafseerWorkflow for ayah 2:255
// 3. Calls workflow-fatwasWorkflow for interest-based contracts
// 4. Synthesizes both responses
```

## Extending the Pattern

### Adding a New Sub-Agent

1. **Create agent** in `src/mastra/agents/new-agent.ts`:

   ```typescript
   export const newAgent = new Agent({
     id: "new-agent",
     name: "New Agent",
     instructions: "...",
     model: "...",
   });
   ```

2. **Register with main agent** by adding to `src/mastra/agents/main.agent.ts`:

   ```typescript
   agents: {
     quranAgent,
     tafseerAgent,
     newAgent,  // ← Add here
   }
   ```

3. **Register with Mastra** instance in `src/mastra/index.ts`:

   ```typescript
   agents: {
     [mainAgent.id]: mainAgent,
     [newAgent.id]: newAgent,  // ← Add here
   }
   ```

4. **Update main agent's routing rules** in the system prompt:
   ```
   ### MY NEW FEATURE → agent-newAgent
   **Indicators**: "...", "..."
   **Example**: "..."
   ```

### Adding a New Workflow

Follow the same pattern as adding a sub-agent, but:

- Add to `workflows` property (not `agents`)
- Generated tool name: `workflow-<workflowName>`
- Update routing rules accordingly

### Customizing User Profile Memory

Edit working memory template in `src/mastra/utils/memory.utils.ts`:

```typescript
template: `# User Profile Context
- **Name**: 
- **Location**: 
- **Language**: 
- **Your Custom Field Here**:
`;
```

## File Structure

```
src/mastra/
├── agents/
│   ├── main.agent.ts           ← Central orchestrator
│   ├── quran.agent.ts
│   ├── tafseer.agent.ts
│   ├── fatwas.agent.ts
│   └── prayer-times.agent.ts
├── workflows/
│   ├── quran.workflow.ts
│   ├── tafseer.workflow.ts
│   └── fatwas.workflow.ts
├── tools/
│   ├── quran.tool.ts           ← (Optional: standalone tools)
│   └── prayer-times.tool.ts
├── utils/
│   ├── memory.utils.ts         ← Centralized memory config
│   ├── agent.utils.ts
│   ├── logger.utils.ts
│   └── observability.utils.ts
├── public/
├── mcp/
└── index.ts                    ← Mastra initialization
```

## Testing in Studio

Run the development server:

```bash
npm run dev
```

In Studio (`http://localhost:4111`):

1. Select **main-agent** from agents list
2. Set memory context:
   - `resource`: "test-user"
   - `thread`: "test-session"
3. Send queries:
   - **Quran Query:** "Show me surah Al-Fatiha"
   - **Tafseer Query:** "What is the meaning of ayah 255 in surah 2?"
   - **Fatwa Query:** "Is it halal to eat shellfish?"
   - **Prayer Times:** "What are prayer times tomorrow?"
4. Observe in **Traces**:
   - Which tools orchestrator calls
   - Tool call parameters
   - Memory being read/updated
   - Nested sub-agent calls

## Key Design Decisions

### Why Mastra's Native Pattern?

Instead of creating custom wrapper tools, we use Mastra's built-in mechanism:

- **agents** property → Auto-converted to tools
- **workflows** property → Auto-converted to tools

**Advantages:**

- No custom wrapper code to maintain
- Automatic tool discovery by the model
- Consistent with Mastra best practices
- Less boilerplate

### Why Centralized Memory?

One memory instance for the orchestrator + sub-agents ensures:

- **Consistency:** All agents see same user context
- **Persistence:** No lost user info between calls
- **Personalization:** Apply preferences automatically
- **History:** Full conversation context available

### Why maxSteps: 10?

Allows the orchestrator to handle complex queries requiring multiple tool calls:

- Multi-intent queries (e.g., "Explain X and rule on Y")
- Parameter extraction + workflow execution
- Error recovery and retries

## Troubleshooting

### Memory Not Persisting

**Check:**

- File `/mastra.db` exists and is writable
- `storage` initialized in `index.ts`
- `memory` property set on `mainAgent`

### Sub-Agent Tool Not Found

**Check:**

- Agent defined in `agents` property of main agent
- Agent registered in Mastra `index.ts`
- Tool name matches system prompt (e.g., `agent-quranAgent`)

### User Context Lost

**Check:**

- Using same `resource` ID for same user
- Using same `thread` ID for same conversation
- Memory properly attached to main agent

### Slow Responses

**Optimize:**

- Reduce `lastMessages` if storing too much history
- Simplify routing rules in system prompt
- Use faster model if available
- Monitor maxSteps execution

## Performance Tips

1. **Memory History:** Balance context vs. token usage
   - Default: 50 messages
   - For short conversations: 10-20 messages
   - For long sessions: 50-100 messages

2. **Routing Clarity:** Clear, short indicators in routing rules
   - Reduces LLM processing time
   - Improves accuracy

3. **Tool Descriptions:** Keep them concise
   - Under 100 words each
   - Focus on primary use case

4. **System Prompt:** Well-structured with clear sections
   - Use headers and lists
   - Avoid walls of text

## Next Steps

1. **Test end-to-end:** Verify orchestrator routing with various queries
2. **Monitor:** Use Studio traces to understand decision-making
3. **Extend:** Add new sub-agents/workflows following the pattern
4. **Optimize:** Refine system prompt based on real usage patterns
5. **Scale:** Consider semantic recall or observational memory for complex use cases

---

**Architecture:** Centralized Orchestrator with Agents-as-Tools & Workflows-as-Tools  
**Memory Backend:** LibSQL (file-based persistence)  
**Version:** 2.0  
**Updated:** March 21, 2026
