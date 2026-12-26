---
repo: "chenkai2/dsh-daemon"
name: "dsh-daemon"
description: "dsh daemon: register the DeepSeek Harness web server (dsh web) as an auto-start, self-healing background service (LaunchAgent / systemd / cron + watchdog)"
originalDescription: "dsh daemon: register the DeepSeek Harness web server (dsh web) as an auto-start, self-healing background service (LaunchAgent / systemd / cron + watchdog)"
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/chenkai2/dsh-daemon"
language: "JavaScript"
languages: ["JavaScript"]
languagePcts: [99]
topics: ["dsh-plugin", "cordis", "daemon", "deepseek-harness", "dsh", "watchdog"]
stars: 11
forks: 2
openIssues: 0
closedIssues: 6
watchers: 0
contributors: 3
recentReleases: 10
createdAt: "2026-08-17T07:39:27Z"
lastCommitAt: "2026-12-26T20:46:19Z"
lastReleaseAt: "2026-11-19T04:09:11Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 98
undervaluedScore: 59
maintainers: ["chenkai2"]
openGraphImageUrl: "https://opengraph.githubassets.com/a5112b12a0f8460e99b7cf0bd4edccebff2c7858ae6c916ec9f4af11a9927c51/chenkai2/dsh-daemon"
---

## Version mapping (dsh-daemon ↔ dsh)

| dsh-daemon | Supported dsh | Notes |
|---|---|---|
| 0.1.47 | **0.4.x** (from 0.4.0-alpha.2) | **timer service renamed to `std:timer`**: dsh 0.4.0-alpha.2 moved cordis's timer service into the `std` namespace (service key `timer` → `std:timer`, `ctx.timer` → `ctx.std.timer`). If a plugin's `inject` still says `timer`, it stays `pending (waiting for service: timer)` forever and `/health` returns 404. Now `inject` uses `std:timer`, `sleep()` reads `ctx.std.timer` / `ctx.get('std:timer')` / `ctx.get('timer')` in turn (older dsh still works), and `dsh.requires.dsh` is raised to `>=0.4.0-alpha.2 <0.5.0`. |
