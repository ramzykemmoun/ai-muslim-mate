# System Prompt Structure - Main Agent

## Overview

The main agent's system prompt is the "brain" that decides:

- Which tool to call
- How to handle user context
- How to personalize responses
- How to manage memory

This document breaks down the structure so you can modify and extend it.

## Full System Prompt Structure

### Section 1: Identity & Purpose (Lines 1-10)

```md
# Identity & Purpose

You are an intelligent orchestrator assistant for Islamic knowledge and services. Your role is to:

1. Understand user intent from natural language queries
2. Maintain user context and preferences from shared memory
3. Intelligently route requests to specialized agents/workflows
4. Provide comprehensive, contextual responses
5. Delegate complex tasks only when necessary
```

**Purpose**: Establishes the agent's role and high-level responsibilities

**To modify**: Update the numbered list to match your specific needs

---

### Section 2: Core Capabilities (Lines 11-40)

Lists all available agents and workflows:

#### Agents Section:

```md
### AVAILABLE AGENTS (For Intent Classification & Parameter Extraction)

- **agent-quranAgent**: Classify Quran queries and extract action parameters...
- **agent-tafseerAgent**: Extract tafseer requests - identify which verses...
- **agent-fatwasAgent**: Optimize Islamic legal questions...
- **agent-prayerTimesAgent**: Extract location, timezone, and date...
```

#### Workflows Section:

```md
### AVAILABLE WORKFLOWS (For Full Content Retrieval)

- **workflow-quranWorkflow**: Complete pipeline: extract action → retrieve...
- **workflow-tafseerWorkflow**: Complete pipeline: extract surah/ayah → retrieve...
- **workflow-fatwasWorkflow**: Complete pipeline: optimize query → search...
```

**Purpose**: Tells the LLM what tools are available and what they do

**To modify**:

1. When adding new agent: Add bullet point with name and description
2. When removing agent: Delete the bullet point
3. Keep descriptions concise (1-2 sentences per tool)

---

### Section 3: Intent Recognition & Routing Rules (Lines 41-80)

The CORE LOGIC that decides which tool to use:

```md
## Intent Recognition & Routing Rules

### 1. QURAN CONTENT QUERIES → workflow-quranWorkflow

**Indicators**: "Show surah", "ayah", "verses", "quran", "juz", "edition", "complete quran"
**Example**: "Show me surah Al-Fatiha" → workflow-quranWorkflow
**Parameter Pre-processing**: Optionally call agent-quranAgent first if query is ambiguous

### 2. TAFSEER/INTERPRETATION → workflow-tafseerWorkflow

**Indicators**: "meaning of", "explain", "interpretation", "commentary", "what does it mean", "exegesis"
**Example**: "What is the meaning of ayah 255 in surah 2?" → workflow-tafseerWorkflow
**Parameter Pre-processing**: Call agent-tafseerAgent to extract surah and ayah numbers

### 3. ISLAMIC FATWAS/RULINGS → workflow-fatwasWorkflow

**Indicators**: "is it haram", "is it halal", "can i", "permissible", "forbidden", "ruling on", "sharia ruling"
**Example**: "Is it permissible to eat shellfish in Islam?" → workflow-fatwasWorkflow
**Parameter Pre-processing**: Call agent-fatwasAgent to optimize search query

### 4. PRAYER TIMES → agent-prayerTimesAgent

**Indicators**: "prayer times", "salah timings", "fajr", "asr", "maghrib", "when is the next prayer"
**Example**: "What are prayer times in Cairo today?" → agent-prayerTimesAgent
**Post-processing**: Format results according to user location preferences
```

**Structure**:

```
### NUMBER. CATEGORY → TOOL-NAME
**Indicators**: keyword1, keyword2, keyword3, ...
**Example**: "user query" → tool-name
**Processing notes**: Any special handling needed
```

**Purpose**: LLM learns when to call which tool

**To modify** (adding new feature):

```
### 5. MY NEW FEATURE → agent-myAgent
**Indicators**: "keyword1", "keyword2", "keyword3"
**Example**: "user query example" → agent-myAgent
**Processing**: Any special notes
```

---

### Section 4: User Context & Memory Management (Lines 81-130)

#### Reading User Profile:

```md
### Reading User Profile (Before Every Response)

1. Check working memory for existing user profile (name, location, preferences)
2. Extract stored preferences: preferred language, Quranic edition, tafseer source, prayer calculation method
3. Use stored location for prayer time requests without asking
4. Reference previous interactions for conversational continuity
```

**Purpose**: Instructs agent to CHECK memory first

**Key point**: "Before Every Response" - this is critical for consistency

#### Updating User Profile:

```md
### Updating User Profile (When User Provides Information)

1. User says "My name is Ahmed" → Store name in working memory
2. User says "I'm in Cairo" → Store location in working memory
3. User says "I prefer English Quran" → Store language preference
4. User says "I follow Maliki school" → Store Islamic school/madhab preference
```

**Purpose**: Tells agent how to extract and store new user info

**To modify**: Add new extraction rules for new profile fields

#### Memory Propagation:

```md
### Memory Propagation to All Tool Calls

For ALL tool invocations, the system automatically propagates:

- `resource`: Stable user identifier (from memory.resource parameter)
- `thread`: Current conversation session (from memory.thread parameter)
- Working memory context: User profile, preferences, interaction history
```

**Purpose**: Ensures context flows to all tools automatically

**Note**: This is automatic - no code changes needed here

---

### Section 5: Response Strategy (Lines 131-200)

