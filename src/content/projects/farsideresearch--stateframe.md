---
repo: "FarsideResearch/StateFrame"
name: "StateFrame"
description: "Powerful open agent harness for long-running agents. No compaction. Every request rebuilt from a typed state frame so prompts stay within a fixed budget no matter how long the task runs. Built and measured on real software engineering work. AGPL-3.0 or commercial license."
readmeQualityOk: true
url: "https://github.com/FarsideResearch/StateFrame"
homepage: "https://farsideresearch.com"
language: "Python"
languages: ["Python"]
languagePcts: [100]
topics: ["agentic-ai", "agentic-coding", "agents", "ai", "harness", "harness-ai", "harness-engineering", "harness-execution-layer", "harness-framework", "llm"]
stars: 7
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 10
createdAt: "2026-10-29T16:54:45Z"
lastCommitAt: "2026-12-28T14:41:03Z"
lastReleaseAt: "2026-11-02T02:07:05Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 90
undervaluedScore: 57
maintainers: ["FarsideResearch"]
openGraphImageUrl: "https://opengraph.githubassets.com/b0cae625d338f305c825b26de5207c60f7757568561b7e104ed7a13d9ea2c89b/FarsideResearch/StateFrame"
discussionCount: 0
---

# StateFrame

**Preview release.**

StateFrame is an Open Agent Engine for long-running agents, built and measured on software engineering work. It never sends chat history. Every request is built fresh from the system instructions, the tools, the task, a typed state frame that holds what the task needs right now, and the newest exchange. Earlier turns stay on your machine, in the run's own records.

## Why StateFrame

When you save another checkpoint, the engine can reuse files it has verified in the checkpoint pool. This reduces disk writes on long runs where most files stay unchanged. See [run storage](https://github.com/FarsideResearch/StateFrame/blob/HEAD/docs/guide/storage.md) for how to resume.

Each point says whether it is **measured** (we have the number) or **by design** (it follows from how requests are built; no benchmark yet).
