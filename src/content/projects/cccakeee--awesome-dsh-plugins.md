---
repo: "cccakeee/awesome-dsh-plugins"
name: "awesome-dsh-plugins"
description: "A curated, evidence-led directory of DeepSeek Harness (DSH) plugins: verified loadable extensions, skills, and permission-aware installation guidance."
readmeQualityOk: true
url: "https://github.com/cccakeee/awesome-dsh-plugins"
homepage: "https://deepseekharnessplugins.com"
language: "Python"
languages: ["Python"]
languagePcts: [100]
topics: ["awesome", "awesome-list", "deepseek-harness", "dsh-plugin"]
stars: 14
forks: 57
openIssues: 29
closedIssues: 5
watchers: 0
contributors: 48
recentReleases: 0
createdAt: "2026-08-13T16:15:35Z"
lastCommitAt: "2026-12-29T17:40:37Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "fork_magnet"]
healthScore: 77
undervaluedScore: 53
maintainers: ["cccakeee"]
openGraphImageUrl: "https://opengraph.githubassets.com/2ec73dd78e54dc9a0d37e04dc23fde225eafe54047ffe1f5b981a8b234965cbb/cccakeee/awesome-dsh-plugins"
---

# awesome-dsh-plugins

[English](https://github.com/cccakeee/awesome-dsh-plugins/blob/HEAD/README.en.md) | **简体中文** | [🌐 网站](https://deepseekharnessplugins.com)

> 一个面向 [DeepSeek Harness（DSH）][1] 的精选插件目录。项目优先收录**可由 DSH Profile 装载**、具备可复现安装说明且源码公开的社区扩展；技能、预设与相关应用会明确区分，不把“使用 DeepSeek API”或仅贴有 `dsh-plugin` 标签的项目误当作原生插件。

DeepSeek Harness 目前处于 **Developer Preview**。官方采用 Cordis 的“Everything is a plugin”架构：Profile 组合 Bundle，外部插件通常以 `package.json` 的 `dsh` 字段及 patch 文件声明挂载方式。[1] [2] 因此，本目录中的安装方法和兼容性应在你自己的 DSH 版本上先行验证。

**快照日期：2026-12-30。** 本版主目录收录 **3343 个**经源码或安装清单核验的插件与 Skill，按 22 个能力分类组织（与配套网站 [deepseekharnessplugins.com](https://deepseekharnessplugins.com) 同构）；完整清单已拆分到 [`docs/categories/`](https://github.com/cccakeee/awesome-dsh-plugins/blob/HEAD/docs/categories/) 的 22 个分类页面。同时提供 **全量聚合目录 [`CATALOG.md`](https://github.com/cccakeee/awesome-dsh-plugins/blob/HEAD/CATALOG.md)（4135 个仓库）**，合并 GitHub 搜索与多个社区目录去重后得到。**聚合 ≠ 可装载、可兼容、可安全运行**；只有本目录核验子集进入主目录，证据见 [data/verified-plugins.csv](https://github.com/cccakeee/awesome-dsh-plugins/blob/HEAD/data/verified-plugins.csv) 与 [data/audit-results.csv](https://github.com/cccakeee/awesome-dsh-plugins/blob/HEAD/data/audit-results.csv)。[3]
