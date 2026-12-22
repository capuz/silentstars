---
repo: "HaoyueQin/dsh-usage-statistics-panel"
name: "dsh-usage-statistics-panel"
description: "DSH web plugin: per-day token usage statistics with a GitHub-style activity heatmap, cache hit-rate curve and per-model breakdown"
originalDescription: "DSH web plugin: per-day token usage statistics with a GitHub-style activity heatmap, cache hit-rate curve and per-model breakdown"
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/HaoyueQin/dsh-usage-statistics-panel"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [93]
topics: ["deepseek-harness", "dsh-plugin", "plugin", "token-usage", "usage-statistics", "cordis", "data-visualization", "llm", "react", "settings-panel"]
stars: 29
forks: 4
openIssues: 1
closedIssues: 14
watchers: 0
contributors: 3
recentReleases: 0
createdAt: "2026-08-19T18:10:59Z"
lastCommitAt: "2026-12-22T12:56:56Z"
lastReleaseAt: "2026-09-09T06:47:11Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 95
undervaluedScore: 42
maintainers: ["HaoyueQin", "HY-pt", "nameofsky"]
openGraphImageUrl: "https://opengraph.githubassets.com/ef23aad31ad4533a18bfadad9b23d9fc32496ee25670e235eeb50dc2b8c2bd98/HaoyueQin/dsh-usage-statistics-panel"
---

# DSH Usage Statistics Panel

[English](https://github.com/HaoyueQin/dsh-usage-statistics-panel/blob/HEAD/README_EN.md) | Chinese

Usage statistics panel for the DSH web plugin: per-day / per-hour token trends, a GitHub-style activity heatmap, a cache hit-rate curve, and two usage breakdowns by model and by provider (donut share chart + detail list). It appears as this plugin's standalone page within the **Plugins** page, and has its own entry in the left sidebar.

All charts are hand-drawn SVG and do not depend on a charting library. Colors use a fixed rank palette (`--dsw-chart-1..10` for the top 10 models, `--dsw-provider-1..5` for the top 5 providers; the rest are grouped into a gray "Other" bucket). In dark theme the whole palette is brightened, and it adapts to the DSH theme.
