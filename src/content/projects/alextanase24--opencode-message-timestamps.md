---
repo: "alextanase24/opencode-message-timestamps"
name: "opencode-message-timestamps"
description: "OpenCode TUI plugin that shows a local timestamp above user messages and appends the completion time to the assistant footer."
readmeQualityOk: true
url: "https://github.com/alextanase24/opencode-message-timestamps"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [100]
stars: 6
forks: 1
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 3
recentReleases: 3
createdAt: "2026-12-09T11:22:38Z"
lastCommitAt: "2026-12-14T09:38:43Z"
lastReleaseAt: "2026-12-10T12:32:03Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem"]
healthScore: 80
undervaluedScore: 57
maintainers: ["AlexTassy", "PavlovVasil"]
openGraphImageUrl: "https://opengraph.githubassets.com/e7e24767f06693403e757e4ec8171419d248a01ba325ad6271bb8483581149c0/alextanase24/opencode-message-timestamps"
---

# OpenCode Message Timestamps

Shows a timestamp line above each user message (from `time.created`) and appends a completion timestamp to the assistant footer (from `time.completed`) after the existing model, duration and tokens-per-second metadata, separated by ` · `.

## Status

Pre-1.0: this plugin relies on OpenCode's internal render tree, so it may break on host upgrades.

## Behaviour

- The assistant timestamp appears only when `time.completed` exists. Nothing is shown during streaming, and interrupted responses without `completed` show no timestamp.
- Timezone and locale come from the system through `Intl`.
- Today shows time only (`HH:mm`, or `HH:mm:ss` with `showSeconds`). Other days prefix the date components in locale order, followed by the time (for example `15.06.2026 09:30:45` for `ro-RO` and `06.15.2026 09:30:45` for `en-US`).
- The stamp is a single short line with the full formatted timestamp.
- The stamp colour is derived from the target text leaf's own `fg`: RGB channels are scaled by 0.85 and alpha is kept, giving a dimmer variant of the theme colour. When no usable `fg` exists, a fixed grey (`150, 150, 150`) is used.
