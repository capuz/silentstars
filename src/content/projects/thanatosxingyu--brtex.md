---
repo: "ThanatosXingYu/BRTEX"
name: "BRTEX"
description: "ARTEX personal modified version BRTEX"
originalDescription: "ARTEX自用魔改版BRTEX"
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/ThanatosXingYu/BRTEX"
language: "Go"
languages: ["Go"]
languagePcts: [77]
stars: 8
forks: 4
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 174
recentReleases: 1
createdAt: "2026-10-26T18:03:23Z"
lastCommitAt: "2026-12-22T20:11:46Z"
lastReleaseAt: "2026-10-26T18:13:43Z"
status: "newborn"
tags: ["hidden_gem"]
healthScore: 70
undervaluedScore: 54
maintainers: ["hakarrr", "BaaRai", "juander"]
openGraphImageUrl: "https://opengraph.githubassets.com/18269dcaebf06c68ee324bf1e1861c3942b95f23b0538913c3d00d2e702bf9d6/ThanatosXingYu/BRTEX"
---

# BRTEX

> A self-hosted multi-agent platform for authorized penetration testing. Planning, execution, assets, traffic evidence, and archiving form a closed loop within a single instance.

## Project Origins

- Original baseline: [Autumn-27/ARTEX](https://github.com/Autumn-27), based on the last open-source release v0.3.15.
- Upstream merge: [BaaRai/ARTEX](https://github.com/BaaRai/ARTEX), currently synced to `9657aabb`.
- Local maintenance: [ThanatosXingYu/BRTEX](https://github.com/ThanatosXingYu/BRTEX).
- `norma/`: Norma `v0.4.14`, locally maintained by BRTEX and integrated via `go.mod replace`, used to preserve customizations such as resumable streaming continuation.
- [RuoJi6/ARTEX](https://github.com/RuoJi6/ARTEX) is used only for feature comparison and has not been merged.

BRTEX retains the core capabilities of BaaRai's mainline and adds modifications aimed at long-term unattended operation, domestic (China) networks, and Windows Docker Desktop.
