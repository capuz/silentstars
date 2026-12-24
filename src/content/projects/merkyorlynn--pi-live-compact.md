---
repo: "MerkyorLynn/pi-live-compact"
name: "pi-live-compact"
description: "Pi extension: cut finished tool results in place, no model call, keep the prefix."
originalDescription: "Pi extension: cut finished tool results in place, no model call, keep the prefix."
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/MerkyorLynn/pi-live-compact"
language: "JavaScript"
languages: ["JavaScript"]
languagePcts: [100]
stars: 28
forks: 1
openIssues: 0
closedIssues: 1
watchers: 1
contributors: 1
recentReleases: 7
createdAt: "2026-11-12T13:11:11Z"
lastCommitAt: "2026-12-24T10:48:13Z"
lastReleaseAt: "2026-12-24T07:39:21Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 98
undervaluedScore: 42
maintainers: ["MerkyorLynn"]
openGraphImageUrl: "https://opengraph.githubassets.com/8f333eb946ca21f8886773517ecf8857565dc42a112f1ae5dacb373d1a5bb7e6/MerkyorLynn/pi-live-compact"
---

# Pi Live Compact

**v0.3.0 · Live Compact × Penro Loop v1.2.0 (Tier 1 native extension)**. Runs a three-layer context engine on the Pi host's native `context_edit` history projection and exact `usage` callback: by default it archives long text before tool results are stored (L1), trims completed tasks at the end of each turn (L2), and when the estimated cache savings cover the rewrite cost, invites the model to fold stages (L3). The extension does not call a model itself. If the model accepts a fold invitation, that consumes normal output and subsequent request quota. Pi's native window compression remains as a fallback.

## Choosing a mode

| Mode | Environment variable | Behavior |
| --- | --- | --- |
| Three-layer fusion | None required | Ingress archiving, local trimming, stage folding |
| Pure Penro Loop | `PI_LIVE_COMPACT_LOCAL_CUT=0` | Ingress archiving and stage folding; local trimming and backfill scanning disabled |
| Classic | `PI_LIVE_COMPACT_INGRESS_OFFLOAD=0` and `PI_LIVE_COMPACT_STAGE_FOLD=0` | Keeps 0.1.8 local trimming and optional recall; no new tools registered |
