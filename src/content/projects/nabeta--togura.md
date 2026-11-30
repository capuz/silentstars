---
repo: "nabeta/togura"
name: "togura"
description: "An extremely simple institutional repository"
originalDescription: "極めてシンプルな機関リポジトリ"
descriptionLang: "ja"
readmeQualityOk: true
url: "https://github.com/nabeta/togura"
homepage: "https://nabeta.github.io/togura/"
language: "Python"
languages: ["Python"]
languagePcts: [95]
stars: 7
forks: 2
openIssues: 1
closedIssues: 1
watchers: 2
contributors: 3
recentReleases: 0
createdAt: "2024-12-17T16:38:13Z"
lastCommitAt: "2026-11-30T12:40:22Z"
lastReleaseAt: "2026-03-22T07:46:03Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 89
undervaluedScore: 75
maintainers: ["nabeta"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/904836915/92aaa096-6365-4dc7-9ace-a26520a888b7"
---

# Togura - An Extremely Simple Institutional Repository

Togura（とぐら、[鳥座](https://ja.wiktionary.org/wiki/%E9%B3%A5%E5%BA%A7)）is an application for building an extremely simple institutional repository.

A working example is available at https://nabeta.github.io/togura/.

## Features

Togura supports writing metadata in [JPCOAR Schema](https://schema.irdb.nii.ac.jp/ja/schema) 2.0 and harvesting metadata via [ResourceSync](https://www.openarchives.org/rs/toc). Through [IRDB](https://irdb.nii.ac.jp/), it enables metadata search on [CiNii Research](https://cir.nii.ac.jp/) and assignment of DOIs via [JaLC](https://japanlinkcenter.org/top/). It can also output XML files for assigning JaLC DOIs without going through IRDB.

Publishing papers and research data in an institutional repository built with Togura is done by creating metadata files and HTML files in a local environment (your own computer), then uploading those files along with the paper and research data files to a web server. For this reason, it has the following features.
