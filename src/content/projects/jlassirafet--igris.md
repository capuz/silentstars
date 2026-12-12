---
repo: "JlassiRafet/IGris"
name: "IGris"
description: "Multi-agent orchestrator for your terminal: a decision layer judges risk, one agent builds, another reviews, your own tests decide. Ask from any device through a chat assistant."
readmeQualityOk: true
url: "https://github.com/JlassiRafet/IGris"
language: "Rust"
languages: ["Rust"]
languagePcts: [93]
topics: ["agents", "claude-code", "codex", "herdr", "orchestration", "rust", "ai-agents", "cli", "coding-agents", "developer-tools"]
stars: 7
forks: 1
openIssues: 17
closedIssues: 81
watchers: 0
contributors: 3
recentReleases: 6
createdAt: "2026-11-17T15:33:02Z"
lastCommitAt: "2026-12-12T21:25:24Z"
lastReleaseAt: "2026-12-08T10:41:01Z"
status: "newborn"
tags: ["solo_builder", "needs_contributors", "hidden_gem", "release_machine"]
healthScore: 96
undervaluedScore: 60
maintainers: ["JlassiRafet", "Yasine8710"]
openGraphImageUrl: "https://opengraph.githubassets.com/739a38a3da1f53845a62879f02696e2694ec03f1774642563ca599de7135d738/JlassiRafet/IGris"
---

IGris runs a small team of AI coding agents and keeps them honest. You give it a task. One agent builds it in its own git worktree, another reviews the diff, and a command you choose (`cargo test`, `npm test`, anything) decides if the work is done. Risky work waits for your yes.

- **One pipeline:** ask, decide, build, review, check, report.
- **A decision layer judges risk first:** built-in rules by default, or a small local or hosted model that can only raise the risk, never lower it.
- **One agent is enough:** it reviews its own work in a fresh session. Two different agents are better.
- **Your tests decide:** done means an approving review and a passing check command.
- **Risky work asks first:** only the commit that was reviewed and checked can be merged.
- **Your own subscriptions:** IGris does not resell or proxy any model, and it has no telemetry.
- **Ask from any device:** connect a chat assistant and send tasks from your phone while the work runs on your machine.
- **One command installs it, nine questions set it up.**

## Install

No Rust and no administrator rights needed. The installer checks the download's SHA-256.

**macOS and Linux**
