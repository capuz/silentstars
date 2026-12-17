---
repo: "dkssudgo112/dynamic-immunity"
name: "dynamic-immunity"
description: "AI-assisted runtime defense for web services, AI agents, and enterprise systems. Learns from incidents and tests new defenses between attacks. Pre-release."
readmeQualityOk: true
url: "https://github.com/dkssudgo112/dynamic-immunity"
language: "Python"
languages: ["Python", "Rust"]
languagePcts: [77, 23]
topics: ["ai-agents", "ai-security", "claude-code", "llm-security", "mcp", "prompt-injection", "python", "runtime-security", "security", "waf"]
stars: 56
forks: 4
openIssues: 0
closedIssues: 4
watchers: 0
contributors: 2
recentReleases: 1
createdAt: "2026-12-11T08:41:14Z"
lastCommitAt: "2026-12-17T11:24:04Z"
lastReleaseAt: "2026-12-17T11:25:25Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem"]
healthScore: 90
undervaluedScore: 38
maintainers: ["dkssudgo112"]
openGraphImageUrl: "https://opengraph.githubassets.com/f2e2161f444586fe7cc6f51cca4ab4c19b25e61618eb78fb0f1ec1c9a37e83b6/dkssudgo112/dynamic-immunity"
---

# Dynamic Immunity

**English** · [한국어](https://github.com/dkssudgo112/dynamic-immunity/blob/HEAD/README.ko.md) · [0.0.3 pre-release](https://github.com/dkssudgo112/dynamic-immunity/blob/HEAD/CHANGELOG.md#003-pre-release) · Python 3.10+ · [Apache-2.0](https://github.com/dkssudgo112/dynamic-immunity/blob/HEAD/LICENSE)

Dynamic Immunity (DI) is an open-source runtime defense engine for web services, AI agents and enterprise systems. It can stop an HTTP request, a tool call or a Git push before the operation takes effect. **Decisions are local.** No request waits for a language model.

Defender works in the background to find rules that would have stopped a past incident while letting ordinary work continue. It can test those rules even when there are no new incidents. With a research model connected, it can also test changes to the way it learns rules.

[Quick start](#quick-start) · [Architecture](#how-it-works) · [Integrations](#integrations) · [Test server](#try-it-on-a-test-server) · [Research results](#research-results)
