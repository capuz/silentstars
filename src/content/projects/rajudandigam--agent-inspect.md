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
stars: 229
forks: 68
openIssues: 13
closedIssues: 187
watchers: 23
contributors: 27
recentReleases: 10
createdAt: "2026-05-02T06:07:29Z"
lastCommitAt: "2027-01-01T02:06:30Z"
lastReleaseAt: "2026-11-18T01:37:00Z"
status: "thriving"
tags: ["needs_contributors", "release_machine"]
healthScore: 98
undervaluedScore: 39
maintainers: ["rajudandigam", "github-actions[bot]", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/594a33e1b0d3a8f98d87305ca593460bf8ddbbb3a65e6a2b1bf8533e56bb414e/rajudandigam/agent-inspect"
discussionCount: 6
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
