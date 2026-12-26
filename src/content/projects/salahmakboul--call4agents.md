---
repo: "salahmakboul/call4agents"
name: "call4agents"
description: "Security for AI agents' real actions. Approved tool calls run at most once, even after a crash; approvals bound to the exact call. Python, no dependencies. Works with LangGraph, Pydantic AI, the OpenAI Agents SDK, MCP and plain Python."
readmeQualityOk: true
url: "https://github.com/salahmakboul/call4agents"
homepage: "https://salahmakboul.github.io/call4agents/research/"
language: "Python"
languages: ["Python"]
languagePcts: [87]
topics: ["ai-agents", "crash-recovery", "human-in-the-loop", "idempotency", "langgraph", "llm-tools", "mcp", "openai-agents", "pydantic-ai", "python"]
stars: 5
forks: 3
openIssues: 2
closedIssues: 3
watchers: 0
contributors: 5
recentReleases: 10
createdAt: "2026-10-16T14:11:42Z"
lastCommitAt: "2026-12-26T12:02:56Z"
lastReleaseAt: "2026-11-11T09:29:56Z"
status: "thriving"
tags: ["solo_builder", "needs_contributors", "hidden_gem", "release_machine"]
healthScore: 92
undervaluedScore: 71
maintainers: ["salahmakboul", "joaorabuge"]
openGraphImageUrl: "https://opengraph.githubassets.com/f787919319f06df5d0689b10edb5927abf3b67be62a71677a940dcefc6f6bee6/salahmakboul/call4agents"
discussionCount: 2
---

# Call4Agents

**Stop AI agents from repeating an action after a crash, retry or resume.**

AI agents now pay, book, refund and send emails. When a program crashes and the agent retries, an approved action can run twice: two payments, two emails, two bookings.
We measured it: one approval, one crash, two payments, in LangGraph, Pydantic AI, the OpenAI Agents SDK, Google ADK and Microsoft Agent Framework.
Call4Agents gives you one yes, one payment, even after a crash, and one command to test your own agent. [Why this matters](https://github.com/salahmakboul/call4agents/blob/HEAD/docs/WHY_IT_MATTERS.md) · [Research](https://github.com/salahmakboul/call4agents/blob/HEAD/docs/RESEARCH.md)

```
pip install call4agents && call4agents crashtest --demo
```

---

**One yes, one payment, even after a crash.** Call4Agents makes the actions of a Python agent safe to retry. You add it to the agent you already
have: LangGraph, Pydantic AI, the OpenAI Agents SDK, Google ADK, Microsoft Agent Framework, CrewAI, LlamaIndex,
smolagents, an MCP server, or plain Python. It does not replace any of them.
