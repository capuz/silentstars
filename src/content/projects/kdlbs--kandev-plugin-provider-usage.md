---
repo: "kdlbs/kandev-plugin-provider-usage"
name: "kandev-plugin-provider-usage"
description: "kandev plugin: subscription usage across agent providers (codexbar + Augment Analytics) in the chat top bar"
readmeQualityOk: true
url: "https://github.com/kdlbs/kandev-plugin-provider-usage"
homepage: "https://github.com/kdlbs/kandev"
language: "Go"
languages: ["Go", "JavaScript"]
languagePcts: [61, 35]
stars: 5
forks: 3
openIssues: 0
closedIssues: 2
watchers: 0
contributors: 9
recentReleases: 0
createdAt: "2026-07-20T21:42:57Z"
lastCommitAt: "2026-11-30T15:21:51Z"
lastReleaseAt: "2026-08-07T18:14:29Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 96
undervaluedScore: 70
maintainers: ["jcfs", "github-actions[bot]", "carlosflorencio"]
openGraphImageUrl: "https://opengraph.githubassets.com/464fb01c9663ec378d9a2d18c5c30cbe41d64a54b7b9865ada7deaf8700c72f3/kdlbs/kandev-plugin-provider-usage"
---

# kandev-provider-usage

A [kandev](https://github.com/kdlbs/kandev) plugin that shows **subscription
utilization** for your agent providers — how much of each rate-limit window
(5-hour / weekly / monthly …) is used, with reset times — in the shared page-wide
and session top bars and, when enabled, Kandev's global status bar. Data comes from the
[codexbar](https://github.com/steipete/codexbar) CLI (covers ~60 providers:
Claude, Codex/OpenAI, Antigravity, Copilot, Cursor, Devin, Grok, OpenCode, …)
plus Augment's own Analytics API.

## Screenshots

**Settings → Plugins → Provider Usage** groups the providers detected on the
Kandev host. Each section shows its connection, plan or team, and percentage
used. Expand it for quota/reset details and its configuration controls.

Augment keeps its API token, account email, budget and plan unit alongside
monthly consumption:

The same provider sections adapt to the phone layout:

These settings captures show version 0.8.2 installed in an isolated Kandev
instance, using synthetic accounts and usage. See the
[screenshot gallery and verification notes](https://github.com/kdlbs/kandev-plugin-provider-usage/blob/HEAD/docs/screenshots/README.md).
