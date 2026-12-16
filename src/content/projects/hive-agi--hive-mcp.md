---
repo: "hive-agi/hive-mcp"
name: "hive-mcp"
description: "MCP server for hive-framework development. A memory and agentic coordination solution."
readmeQualityOk: true
url: "https://github.com/hive-agi/hive-mcp"
homepage: "https://hive-mcp.com"
language: "Clojure"
languages: ["Clojure"]
languagePcts: [99]
topics: ["ai", "ai-agents", "coordination", "llms", "memory", "clojure", "emacs", "knowledge-graph", "mcp", "model-context-protocol"]
stars: 31
forks: 3
openIssues: 0
closedIssues: 0
watchers: 1
contributors: 3
recentReleases: 0
createdAt: "2025-12-23T17:23:20Z"
lastCommitAt: "2026-12-16T16:42:39Z"
lastReleaseAt: "2026-02-25T21:49:55Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 90
undervaluedScore: 53
maintainers: ["BuddhiLW"]
openGraphImageUrl: "https://opengraph.githubassets.com/8b464971ce4628944ea70b670db453289b0cbe0e4db4de8886828c67df4a9891/hive-agi/hive-mcp"
---

# hive-mcp

**Your AI finally remembers.**

---

## The Problem

You explain your codebase to Claude. Architecture, constraints, patterns. Then you hit the context limit. New session. **Claude forgets everything.**

## The Solution

```
Session 1                         Session 2
───────────────────────────────────────────────────
You: "Our auth uses JWT..."       You: catch me up
Claude: *learns*                  Claude: "I remember:
         ↓                         - Auth uses JWT with refresh
    *wrap up*                      - Convention: validate at boundaries
         ↓                         What should we work on?"
    [Memory]  ────────────────►
```

Persistent, project-scoped memory with semantic search. Conventions, decisions, snippets — stored locally, never forgotten.

### The two rituals

**Catch up** — reconstruct everything at the start of a session:

> hive `project workflow catchup` using pwd as dir

**Wrap up** — crystallize what you learned before you lose it:

> make memories on all learnings this session, kg connect them, sync kanban, create remaining kanban tasks if any, and `workflow wrap`. Can use `multi` command to do all at once.
