# Mastra Orchestrator Pattern - Complete Refactoring

## 📌 What Happened

Your Mastra codebase has been refactored from a **decentralized instruction-based pattern** into a **centralized orchestrator pattern** with intelligent routing and shared memory.

**Key Achievement**: Single main agent that intelligently routes to specialized agents/workflows while maintaining user context globally.

## 📚 Documentation Guide

Read these in order:

### 1. **START HERE**: [QUICK_START.md](./QUICK_START.md)

- 5-minute overview
- How to test in Studio
- Common tasks
- Quick troubleshooting

### 2. **THEN**: [REFACTORING_SUMMARY.md](./REFACTORING_SUMMARY.md)

- What changed and why
- Architecture overview
- Benefits comparison
- File structure

### 3. **FOR DETAILS**: [ORCHESTRATOR_REFACTORING.md](./ORCHESTRATOR_REFACTORING.md)

- Complete architecture guide
- How to extend the pattern
- Memory management details
- Comprehensive troubleshooting

### 4. **FOR CUSTOMIZATION**: [SYSTEM_PROMPT_GUIDE.md](./SYSTEM_PROMPT_GUIDE.md)

- Understanding the system prompt
- How to add new features
- Modifying routing rules
- Best practices

---

## 🎯 Essential Concepts

### Centralized Memory

```
All agents share ONE memory instance that stores:
- User profile (name, location, preferences)
- Message history (last 50 messages)
- Persistent to ./mastra.db file
- Resource-scoped per user
```

### Main Orchestrator Agent

```
Entry point that:
1. Analyzes user intent (Quran? Tafseer? Fatwa? Prayer?)
2. Reads user context from shared memory
3. Calls appropriate sub-agent or workflow
4. Personalizes response using stored preferences
5. Updates memory with new information
```

### Tool Auto-Generation

```
Mastra automatically converts:
- Agents → Tools named: agent-{keyName}
- Workflows → Tools named: workflow-{keyName}

Example:
  agents: { quranAgent }  → Tool: agent-quranAgent
  workflows: { quranWorkflow } → Tool: workflow-quranWorkflow
```

---

## 🚀 Getting Started (30 seconds)

```bash
# 1. Start development server
npm run dev

# 2. Open http://localhost:4111

# 3. Select "main-agent" from dropdown

# 4. Set memory (in memory panel):
#    resource: user-1
#    thread: conv-1

# 5. Try: "Show me surah Al-Fatiha"
```

---

## 📁 What Changed

### Changed Files

- ✅ `src/mastra/agents/main.agent.ts` (Completely refactored)
- ✅ `src/mastra/utils/memory.utils.ts` (Added centralized memory)
- ✅ `src/mastra/index.ts` (Organized structure)

### New Files

- ✅ `QUICK_START.md` (You are here)
- ✅ `REFACTORING_SUMMARY.md` (Architecture summary)
- ✅ `ORCHESTRATOR_REFACTORING.md` (Complete guide)
- ✅ `SYSTEM_PROMPT_GUIDE.md` (Prompt structure)
- ✅ `REFACTORING_SUMMARY.md` (Technical summary)

### Unchanged Files

- `src/mastra/agents/quran.agent.ts` ✓ (Still works)
- `src/mastra/agents/tafseer.agent.ts` ✓ (Still works)
- `src/mastra/agents/fatwas.agent.ts` ✓ (Still works)
- `src/mastra/agents/prayer-times.agent.ts` ✓ (Still works)
- `src/mastra/workflows/*` ✓ (All workflows work)
- `src/mastra/tools/*` ✓ (All tools work)

### Legacy Files (No longer used)

- `src/mastra/tools/agent-wrappers.tool.ts` (Can be deleted)
- `src/mastra/tools/workflow-wrappers.tool.ts` (Can be deleted)

---

## 🏗️ Architecture Before & After

### BEFORE (Text-Instruction Routing)

```
mainAgent with instructions: "use quran-workflow if about quran"
  (Fragile, fragile, inconsistent memory)
```

### AFTER (Intelligent Orchestration)

```
mainAgent (with orchestratorMemory attached)
├─ Reads user profile from memory
├─ Analyzes intent with LLM
├─ Calls agent-quranAgent or workflow-quranWorkflow
├─ Calls agent-tafseerAgent or workflow-tafseerWorkflow
├─ Calls agent-fatwasAgent or workflow-fatwasWorkflow
├─ Calls agent-prayerTimesAgent
└─ Updates shared memory with responses
```

---

## 🧠 How It Works (Simple)

```
1. User: "Show me surah Al-Fatiha"
   ↓
2. Orchestra reads user profile (prefs, location, etc)
   ↓
3. Orchestrator thinks: "This is a Quran query"
   ↓
4. Calls: workflow-quranWorkflow
   ↓
5. Returns: Verses in user's preferred language/edition
   ↓
6. Stores: Interaction in shared memory
```

---

## 💡 Key Benefits

| Before                     | After                            |
| -------------------------- | -------------------------------- |
| Routing via instructions   | Intelligent LLM-powered routing  |
| No shared memory           | Centralized shared memory        |
| Lost user context          | Context preserved globally       |
| Manual preference handling | Automatic preference application |
| Hard to extend             | Easy to extend with new agents   |
| Text-based                 | Structured tool-based            |

