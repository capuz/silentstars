---
repo: "bartman/blot"
name: "blot"
description: "📈 console graphing / plotting library written in C"
readmeQualityOk: true
url: "https://github.com/bartman/blot"
language: "C++"
languages: ["C++", "C"]
languagePcts: [70, 22]
topics: ["plotting", "plot", "visualization", "text", "c", "console", "graph"]
stars: 15
forks: 2
openIssues: 0
closedIssues: 0
watchers: 2
contributors: 4
recentReleases: 1
createdAt: "2021-09-30T14:14:26Z"
lastCommitAt: "2026-12-15T23:37:45Z"
lastReleaseAt: "2026-12-04T14:46:56Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "legacy_hero"]
healthScore: 89
undervaluedScore: 64
maintainers: ["bartman"]
openGraphImageUrl: "https://opengraph.githubassets.com/459438352956e3d81e5475e05d804560d61133311834533c05353a1aad8a2bc1/bartman/blot"
---

# blot

Blot is a plotting library written in C, that plots data onto a string buffer.

That's right, there are no images, just text -- see examples below.

There is a C++ wrapper provided, as well as a CLI tool.

Site: [bartman.github.io/blot](https://bartman.github.io/blot/)

GitHub: [github.com/bartman/blot](https://github.com/bartman/blot/)

Copyright © 2021-2025 Bart Trojanowski

Licensed under LGPL v2.1, or any later version.

## Noteworthy features

  * plots to the console as text (by calling `puts()`/`printf()`)
  * very very fast (compared to python alternatives)
  * very very memory usage friendly
  * can plot multiple datasets on one canvas
  * uses familiar figure based API (similar to existing python plotting frameworks)
  * supports braille plotting (like [plotille](https://github.com/tammoippen/plotille))
  * data arrays can be provided in various types (`int16`, `int32`, `int64`, `double`, or `float`)
  * there is a C++ wrapper, with limited features, for convenience
  * there is a CLI tool that can plot from files or using output of commands
