---
repo: "LeafYeeXYZ/PsychPen"
name: "PsychPen"
description: "Pure TypeScript statistics library and web app for statistical analysis and data visualization / 纯 TypeScript 统计库与在线统计分析及数据可视化应用"
readmeQualityOk: true
url: "https://github.com/LeafYeeXYZ/PsychPen"
homepage: "https://psychpen.leaf.place"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [92]
topics: ["psychology", "statistics", "typescript", "statistical-analysis", "anova", "browser", "data-analysis", "data-visualization", "factor-analysis", "mediation-analysis"]
stars: 48
forks: 11
openIssues: 0
closedIssues: 8
watchers: 3
contributors: 1
recentReleases: 0
createdAt: "2024-10-07T04:37:21Z"
lastCommitAt: "2026-12-28T07:56:38Z"
lastReleaseAt: "2025-02-20T06:15:02Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 89
undervaluedScore: 57
maintainers: ["LeafYeeXYZ"]
openGraphImageUrl: "https://opengraph.githubassets.com/e060938b25e4ad2c2b12b8f461f5ba060b93fa9afd6945df4e87d9151428923a/LeafYeeXYZ/PsychPen"
---

# PsychPen

**A pure TypeScript statistics library and a browser-based statistical application.**

[Open Web App](https://psychpen.leafyee.xyz) · [API Reference](https://github.com/LeafYeeXYZ/PsychPen/blob/HEAD/docs/en/api.md) · [Benchmarks](https://github.com/LeafYeeXYZ/PsychPen/blob/HEAD/docs/en/benchmarks.md) · [User Guide](https://github.com/LeafYeeXYZ/PsychPen/blob/HEAD/docs/en/README.md) · [简体中文](https://github.com/LeafYeeXYZ/PsychPen/blob/HEAD/README.zh-CN.md)

Run statistical analyses in Node.js or the browser, from basic hypothesis tests to structural equation modeling. Use the same statistical engine through an interactive web app with data visualization and report export.

**48 statistical methods · Zero runtime dependencies**

## Installation

```sh
npm install psychpen
```

The package ships ES modules and TypeScript declarations for Node.js 20+ and browsers with ES2023 support.

## Quick start

```ts
import { pearson, spearman, linearRegression } from 'psychpen'

const x = [1, 2, 3, 4, 5]
const y = [1, 3, 2, 5, 4]

pearson(x, y).r // 0.8
spearman(x, y).rho // 0.8
linearRegression(x, y).r2 // 0.64
```
