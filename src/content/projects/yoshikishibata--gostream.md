---
repo: "YoshikiShibata/gostream"
name: "gostream"
description: "Stream API like Java implemented in Go"
readmeQualityOk: true
url: "https://github.com/YoshikiShibata/gostream"
language: "Go"
languages: ["Go"]
languagePcts: [100]
stars: 17
forks: 1
openIssues: 1
closedIssues: 0
watchers: 2
contributors: 2
recentReleases: 8
createdAt: "2020-06-20T02:04:38Z"
lastCommitAt: "2026-12-19T09:27:45Z"
lastReleaseAt: "2026-12-17T19:48:57Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "legacy_hero", "release_machine"]
healthScore: 69
undervaluedScore: 51
maintainers: ["YoshikiShibata"]
openGraphImageUrl: "https://opengraph.githubassets.com/02549681e6eca87554a19a7c7d4d7a60c0c789dbf0ade26db86dcee6d405879a/YoshikiShibata/gostream"
---

# gostream

`gostream` package provides a Stream API similar to Java, using Go generics.
Since Go 1.27 supports **generic methods** on concrete types, `Stream[T]` is
now a struct so that operations like `Map`/`FlatMap` can be chained in the
Java style.

**CAUTION**: This package was not intended for practical use. I created it to explore whether a Java-like Stream API could be implemented using Go generics, and I do not recommend using it in production.