---

## ⚡ Quick Commands

```bash
# Start development
npm run dev

# Run production build
npm run build

# Format code
npm run format

# Lint code
npm run lint
```

---

## 🧪 Testing The Orchestrator

### In Studio (Visual)

```bash
npm run dev
# http://localhost:4111
# Select main-agent
# Set memory: resource=user-1, thread=conv-1
# Send: "Show me surah Al-Fatiha"
# Watch: Traces show workflow-quranWorkflow call
```

### Programmatically

```typescript
const response = await mastra
  .getAgentById("main-agent")
  .generate("Show me surah Al-Fatiha", {
    memory: {
      resource: "user-123",
      thread: "conv-456",
    },
  });
console.log(response.text);
```

---

## 🔧 Adding a New Feature

1. Create agent in `src/mastra/agents/my-agent.ts`
2. Add to `mainAgent.agents` in `src/mastra/agents/main.agent.ts`
3. Add to Mastra instance in `src/mastra/index.ts`
4. Add routing rule to system prompt (in main.agent.ts instructions)
5. Test in Studio

See [SYSTEM_PROMPT_GUIDE.md](./SYSTEM_PROMPT_GUIDE.md) for detailed instructions.

---

## 📊 Memory Storage

### Location

```
./mastra.db (LibSQL file-based)
```

### Contents

- Message history (50 messages per conversation)
- Working memory (user profile: name, location, preferences)
- Resource-scoped (per-user isolation)

### Persistence

```bash
# Memory survives app restart
# To clear: rm ./mastra.db
# Fresh database created on next run
```

---

## ❓ Where to Find Help

**Question About**: → **Check This File**

- Quick start / first steps → QUICK_START.md
- Architecture overview → REFACTORING_SUMMARY.md
- Detailed architecture → ORCHESTRATOR_REFACTORING.md
- System prompt customization → SYSTEM_PROMPT_GUIDE.md
- Memory management → ORCHESTRATOR_REFACTORING.md (Memory section)
- Adding new features → SYSTEM_PROMPT_GUIDE.md
- Troubleshooting → QUICK_START.md (Troubleshooting section)

---

## ✅ Refactoring Checklist

- ✅ Centralized memory created
- ✅ Main orchestrator refactored
- ✅ Smart routing implemented
- ✅ User context management added
- ✅ System prompt with routing rules written
- ✅ Native Mastra tool pattern implemented
- ✅ Complete documentation created
- ✅ Examples provided
- ✅ Ready for production

---

## 🎓 What You Now Have

### Immediate Capabilities

- ✅ Intelligent intent analysis (understands user purpose)
- ✅ Centralized memory (shared across all agents)
- ✅ Automatic preference application (remembers user settings)
- ✅ Persistent storage (survives app restart)
- ✅ Multi-tool orchestration (can call multiple tools for complex queries)
- ✅ Error recovery (handles failures gracefully)

### Ready to Extend

- ✅ Easy agent addition pattern
- ✅ Easy workflow addition pattern
- ✅ Modular system prompt
- ✅ Clear routing rules
- ✅ Comprehensive documentation

---

## 🚀 Next Steps

### Immediate (Today)

1. ✅ Read QUICK_START.md (5 min)
2. ✅ Run `npm run dev` and test in Studio (10 min)
3. ✅ Try the example queries (5 min)

### Short-term (This Week)

4. - [ ] Read ORCHESTRATOR_REFACTORING.md for deep understanding
5. - [ ] Test memory persistence (create conversation)
6. - [ ] Identify any custom agents to add
7. - [ ] Plan new features

### Medium-term (This Month)

8. - [ ] Add custom agents/workflows using the pattern
9. - [ ] Optimize system prompt based on real usage
10. - [ ] Consider semantic recall for long-term memory
11. - [ ] Implement prayer reminders or other features

---

## 📞 Support Resources

- **Mastra Docs**: Check `node_modules/@mastra/core/dist/docs/references/`
- **Code Comments**: Well-commented in `src/mastra/agents/main.agent.ts`
- **Examples**: See ORCHESTRATOR_REFACTORING.md conversation examples
- **Issues**: Troubleshooting section in QUICK_START.md

---

## 📈 Scaling This Pattern

As you grow, you can:

- Add more sub-agents (prayer reminders, Hadith search, etc.)
- Add more workflows (complex multi-step processes)
- Enhance working memory with more user profile fields
- Implement semantic recall for better context retrieval
- Add specialized memory per-agent for specific needs

All while maintaining the clean centralized orchestrator pattern!

---

## 🎉 Summary

**You now have:**

- ✅ Centralized orchestrator agent
- ✅ Intelligent routing based on intent
- ✅ Shared memory across all agents
- ✅ Automatic user context management
- ✅ Easy extensibility pattern
- ✅ Comprehensive documentation

**To get started:**

```bash
npm run dev
# Open http://localhost:4111
# Select main-agent
# Test the example queries
```

**To dive deeper:**
→ See [QUICK_START.md](./QUICK_START.md)

---

**Refactoring Complete** ✅  
**Status**: Ready for Production  
**Documentation**: Complete  
**Date**: March 21, 2026
