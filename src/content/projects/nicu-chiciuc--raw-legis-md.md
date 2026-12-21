---
repo: "nicu-chiciuc/raw-legis-md"
name: "raw-legis-md"
description: "Moldova's State Register of Legal Acts (legis.md): every fetched page, one HTML file per version of an act"
readmeQualityOk: true
url: "https://github.com/nicu-chiciuc/raw-legis-md"
homepage: "https://legix.md"
language: "HTML"
languages: ["HTML"]
languagePcts: [100]
stars: 7
forks: 1
openIssues: 0
closedIssues: 0
watchers: 1
contributors: 1
recentReleases: 0
createdAt: "2026-11-04T15:22:07Z"
lastCommitAt: "2026-12-21T19:47:36Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem"]
healthScore: 80
undervaluedScore: 50
maintainers: []
openGraphImageUrl: "https://opengraph.githubassets.com/29e9c438096dbd8094230a1d622be6303c7298d4f8f7f705823cb674e4f6524a/nicu-chiciuc/raw-legis-md"
---

# raw-legis-md

The pages of Moldova's State Register of Legal Acts, [legis.md](https://www.legis.md): one HTML file per
consolidated version of an act.

- `documents/0155/0155991.html` is legis.md's document 155991, in folders of 1,000. Its page on legis.md is
  `https://www.legis.md/cautare/getResults?doc_id=155991&lang=ro`.
- A file is the act's page on legis.md: its details table, the list of its versions with their in-force dates,
  and the full text with notes naming the act behind each change. Files up to 155991 came from an earlier
  archive as the bare fragment; later ones, and any file replaced since, are the same fragment wrapped in
  `<html>`.
- New pages are added as legis.md publishes them, and a file is replaced when legis.md edits its page.

To get only part of it:

```sh
git clone --filter=blob:none --sparse https://github.com/nicu-chiciuc/raw-legis-md
cd raw-legis-md && git sparse-checkout set documents/0155
```

## Use

Anyone may copy, change, publish and use these files for any purpose, commercial or not, without asking.
