---
repo: "kdlbs/kandev-plugin-session-cost"
name: "kandev-plugin-session-cost"
description: "kandev plugin: a chat-bar cost icon showing the current session's spend, cost-per-turn, and per-model breakdown (tokscale-powered)"
readmeQualityOk: true
url: "https://github.com/kdlbs/kandev-plugin-session-cost"
language: "JavaScript"
languages: ["JavaScript", "Go"]
languagePcts: [59, 29]
stars: 5
forks: 2
openIssues: 1
closedIssues: 1
watchers: 0
contributors: 5
recentReleases: 1
createdAt: "2026-07-19T22:58:12Z"
lastCommitAt: "2026-12-06T12:25:48Z"
lastReleaseAt: "2026-09-30T22:08:37Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 80
undervaluedScore: 35
maintainers: ["carlosflorencio", "github-actions[bot]", "jcfs"]
openGraphImageUrl: "https://opengraph.githubassets.com/8ed0835409e673f79561cf41f63c2312ddd24eb918d77f42e8d2c02c2d69befe/kdlbs/kandev-plugin-session-cost"
---

# Session Cost

A [Kandev](https://github.com/kdlbs/kandev) plugin that shows the current
session's spend, cost per turn, and per-model usage in the chat composer. The
backend reads the local agent transcript through the [tokscale](https://github.com/junhoyeo/tokscale)
CLI.

When Tokscale reports a matching Devin CLI row (`client: "devin-cli"`), Session
Cost labels its USD model pricing as an estimate and prefixes the toolbar amount
with `≈`. Devin's own [`/session-stats` command](https://docs.devin.ai/cli/reference/commands#session-statistics)
reports session credits and ACUs.

## Screenshots

Session cost details on hover or focus, with the total, cost per turn, token
totals, and per-model breakdown:

The action appears in the chat composer toolbar:

Kandev generates the settings from `manifest.yaml`. This screenshot shows
the flat form in an earlier Kandev version.
