---
repo: "zjshen14/agy-hq"
name: "agy-hq"
description: "Lightweight, proactive Personal Agent OS for Google Antigravity"
readmeQualityOk: true
url: "https://github.com/zjshen14/agy-hq"
homepage: "https://zjshen14.github.io/"
language: "Go"
languages: ["Go"]
languagePcts: [95]
topics: ["agent-os", "ai-agents", "golang", "google-antigravity", "local-first", "personal-assistant", "privacy", "self-hosted"]
stars: 72
forks: 9
openIssues: 12
closedIssues: 30
watchers: 1
contributors: 3
recentReleases: 1
createdAt: "2026-11-11T09:08:36Z"
lastCommitAt: "2026-12-22T08:52:00Z"
lastReleaseAt: "2026-11-29T23:08:16Z"
status: "newborn"
tags: ["solo_builder", "needs_contributors", "hidden_gem"]
healthScore: 89
undervaluedScore: 37
maintainers: ["zjshen14"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1453753519/2898d996-1d80-498b-b079-98a99a594693"
discussionCount: 0
---

Turn an always-on Mac or Linux workstation running <b>Google Antigravity</b> into a 24/7 proactive personal assistant—while keeping <b>100% of your memory, files, and credentials isolated inside a git-ignored private Vault (<code>local/</code>)</b>.

---

## How `agy-hq` Works

Most agent setups fail in daily life for one of three reasons: long coding/research runs block your main chat, background polling burns tokens when idle, or personal data leaks into prompt context and git history. **`agy-hq`** solves all three with a single zero-dependency Go microkernel (`bin/hq`) plugged into Antigravity's native hooks, sidecars, and Mobile Remote Control:
