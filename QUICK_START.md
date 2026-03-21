# Quick Start - Using Your New Orchestrator

## 📝 Quick Overview

You now have a **centralized orchestrator agent** that:

- Understands user intent automatically (Quran? Tafseer? Fatwa? Prayer times?)
- Maintains shared user context (name, location, preferences)
- Routes intelligently to specialized agents/workflows
- Personlaizes responses based on stored preferences

## 🚀 First Steps

### 1. Start the Development Server

```bash
npm run dev
```

This starts Mastra Studio at `http://localhost:4111`

### 2. Test in Studio

1. Open `http://localhost:4111` in your browser
2. Select **main-agent** from the agents dropdown
3. In the memory panel, set:
   - `resource`: `user-1`
   - `thread`: `conversation-1`
4. Try these queries:

**Quran Query:**

```
Show me surah Al-Fatiha
```

Expected: Orchestrator calls `workflow-quranWorkflow`

**Tafseer Query:**

```
What is the meaning of ayah 255 in surah 2?
```

Expected: Orchestrator calls `workflow-tafseerWorkflow`

**Fatwa Query:**

```
Is it permissible to eat shellfish in Islam?
```

Expected: Orchestrator calls `workflow-fatwasWorkflow`

**Prayer Times Query:**

```
What are prayer times in Cairo today?
```

Expected: Orchestrator calls `agent-prayerTimesAgent`

### 3. Build User Context

Try this conversation:

```
Message 1: "Hey, I'm Ahmed from Cairo. Show me surah Al-Ihlas."
Message 2: "What are prayer times tomorrow?"
```

Notice: In message 2, the orchestrator **remembers** you're from Cairo and doesn't ask.

## 💡 How It Works (Simple Explanation)

```
User: "Show me surah Al-Fatiha"
  ↓
Main Agent: "This is a Quran query. Let me use workflow-quranWorkflow."
  ↓
Workflow: "Send the Quranic verses."
  ↓
Main Agent: "Here's Al-Fatiha in your preferred language/edition."
```

## 🎯 Key Concepts

### Resource & Thread

```typescript
const response = await mainAgent.generate(query, {
  memory: {
    resource: "user-123", // stable user ID (never changes for same user)
    thread: "conversation-456", // session ID (different for new conversations)
  },
});
```

- **resource**: Same for all conversations with one user
- **thread**: Different for each new conversation

### Memory Persistence

- User information is stored in `mastra.db` file
- Survives app restart
- Per-user (isolated by resource ID)
- Shared across all agents

### Automatic Preferences

Tell the orchestrator once:

```
"I'm Ahmed from Cairo, and I prefer English edition of Quran"
```

Then it remembers and applies:

- Name: "Ahmed"
- Location: "Cairo"
- Language: "English"
- Edition: User-specified Quran edition

## 📚 Documentation

#### For Quick Reference

- **REFACTORING_SUMMARY.md** ← Start here
- **ORCHESTRATOR_REFACTORING.md** ← Deep dive

#### For Specific Topics

- **Memory**: See section in ORCHESTRATOR_REFACTORING.md
- **Extending the Pattern**: See section in ORCHESTRATOR_REFACTORING.md
- **Usage Examples**: See section in ORCHESTRATOR_REFACTORING.md

## 🔧 Common Tasks

### Add a New Agent

1. Create in `src/mastra/agents/myagent.ts`:

```typescript
export const myAgent = new Agent({
  id: "my-agent",
  name: "My Agent",
  instructions: "...",
  model: "groq/...",
});
```

2. Add to main agent in `src/mastra/agents/main.agent.ts`:

```typescript
agents: {
  quranAgent,
  myAgent,  // ← Add here
}
```

3. Add to Mastra in `src/mastra/index.ts`:

```typescript
agents: {
  [mainAgent.id]: mainAgent,
  [myAgent.id]: myAgent,  // ← Add here
}
```

4. Add routing rule in main agent's instructions:

```
### MY FEATURE → agent-myAgent
**Indicators**: "...", "..."
**Example**: "..."
```

### Add a New Workflow

Same steps but use `workflows` instead of `agents`.

### Clear Memory & Start Fresh

```bash
rm ./mastra.db
npm run dev
```

## ❓ Quick Troubleshooting

### "Agent not found" error

- Check agent is in `agents` property in main.agent.ts
- Check agent is registered in `index.ts`
- Check ID is correct

### Memory not persisting

- Check `mastra.db` file exists and is writable
- Check `orchestratorMemory` is attached to main agent
- Check `storage` is initialized in index.ts

### Tool not being called

- Check tool name matches in system prompt
- Tool names are generated from object key: `agent-{key}`, `workflow-{key}`
- Check memory scope (resource and thread)

## 📊 System Prompt Routing

The main agent uses these keywords to decide which tool to call:

| Intent           | Keywords                                      | Tool Called              |
| ---------------- | --------------------------------------------- | ------------------------ |
| **Quran**        | show surah, ayah, verses, edition             | workflow-quranWorkflow   |
| **Tafseer**      | meaning, explain, interpretation, commentary  | workflow-tafseerWorkflow |
| **Fatwa**        | is it haram, is it halal, permissible, ruling | workflow-fatwasWorkflow  |
| **Prayer Times** | prayer times, salah, fajr, asr                | agent-prayerTimesAgent   |

## 🎓 Architecture at a Glance

```
┌─────────────────────┐
│   USER QUERY        │
└──────────┬──────────┘
           ↓
┌─────────────────────────────────┐
│  MAIN AGENT ORCHESTRATOR        │
│  - Analyze intent               │
│  - Check user memory            │
│  - Choose tool to call          │
│  - Personalize response         │
└──────────┬──────────────────────┘
           ↓
    ┌──────┴──────┐
    ↓             ↓
┌─────────┐  ┌──────────────┐
│ Agents  │  │  Workflows   │
│ Tools   │  │  (Complex    │
│         │  │   pipelines) │
└────┬────┘  └──────┬───────┘
     │             │
     └──────┬──────┘
            ↓
    ┌──────────────────────────┐
    │ CENTRALIZED MEMORY       │
    │ - Message history        │
    │ - User profile           │
    │ - Preferences            │
    │ (saved to mastra.db)     │
    └──────────────────────────┘
```

## 📞 Support

If you need help:

1. **Architecture questions**: See ORCHESTRATOR_REFACTORING.md
2. **Setup issues**: Check troubleshooting section above
3. **Mastra documentation**: Check `node_modules/@mastra/core/dist/docs/references/`
4. **System prompt details**: Open `src/mastra/agents/main.agent.ts` and read the instructions

## ✨ What's Next?

1. **Test thoroughly** in Studio
2. **Add your custom agents/workflows** using the pattern
3. **Monitor traces** to see how routing decisions are made
4. **Refine the system prompt** based on real usage
5. **Consider advanced features**:
   - Semantic recall for long-term memory
   - Observational memory for conversation compression
   - Custom scorers for routing quality

---

**Ready to go!** Start with `npm run dev` 🚀
