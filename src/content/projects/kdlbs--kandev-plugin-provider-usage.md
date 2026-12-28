---
repo: "kdlbs/kandev-plugin-provider-usage"
name: "kandev-plugin-provider-usage"
description: "kandev plugin: subscription usage across agent providers (codexbar + Augment Analytics) in the chat top bar"
readmeQualityOk: true
url: "https://github.com/kdlbs/kandev-plugin-provider-usage"
homepage: "https://github.com/kdlbs/kandev"
language: "Go"
languages: ["Go", "JavaScript"]
languagePcts: [63, 34]
stars: 5
forks: 7
openIssues: 0
closedIssues: 2
watchers: 0
contributors: 11
recentReleases: 0
createdAt: "2026-07-20T21:42:57Z"
lastCommitAt: "2026-12-28T13:35:54Z"
lastReleaseAt: "2026-08-07T18:14:29Z"
status: "thriving"
tags: ["hidden_gem", "fork_magnet"]
healthScore: 95
undervaluedScore: 77
maintainers: ["github-actions[bot]", "carlosflorencio", "jcfs"]
openGraphImageUrl: "https://opengraph.githubassets.com/464fb01c9663ec378d9a2d18c5c30cbe41d64a54b7b9865ada7deaf8700c72f3/kdlbs/kandev-plugin-provider-usage"
---

# kandev-provider-usage

A [kandev](https://github.com/kdlbs/kandev) plugin that shows **subscription
utilization** for your agent providers — how much of each rate-limit window
(5-hour / weekly / monthly …) is used, with reset times — in the shared page-wide
and session top bars and, when enabled, Kandev's global status bar. Data comes from the
[codexbar](https://github.com/steipete/codexbar) CLI (covers ~60 providers:
Claude, Codex/OpenAI, Antigravity, Copilot, Cursor, Devin, Grok, OpenCode, …),
plus Augment's own Analytics API and, when you turn them on, the Mistral billing
API with your existing Vibe login and the omp CLI's `omp usage`.

## Screenshots

**Settings → Plugins → Provider Usage** groups the providers detected on the
Kandev host. Each section shows its connection, plan or team, and percentage
used. Expand it for quota/reset details and its configuration controls.

Augment keeps its API token, account email, budget and plan unit alongside
monthly consumption:

The same provider sections adapt to the phone layout:
