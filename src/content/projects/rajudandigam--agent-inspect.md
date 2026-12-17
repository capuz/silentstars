---
repo: "rajudandigam/agent-inspect"
name: "agent-inspect"
description: "Local evidence debugger and trajectory-test toolkit for TypeScript AI agents: inspect causal runs, catch wrong tool paths in CI, and share safe offline evidence."
readmeQualityOk: true
url: "https://github.com/rajudandigam/agent-inspect"
homepage: "https://agentinspect.vercel.app"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [90]
topics: ["observability", "typescript", "ai-agents", "cli", "debugging", "devtools", "evidence", "jsonl", "langchain", "langgraph"]
stars: 225
forks: 62
openIssues: 11
closedIssues: 183
watchers: 24
contributors: 24
recentReleases: 0
createdAt: "2026-05-02T06:07:29Z"
lastCommitAt: "2026-12-17T22:35:20Z"
lastReleaseAt: "2026-06-24T19:23:03Z"
status: "thriving"
tags: ["needs_contributors"]
healthScore: 98
undervaluedScore: 34
maintainers: ["rajudandigam", "github-actions[bot]", "connect-abdullah"]
openGraphImageUrl: "https://opengraph.githubassets.com/f7fe83e31d6be50c544f3b1a118968d8ec34ab0a7e5fd4c88388389f7c384d9f/rajudandigam/agent-inspect"
discussionCount: 5
promoted: true
postedAt: "2026-12-16T02:22:02.125Z"
---

See what your agent did.<br>
  Catch the wrong path in CI.<br>
  Keep the evidence local.

  AgentInspect turns TypeScript agent runs into readable execution trees,
  deterministic trajectory checks, and portable Evidence v2—without requiring
  an account, collector, or default upload.

**Support level:** Stable — see [SUPPORT-LEVELS.md](https://github.com/rajudandigam/agent-inspect/blob/HEAD/docs/SUPPORT-LEVELS.md). Network behavior: [NETWORK-BEHAVIOR.md](https://github.com/rajudandigam/agent-inspect/blob/HEAD/docs/NETWORK-BEHAVIOR.md).

```bash
npm install agent-inspect
```

Agent code rarely fails as one function call. It plans, retrieves, calls tools, invokes a model, retries, and produces side effects. Flat logs show fragments. AgentInspect keeps the run as local JSONL and gives you one evidence loop from the same trace.

## One trace. Three jobs.

### Debug — read the execution path

See nested steps, tool calls, LLM calls, model and token metadata, durations, errors, and the first causal failure without sending the trace to an AgentInspect service.
