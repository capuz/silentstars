---
repo: "gerardogrisolini/ZenCODE"
name: "ZenCODE"
description: "Native-Swift coding agent for the terminal and ACP. One binary, no Node runtime — customizable tools, parallel agentic workflows with capability-based model bindings. macOS, Linux, and WSL, down to a Raspberry Pi."
readmeQualityOk: true
url: "https://github.com/gerardogrisolini/ZenCODE"
homepage: "https://github.com/gerardogrisolini/ZenCODE/blob/main/Docs/why-zen.md"
language: "Swift"
languages: ["Swift"]
languagePcts: [99]
topics: ["acp", "agentic-coding", "cli", "coding-agent", "coding-assistant", "developer-tools", "llm-agent", "openai-compatible", "swift", "terminal"]
stars: 13
forks: 1
openIssues: 0
closedIssues: 0
watchers: 2
contributors: 1
recentReleases: 0
createdAt: "2026-06-30T10:12:04Z"
lastCommitAt: "2026-12-09T17:14:12Z"
lastReleaseAt: "2026-07-31T18:02:25Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 90
undervaluedScore: 44
maintainers: ["gerardogrisolini"]
openGraphImageUrl: "https://opengraph.githubassets.com/e90d67e2da525128ae09860a8dccd42eed3107b71ce015c1f312aad185aa9bc3/gerardogrisolini/ZenCODE"
---

**ZenCODE** is a native-Swift coding agent built around three ideas: sub-agents you
can talk to while they work, routing each task to the cheapest model strong enough
for it, and tools built on request as compiled Swift packages. It is one native
binary with no Node runtime, for the terminal and for ACP clients, including
Xcode 27, and it runs on macOS, Linux, and Windows (via WSL), all the way down to a
Raspberry Pi. Bring any OpenAI-compatible API key, run a local
[DS4](https://github.com/antirez/ds4) model in-process from an existing checkout,
or sign in with your existing ChatGPT or Claude subscription.

*Two Developer sub-agents work in parallel on a Swift package, agree on the API in the shared chat (with an `@all` reply from the operator), and the coordinator verifies the result with `swift test`.*
