---
repo: "libsmol/smol"
name: "smol"
description: "A CodeMode agent for your terminal and any ACP client"
readmeQualityOk: true
url: "https://github.com/libsmol/smol"
language: "Rust"
languages: ["Rust"]
languagePcts: [92]
stars: 5
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 10
createdAt: "2026-10-24T03:52:28Z"
lastCommitAt: "2026-12-10T15:46:56Z"
lastReleaseAt: "2026-10-31T04:07:07Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 89
undervaluedScore: 55
maintainers: ["libsmol"]
openGraphImageUrl: "https://opengraph.githubassets.com/7b6f7f98907f1fe07defe25da0d108fe8030347c50cdd25e32aebf3ae97e3d48/libsmol/smol"
---

# smol

A CodeMode agent for your terminal and any ACP client. The model gets one tool,
`eval`, and does everything by writing Python in a session that keeps its
variables, functions and imports from step to step.

Inspired by [smolagents](https://github.com/huggingface/smolagents).

A real run with DeepSeek on smol's own source:

## Why smol

- **CodeMode, natively.** Acting means writing code. One call can walk a
  directory, read a hundred files, call several tools, filter what comes back
  and print only what matters, where a tool-per-action agent would need dozens
  of round trips. Intermediate data stays in Python variables instead of
  passing through the context, so long tasks take far fewer turns and tokens.
- **Orchestration in code.** MCP servers show up as Python objects, so the
  model chains, batches, loops over and retries their tools with ordinary
  code, and keeps the results around for the next step.
- **One tool.** The model sees a single `eval(code)` tool. There is no menu of
  tools to choose from or route between; its attention goes to the task.
