---
repo: "rashiq/mcbroken-archive"
name: "mcbroken-archive"
description: "🍦 Historical Archive of my website mcbroken.com"
readmeQualityOk: true
url: "https://github.com/rashiq/mcbroken-archive"
language: "Shell"
languages: ["Shell"]
languagePcts: [100]
stars: 46
forks: 3
openIssues: 1
closedIssues: 0
watchers: 3
contributors: 1
recentReleases: 0
createdAt: "2021-03-18T00:40:00Z"
lastCommitAt: "2026-12-19T09:33:46Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "legacy_hero"]
healthScore: 70
undervaluedScore: 43
maintainers: []
openGraphImageUrl: "https://opengraph.githubassets.com/8a0b03960c9ccf45abaac845f27c7a05c526b5d74b1c5454e0fe803964fad668/rashiq/mcbroken-archive"
---

# mcbroken-archive
Archive for data from [mcbroken.com](https://mcbroken.com). It updates the `mcbroken.json` file every hour.

Mirror of [this repository](https://github.com/MrFlynn/mcbroken-archive).

# How do I get historical data?

If you want to find historical data of ice cream machine failures you can dump all past reversions of the `mcbroken.json` file with the `list-revisions.sh` script.

```
$ ./list-revisions.sh mcbroken.json
```

This will create a folder called `revisions` with a separate file for each version of the file:
