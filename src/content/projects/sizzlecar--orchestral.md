---
repo: "sizzlecar/orchestral"
name: "orchestral"
description: "A runtime for reliable, interactive AI agents."
readmeQualityOk: true
url: "https://github.com/sizzlecar/orchestral"
homepage: "https://orch.pandaailabs.com"
language: "Rust"
languages: ["Rust"]
languagePcts: [96]
topics: ["agent", "mcp", "orchestrator", "skills"]
stars: 6
forks: 1
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 3
recentReleases: 1
createdAt: "2026-01-29T11:43:55Z"
lastCommitAt: "2026-12-27T07:48:59Z"
lastReleaseAt: "2026-10-17T15:18:03Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 90
undervaluedScore: 73
maintainers: ["sizzlecar"]
openGraphImageUrl: "https://opengraph.githubassets.com/94e4086720e1be2c425d6807a0ad2a17f5f61a811f05ba93417d5a634e99597c/sizzlecar/orchestral"
---

# Orchestral

**A runtime for reliable, interactive AI agents.**

Agents are the new processes. Orchestral is the runtime.

[Website](https://orch.pandaailabs.com) · [中文](https://github.com/sizzlecar/orchestral/blob/HEAD/README.zh-CN.md)

## See it in action

One local model. Three Orchestral terminals inspecting code, fixing bugs, and
running tests concurrently.

[Watch the English demo](https://ferrum-downloads.pandaailabs.com/v0.3.1/ferrum-orch-three-agents.mp4) · 50 seconds · 8× speed.

Ferrum is an optional local model server for this example, not an Orchestral
dependency. Orchestral also connects to other OpenAI-compatible providers.

**Upgrading to 0.6.0**

Finish pending tasks with the original executable and configuration. Keep a backup of the workspace and session data. The official 0.5.0 CLI cannot resume built-in Agent sessions after 0.6.0 writes to them. If you switch back, use a new session or one untouched by 0.6.0. Reopen newer sessions with 0.6.0.

On macOS (Apple Silicon) or Linux (x86_64), install the latest releases:

```sh
curl -fsSL https://ferrum.pandaailabs.com/install.sh | sh
curl -fsSL https://orch.pandaailabs.com/install.sh | sh
```
