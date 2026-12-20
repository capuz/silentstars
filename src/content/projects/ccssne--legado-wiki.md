---
repo: "CCSSNE/legado-wiki"
name: "legado-wiki"
description: "Open-source reading branch index and comment aggregation page"
originalDescription: "开源阅读分支索引与评论聚合页"
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/CCSSNE/legado-wiki"
language: "JavaScript"
languages: ["JavaScript", "HTML"]
languagePcts: [51, 49]
stars: 73
forks: 5
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 0
createdAt: "2026-08-10T22:26:27Z"
lastCommitAt: "2026-12-20T09:39:00Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 80
undervaluedScore: 29
maintainers: ["github-actions[bot]", "CCSSNE"]
openGraphImageUrl: "https://opengraph.githubassets.com/13d94152156409876bd47e2ff98e9a31b8c963d062f57c715253840bbdfb2333/CCSSNE/legado-wiki"
discussionCount: 7
---

# Legado Branch Index

A **version aggregation, download entry, and comment area** for the branches of Open Source Reading (Legado). It solves the problems of 'too many branches, not knowing which one to download, slow downloads, and nowhere to vent.'

- GitHub Pages (original site): https://ccssne.github.io/legado-wiki/
- EdgeOne (China site): https://legado.erchuang.online/

Both entries follow the `main` branch of `CCSSNE/legado-wiki`. For routine web changes, you only need to commit and push, and both sites will redeploy automatically.

This site is a pure static site (a single `index.html` + `data/*.json`). All dynamic content is rendered in the browser by `fetch`ing the data files. There is no backend.

---

## What the site looks like

From top to bottom, the layout is:
