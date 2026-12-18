---
repo: "kataras/jev"
name: "jev"
description: "A Go client for the TypeSafe AI's System One API and its model, Jev."
readmeQualityOk: true
url: "https://github.com/kataras/jev"
homepage: "https://docs.typesafe.ai/introduction"
language: "Go"
languages: ["Go"]
languagePcts: [100]
topics: ["ai-coding", "ai-tools", "go", "golang", "jev", "jev-ai"]
stars: 8
forks: 3
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 3
createdAt: "2026-09-21T14:02:22Z"
lastCommitAt: "2026-12-18T22:24:33Z"
lastReleaseAt: "2026-12-18T21:14:51Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 58
undervaluedScore: 29
maintainers: ["kataras"]
openGraphImageUrl: "https://opengraph.githubassets.com/0287fd65ab3459e7ba9a0e8d2a09c55196f19e1745d1650c914b3196c304ed7d/kataras/jev"
---

# jev


A Go client for the [TypeSafe](https://typesafe.ai) System One API and its model, Jev.

Jev does not write text. You send a state (a string, or JSON such as a ticket, a log, or the current state of a program) and one or more named questions. The call returns a typed answer and a probability for every question. Adding questions to the same call does not add a round trip. The state can also hold a picture, and a box question says where in it one thing is.

This module is not affiliated with TypeSafe AI. The official clients are the [JavaScript SDK](https://github.com/typesafe-ai/typesafe-sdk-js) and the [Python SDK](https://github.com/typesafe-ai/typesafe-sdk-python). The HTTP contract is the [System One API](https://docs.typesafe.ai/api).

## Install

Go 1.27 or newer. Two dependencies: `golang.org/x/time` for the rate limiter and `golang.org/x/image` for resampling in `FitImage`.

```sh
go get github.com/kataras/jev
```

Please star this open source project to attract more developers so that together we can improve it even more!
