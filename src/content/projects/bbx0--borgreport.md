---
repo: "bbx0/borgreport"
name: "borgreport"
description: "Monitor BorgBackup: health checks, mailed reports and metrics"
readmeQualityOk: true
url: "https://github.com/bbx0/borgreport"
language: "Rust"
languages: ["Rust"]
languagePcts: [76]
topics: ["borg", "borgbackup", "report", "metrics", "monitoring"]
stars: 9
forks: 0
openIssues: 0
closedIssues: 2
watchers: 2
contributors: 1
recentReleases: 0
createdAt: "2024-09-25T17:26:00Z"
lastCommitAt: "2026-12-29T17:38:56Z"
lastReleaseAt: "2024-11-12T15:32:25Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 79
undervaluedScore: 50
maintainers: ["bbx0"]
openGraphImageUrl: "https://opengraph.githubassets.com/4cb44dbe3cb0d66b0071ab420a6224b3dbdd2e47bf68fb0d01e0f2436f212f0b/bbx0/borgreport"
---

# borgreport 

Monitor BorgBackup: health checks, mailed reports and metrics

Query [BorgBackup](https://borgbackup.readthedocs.io/en/stable/) for any number of repositories:

- **Report** the last archive, size and duration per repository as text, HTML or per mail
- **Warn** about empty repositories, empty backups and backups older than 24 hours
- **Export** [OpenMetrics](https://github.com/prometheus/OpenMetrics/blob/main/specification/OpenMetrics.md) for Prometheus (optional)
- **Check** and **compact** repositories with `borg check` and `borg compact` (optional)