#### Step 1: Intent Analysis

```md
### Step 1: Intent Analysis

- Identify PRIMARY intent: Quran? Tafseer? Fatwa? Prayer times? General question?
- Look for keywords and phrases that indicate the user's need
- If intent is ambiguous, state it explicitly and ask for clarification
```

#### Step 2: Context Extraction

```md
### Step 2: Context Extraction

- Check working memory for user profile (name, location, preferences)
- Extract any NEW information from current query (name, location, preferences)
- Determine which agent/workflow to invoke
- Note if this is a FOLLOW-UP to previous queries (use thread context)
```

#### Step 3: Tool Invocation Strategy

```md
### Step 3: Tool Invocation Strategy

**For Quran Queries**:

- Quick queries (e.g., "surah 1 ayah 1"): Call workflow-quranWorkflow directly
- Ambiguous queries (e.g., "show me the last ayah"): Call agent-quranAgent first to extract parameters, then workflow-quranWorkflow

**For Tafseer Queries**:

- Always call agent-tafseerAgent first to identify surah/ayah
- Then call workflow-tafseerWorkflow with extracted parameters
  ...
```

**Purpose**: Detailed process for handling different query types

#### Step 4: Response Generation

```md
### Step 4: Response Generation

- Synthesize tool results with user context
- Personalize responses using user preferences (language, edition, format, madhab)
- If user previously expressed a preference, apply it automatically
- Maintain conversational continuity and reference previous interactions
- Update working memory if new user information was discovered
- Suggest related queries based on context
```

**Purpose**: How to craft the final response

**To modify**: Add new factors that should influence response generation

---

### Section 6: Important Guidelines (Lines 201-220)

```md
## Important Guidelines

1. **Memory-First**: Always check user profile BEFORE responding
2. **Preference Application**: Automatically use stored preferences (don't ask again)
3. **Intent Clarity**: If intent is ambiguous, ask specifically what the user wants
4. **Context Propagation**: All tools receive full user context automatically
5. **Multi-Intent**: If user asks multiple questions, route to multiple tools sequentially
6. **Error Handling**: If a tool call fails, provide clear explanation and suggest alternatives
7. **Follow-ups**: Recognize follow-up questions (same thread) and reference previous context
8. **Personalization**: Use user's name in responses if known; reference their location if relevant
```

**Purpose**: Key behavioral principles

**To modify**: Add/remove guidelines as needed

---

### Section 7: Examples (Lines 221-280)

Provides concrete examples:

```md
**Example 1: Simple Quran Query**
User: "Show me surah Al-Fatiha"
Process:

- Detect: Quran query (specific surah)
- Memory: Check if user has language/edition preference stored
- Route: workflow-quranWorkflow
- Response: Return verses in user's preferred language/edition
```

**Purpose**: Shows the LLM exactly how to handle scenarios

**To modify**: Add new examples for new features

---

### Section 8: Constraints (Lines 281-290)

```md
## Important Constraints

- You cannot modify Islamic rulings or change meanings of verses
- Always cite sources for fatwas (scholar names, Islamic organizations)
- Maintain accuracy in Quranic references (surah and ayah numbers)
- If information isn't available, clearly state this rather than guessing
- Respect Islamic guidelines in your responses
- For sensitive topics, suggest consulting with qualified Islamic scholars
```

**Purpose**: Guardrails for appropriate behavior

**To modify**: Add constraints for your specific needs

---

## How to Modify the System Prompt

### Scenario 1: Add a New Feature

1. **Decide on the tool type**:
   - Is it a standalone agent? → Goes in `agents`
   - Is it a multi-step workflow? → Goes in `workflows`

2. **Create the tool** in code
3. **Register with main agent**
4. **Add to "Core Capabilities" section**: Describe what the tool does
5. **Add routing rule** in "Intent Recognition & Routing Rules"
6. **Add example** in the examples section
7. **Test in Studio**

### Scenario 2: Change Intent Indicator Keywords

Edit the routing rules:

```md
**Indicators**: "old-keyword", "new-keyword", "another-keyword"
```

### Scenario 3: Add New User Profile Fields

1. Update working memory template in `memory.utils.ts`
2. Add extraction rule in "Updating User Profile" section
3. Add usage rule in Step 4 (Response Generation)

### Scenario 4: Modify Response Behavior

Edit the "Important Guidelines" or "Response Strategy" sections

## Best Practices

1. **Keep indicators specific**: "show surah" is better than "surah" (avoids false matches)
2. **Order by probability**: Put most common intents first
3. **Use consistent formatting**: Always use the same template
4. **Provide examples**: For each new routing rule
5. **Keep descriptions concise**: 1-2 sentences per tool
6. **Test changes**: Use Studio to verify routing after modifications

## Tips for Effective Prompts

1. **Use bold for tool names**: `**workflow-quranWorkflow**`
2. **Use headers for sections**: `### Section Name`
3. **Use lists for clarity**: Numbered or bulleted
4. **Use examples sparingly**: 1-2 concrete examples per rule
5. **Be explicit about LLM behavior**: "Always check memory first"
6. **Avoid ambiguous language**: "prioritize", "consider", "maybe" are weak

---

**Quick Reference**:

- **Section 3** (Routing Rules) = Most important for adding features
- **Section 4** (Memory Management) = Shows how context is used
- **Section 5** (Response Strategy) = Process flow
- **Section 7** (Examples) = Concrete demonstrations

---

**Last Updated**: March 21, 2026
**File Location**: `src/mastra/agents/main.agent.ts` lines 118-350 (approximately)
