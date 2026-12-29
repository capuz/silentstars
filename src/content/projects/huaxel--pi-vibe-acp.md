---
repo: "huaxel/pi-vibe-acp"
name: "pi-vibe-acp"
description: "Mistral Vibe delegation for Pi: run Vibe's own agent over ACP (vibe-acp) from a tool, with streaming, permission control, and token accounting."
readmeQualityOk: true
url: "https://github.com/huaxel/pi-vibe-acp"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [94]
topics: ["acp", "agent-client-protocol", "coding-agents", "mistral", "mistral-vibe", "pi", "pi-coding-agent", "typescript"]
stars: 5
forks: 10
openIssues: 1
closedIssues: 2
watchers: 1
contributors: 8
recentReleases: 0
createdAt: "2026-11-25T10:08:02Z"
lastCommitAt: "2026-12-29T22:53:54Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "fork_magnet"]
healthScore: 93
undervaluedScore: 65
maintainers: ["huaxel", "andornaut", "daveHylde"]
openGraphImageUrl: "https://opengraph.githubassets.com/86bc14aa599236121231e672f8f4dd07184559970ae20b82060075de50b14287/huaxel/pi-vibe-acp"
---

# pi-vibe-acp

Mistral Vibe for [Pi](https://pi.dev), over the
[Agent Client Protocol](https://agentclientprotocol.com/overview/clients) (`vibe-acp`).

Works in two ways:

1. **Pi-native provider (`vibe`)**: whatever models your installed `vibe-acp` advertises appear directly in Pi's `/model` picker with per-model thinking levels, live streaming, and warm multi-turn ACP session reuse. The list is discovered from the binary, never hardcoded, so it follows Vibe upgrades instead of drifting from them.
2. **Delegation tool (`vibe`)**: hand a self-contained task to `vibe-acp` from any other model in Pi; Vibe runs its own agent loop with its own tools in the given directory and returns its final message plus token counts.

```text
pi (/model → vibe/*) ── warm ACP session ──▶ vibe-acp ──▶ Mistral models
pi (vibe tool)       ── one-shot ACP run ──▶ vibe-acp ──▶ Mistral models
```

## Why

Two independent reasons, useful separately:
