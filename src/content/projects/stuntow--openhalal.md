---
repo: "sTUNTOW/openhalal"
name: "openhalal"
description: "Explainable halal screening of food ingredient lists in 15+ languages. Open rules, Python + JS, never says halal without a certification. Supports UN SDG 12 (responsible consumption): informed food choices."
readmeQualityOk: true
url: "https://github.com/sTUNTOW/openhalal"
homepage: "https://stuntow.github.io/openhalal/"
language: "Python"
languages: ["Python"]
languagePcts: [67]
topics: ["food", "food-additives", "good-first-issue", "halal", "ingredients", "javascript", "muslim", "open-food-facts", "python", "sdg-12"]
stars: 2
forks: 25
openIssues: 55
closedIssues: 37
watchers: 0
contributors: 23
recentReleases: 5
createdAt: "2026-12-11T12:40:43Z"
lastCommitAt: "2026-12-17T18:27:23Z"
lastReleaseAt: "2026-12-14T02:40:32Z"
status: "newborn"
tags: ["needs_contributors", "hidden_gem", "release_machine", "fork_magnet"]
healthScore: 87
undervaluedScore: 82
maintainers: ["sTUNTOW", "elsayedelmandoh", "hunkyukang"]
openGraphImageUrl: "https://opengraph.githubassets.com/efcfdb2c85c42969a229f5fb369849272c24e654db53ba394759509fa43f4b6f/sTUNTOW/openhalal"
discussionCount: 0
promoted: true
postedAt: "2026-12-12T19:07:19.383Z"
---

# OpenHalal

**Explainable halal screening of food ingredient lists, in 15+ languages.**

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
