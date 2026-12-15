---
repo: "alexei-led/claude-router"
name: "claude-router"
description: "Claude Code plugin that picks the model and effort for each turn (micro, low, medium, or high tier), advised by Jev, Clef, OpenAI, or a local Ollama classifier."
readmeQualityOk: true
url: "https://github.com/alexei-led/claude-router"
language: "JavaScript"
languages: ["JavaScript"]
languagePcts: [97]
topics: ["anthropic", "claude", "claude-code", "jev", "llm", "model-routing", "plugin", "typesafe", "clef", "cloudflare"]
stars: 80
forks: 11
openIssues: 0
closedIssues: 2
watchers: 0
contributors: 3
recentReleases: 10
createdAt: "2026-09-22T13:02:07Z"
lastCommitAt: "2026-12-15T10:06:27Z"
lastReleaseAt: "2026-09-23T10:56:50Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 100
undervaluedScore: 40
maintainers: ["alexei-led"]
openGraphImageUrl: "https://opengraph.githubassets.com/63d0585006002f96b0430f57d32bf6d27c9f72e91e1ab6d9e534f5595277fec2/alexei-led/claude-router"
---

# Claude Model Router

**A Claude Code plugin that picks a fitting model and effort for each turn, and shows its choice above your prompt.**

## The problem

Claude Code runs every turn on the model you selected. A commit message gets the same model and effort as a race condition. You can change the model by hand, but then you decide on every prompt, and each change can rebuild the prompt cache.

## How Router solves it

```mermaid
flowchart LR
  P["Your prompt"] --> C["Classifier<br/>how hard?<br/>what kind?"]
  C --> R["Router<br/>is a switch worth it?"]
  R --> M["Claude Code<br/>sends model<br/>and effort"]
  M --> B["Band shows<br/>model and<br/>reason"]
  classDef core fill:#ecfdf5,stroke:#059669,color:#064e3b
  classDef ext fill:#eef2ff,stroke:#6366f1,color:#1e1b4b
  classDef stay fill:#f1f5f9,stroke:#64748b,color:#0f172a
  class R,B core
  class C ext
  class P,M stay
```
