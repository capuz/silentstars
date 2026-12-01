---
repo: "ShaoRoy/site-selection-skill"
name: "site-selection-skill"
description: "Physical store site-selection analysis framework: dual-source POI cross-validation with AutoNavi (Amap) and Tencent, a pure-Python computation core with zero third-party dependencies, fully auditable formulas and assertions, usable as an AI Agent site-selection module."
originalDescription: "实体门店选址分析框架：高德+腾讯双源 POI 交叉校验，Python 计算内核零第三方依赖，公式与断言全程可审计，可作 AI Agent 选址模块。"
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/ShaoRoy/site-selection-skill"
homepage: "https://shaoroy.github.io/site-selection-skill/"
language: "JavaScript"
languages: ["JavaScript", "TypeScript", "Python"]
languagePcts: [44, 31, 25]
topics: ["ai-agent", "location-analysis", "poi", "site-selection", "store-location", "amap", "deepseek", "franchise", "geomarketing", "agent-skill"]
stars: 5
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 10
createdAt: "2026-11-01T19:03:34Z"
lastCommitAt: "2026-12-01T21:46:41Z"
lastReleaseAt: "2026-11-03T23:40:05Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 79
undervaluedScore: 60
maintainers: ["ShaoRoy"]
openGraphImageUrl: "https://opengraph.githubassets.com/e6cde2ca24b4c813bd81a2a070761a5202d5dd2e4b995bbc13f9787cb3ca747b/ShaoRoy/site-selection-skill"
discussionCount: 3
---

# site-selection-skill —— Physical Store Site-Selection Analysis Framework (Dual-Source POI · Auditable Computation · Python)

**Technical features**

- **Dual-source POI cross-validation**: AutoNavi (Amap) handles full-scale collection, while Tencent handles POI and walking-distance refinement at screening stage 2. The division of work between the two sources is written into the process by screening round, not switched ad hoc based on preference.
- **Fully auditable end-to-end chain**: conclusions, evidence, and financials each carry formulas and substituted values at every layer; the appendix lists field sources; default and estimated values are recorded in the “Assumptions to be Confirmed” ledger.
- **Pure-Python computation core**: `scripts/site_core.py` uses only the standard library; its 6 core tools have zero third-party dependencies. Node / TypeScript is only responsible for HTML rendering and DSH native plugins.
- **Multi-host integration**: three installation methods share the same engine and criteria.
