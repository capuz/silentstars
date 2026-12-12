---
repo: "sTUNTOW/openhalal"
name: "openhalal"
description: "Explainable halal screening of food ingredient lists in 9 languages. Open rules, Python + JS, never says halal without a certification. Supports UN SDG 12 (responsible consumption): informed food choices."
readmeQualityOk: true
url: "https://github.com/sTUNTOW/openhalal"
homepage: "https://stuntow.github.io/openhalal/"
language: "Python"
languages: ["Python", "HTML"]
languagePcts: [48, 33]
topics: ["food", "food-additives", "good-first-issue", "halal", "ingredients", "javascript", "muslim", "open-food-facts", "python", "sdg-12"]
stars: 1
forks: 4
openIssues: 31
closedIssues: 3
watchers: 0
contributors: 6
recentReleases: 2
createdAt: "2026-12-11T12:40:43Z"
lastCommitAt: "2026-12-12T11:25:53Z"
lastReleaseAt: "2026-12-11T16:54:04Z"
status: "newborn"
tags: ["solo_builder", "needs_contributors", "hidden_gem"]
healthScore: 70
undervaluedScore: 75
maintainers: ["sTUNTOW", "Aziz0346", "bugs0000"]
openGraphImageUrl: "https://opengraph.githubassets.com/20552059ea11c8b307292e8569e965620f7bb3f23c5baf7b1c8c195f982e91fc/sTUNTOW/openhalal"
promoted: true
postedAt: "2026-12-12T19:07:19.383Z"
---

# OpenHalal

**Explainable halal screening of food ingredient lists, in 9 languages.**

Give it an ingredient list or a barcode. It finds pork, alcohol and doubtful additives, and says *why*, word by word.
It never calls a product “halal” unless the product carries a halal certification.

**[Try the live demo](https://stuntow.github.io/openhalal/)**: no signup, paste any ingredient list or barcode.

```text
$ openhalal "Zucker, Glukosesirup, Schweinegelatine, Rum-Aroma"
HARAM
  - [haram] schweinegelatine: Pork gelatin.
  - [doubtful] rum flavouring: Alcohol flavouring: may contain alcohol.
```

**[Try it in your browser →](https://sTUNTOW.github.io/openhalal/)**

## Why

About two billion people check labels for pork, alcohol and animal additives. Most apps that do it are closed and give a verdict without a reason; their store reviews are full of users who found gelatin or wine in a product the app called halal.

OpenHalal is the opposite:
