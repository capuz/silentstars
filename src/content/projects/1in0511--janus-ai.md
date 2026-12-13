---
repo: "1in0511/janus-ai"
name: "janus-ai"
description: "Desktop agent built on a rebuilt-frame context architecture: bounded context, lossless history, no compaction."
readmeQualityOk: true
url: "https://github.com/1in0511/janus-ai"
language: "Rust"
languages: ["Rust"]
languagePcts: [99]
topics: ["agent-memory", "ai-agent", "coding-agent", "context-engineering", "cross-platform", "desktop-app", "llm", "long-context", "rust", "tool-calling"]
stars: 6
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 3
createdAt: "2026-12-01T00:34:32Z"
lastCommitAt: "2026-12-13T19:22:41Z"
lastReleaseAt: "2026-12-11T02:54:31Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem"]
healthScore: 80
undervaluedScore: 54
maintainers: ["1in0511"]
openGraphImageUrl: "https://opengraph.githubassets.com/6134af8ba0faa29dabbfb5b19e304bad7030cf092913957ab54711c8fe1cec42/1in0511/janus-ai"
---

## Highlights

- **Rebuilt, not appended**: in a workspace chat the model never sees an ever-growing transcript. Before every call it gets a freshly assembled, bounded frame: the current request, the last two exchanges, an index of earlier requests, and this request's tool rounds.
- **No compaction, nothing dropped**: earlier requests, replies and tool results are kept verbatim on your machine. When the frame would overflow, only the oldest rounds fold into one-line labels; no summary ever replaces the original.
- **One `recall` reaches everything**: fetch the original by reference (`tool:N`, `request:N`, `request:N/tool:M`), or search the whole history line by line and read on from any match, such as the error in a long build log.
- **Rules stated once stay in force**: earlier requests remain in the index nearly verbatim, and when it fills up the first requests, where rules are usually given, are kept alongside the newest.
- **Cache-friendly**: within a request the fold point only moves forward, keeping the prefix stable; with a per-conversation cache key, consecutive rounds hit the provider's prompt cache.
