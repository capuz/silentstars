---
repo: "Dicklesworthstone/storage_ballast_helper"
name: "storage_ballast_helper"
description: "Cross-platform Rust daemon that prevents disk-full incidents for AI coding workloads using predictive pressure control, safe artifact cleanup, and multi-volume ballast pools."
readmeQualityOk: true
url: "https://github.com/Dicklesworthstone/storage_ballast_helper"
language: "Rust"
languages: ["Rust"]
languagePcts: [99]
topics: ["ai-agents", "automation", "build-artifacts", "cli", "daemon", "disk-space", "launchd", "observability", "rust", "storage"]
stars: 44
forks: 4
openIssues: 3
closedIssues: 37
watchers: 0
contributors: 2
recentReleases: 0
createdAt: "2026-02-14T19:06:44Z"
lastCommitAt: "2026-12-24T10:01:27Z"
lastReleaseAt: "2026-05-03T00:50:11Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 98
undervaluedScore: 48
maintainers: ["Dicklesworthstone"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1158080555/17defb0a-55ac-4f5e-ba12-93c78804628e"
---

# storage_ballast_helper (`sbh`)

```bash
curl -fsSL https://raw.githubusercontent.com/Dicklesworthstone/storage_ballast_helper/main/scripts/install.sh | bash
```

macOS users: jump straight to the [macOS quick start](#macos-quick-start) for
the launchd, Homebrew, manual install, and Full Disk Access checklist.
For the incident that drove the Mac port, see the
[2026-05-03 macOS case study](https://github.com/Dicklesworthstone/storage_ballast_helper/blob/HEAD/docs/macos-incident-case-study.md).

Cross-platform disk-pressure defense for AI coding workloads: predictive monitoring, safe cleanup, ballast release, and explainable policy decisions.

## TL;DR

**The problem:** agent swarms and build systems can fill disks faster than humans can react, causing failed builds, stuck daemons, and crashed workflows.

**The solution:** `sbh` continuously monitors storage pressure, predicts exhaustion, and safely reclaims space using layered controls: ballast pools, deterministic artifact scoring, hard safety vetoes, and conservative fallback modes.
