---
repo: "Eray114514/dsh-find-plugins"
name: "dsh-find-plugins"
description: "Find DSH plugins across five community catalogs plus live GitHub and npm search, ranked by relevance × trust × freshness × popularity — not stars alone."
originalDescription: "Find DSH plugins across five community catalogs plus live GitHub and npm search, ranked by relevance × trust × freshness × popularity — not stars alone. 跨五个社区目录并叠加 GitHub 与 npm 实时搜索来找 DSH 插件，按相关度 × 可信度 × 新鲜度 × 热度排序，而不是只看 star。"
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/Eray114514/dsh-find-plugins"
language: "JavaScript"
languages: ["JavaScript"]
languagePcts: [100]
topics: ["agent-tool", "deepseek-harness", "dsh", "dsh-plugin", "plugin-discovery"]
stars: 26
forks: 2
openIssues: 0
closedIssues: 1
watchers: 0
contributors: 3
recentReleases: 0
createdAt: "2026-09-15T02:29:19Z"
lastCommitAt: "2026-12-28T13:52:37Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 89
undervaluedScore: 20
maintainers: ["Eray114514", "georg", "noreply"]
openGraphImageUrl: "https://opengraph.githubassets.com/5132ba7e053fffa68b163fe6573745ac623f314620fbb2c6918e700ca67ffe42/Eray114514/dsh-find-plugins"
---

# dsh-find-plugins

Find **the right one** plugin for DeepSeek Harness, instead of finding a pile of plugins.

**Chinese** | [English](https://github.com/Eray114514/dsh-find-plugins/blob/HEAD/README.en.md)

This plugin gives the agent a tool — `find_dsh_plugins` — that searches the entire DSH plugin ecosystem and ranks results by **relevance × trust × freshness × popularity**, rather than by stars alone.

---

## Why it exists

Two obvious approaches have measurable flaws.

**Taking one page of GitHub results and sorting by stars** lets a large repo whose name happens to contain the keyword push the actual plugins down. Searching `memory` returns 8 general-purpose agent libraries and **0 DSH plugins**; searching `terminal` ranks a terminal **coding agent** first, not a plugin.

**Matching only literal names** sinks well-known plugins whose names don't contain the keyword. In testing, a terminal UI plugin with ★3k ranked **117th** when searching `terminal`, behind a row of ★1 repos.

This plugin aggregates multiple catalogs, weights each according to the implied review strength of its source, and keeps popularity as a **bounded** signal rather than the whole answer:
