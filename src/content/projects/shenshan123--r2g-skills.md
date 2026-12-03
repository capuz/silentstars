---
repo: "ShenShan123/r2g-skills"
name: "r2g-skills"
description: "Agent skill R2G. Initial version for leveraging OpenRoad."
readmeQualityOk: true
url: "https://github.com/ShenShan123/r2g-skills"
language: "Python"
languages: ["Python"]
languagePcts: [88]
stars: 56
forks: 4
openIssues: 0
closedIssues: 0
watchers: 1
contributors: 6
recentReleases: 3
createdAt: "2026-04-11T07:20:01Z"
lastCommitAt: "2026-12-03T02:41:47Z"
lastReleaseAt: "2026-10-23T12:33:51Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 89
undervaluedScore: 41
maintainers: ["YangAo123"]
openGraphImageUrl: "https://opengraph.githubassets.com/502723a1922ac70459b15cf1e8cae33f13579beefd50ea0116be065085d046ae/ShenShan123/r2g-skills"
---

# r2g

**From RTL to a signed-off layout, and on to a training-ready dataset.**

An open-source, autonomous EDA agent built on OpenROAD: synthesis, place-and-route, DRC/LVS signoff,
self-repair, and verified ML datasets from your Verilog.

**English** · [简体中文](https://github.com/ShenShan123/r2g-skills/blob/HEAD/README.zh-CN.md)

---

## Contents

- [Background](#background)
- [Highlights](#highlights)
- [How it works](#how-it-works)
- [Quick start](#quick-start)
- [Using r2g](#using-r2g)
- [Datasets](#datasets)
- [Why the results can be trusted](#why-the-results-can-be-trusted)
- [Codex skills](#codex-skills)
- [Platform support](#platform-support)
- [Validation](#validation)
- [Repository layout](#repository-layout)
- [Documentation](#documentation)
- [License](#license)

## Background

Why this work matters. Much AI-for-EDA research wants models that predict, early on, where a circuit will be
congested and which paths may have timing problems. That takes a large amount of real circuit data. Verilog taken
from open-source repositories is not enough on its own: it has to be synthesized into standard cells, then placed and
routed, before any of that physical information exists.
