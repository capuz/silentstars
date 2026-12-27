---
repo: "KhalilYamber/dsh-envoy"
name: "dsh-envoy"
description: "A plugin running inside Hana (HanaAgent) that outsources coding tasks to a local DeepSeek Harness (DSH), syncs approvals back to Hana for decisions, and returns results as native cards."
originalDescription: "运行在 Hana（HanaAgent）内的插件：把 coding 任务外包给本机 DeepSeek Harness（DSH），审批同步回 Hana 内决策，结果以原生卡片带回"
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/KhalilYamber/dsh-envoy"
language: "JavaScript"
languages: ["JavaScript"]
languagePcts: [99]
topics: ["deepseek-harness", "hanaagent", "hana", "oh-plugin", "hana-plugin"]
stars: 5
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 2
createdAt: "2026-08-14T13:12:23Z"
lastCommitAt: "2026-12-27T16:44:12Z"
lastReleaseAt: "2026-11-28T08:57:25Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 72
undervaluedScore: 21
maintainers: ["KhalilYamber"]
openGraphImageUrl: "https://opengraph.githubassets.com/c35053e81d36946f9be1752e6abdd5eb9c890b1f7216ee74351ea0438ec6a464/KhalilYamber/dsh-envoy"
---

# DSH Envoy（v2 App）

Handoff layer between Hana and DeepSeek Harness (DSH): Hana outsources task briefs to DSH for execution and receives structured results back; approvals are synced back into Hana for decisions.

> **This is the v2 App edition of DSH Envoy** (Hana 1.0's new extension mechanism, `manifestVersion: 2`).
> The legacy v1 plugin (dsh-bridge 2.3.0) can still run in Hana; the v2 edition is the authentic version for Hana 1.0.
> The first v2 release focuses on **external mode** (connecting directly to the DSH you run yourself); bundled mode is planned.

## Version adaptation log (3.2.0 to 3.3.0, 2026-12-28)

Target environment: DSH **0.4.0-rc.1** (isolated Web profile regression, plus on-device acceptance on the local 47707 desktop app after an overwrite install via Hana) and Hana **1.6.74-beta** (the host had already loaded 3.2.0; this version did not change the Hana-side contract). Measured findings and changes:
