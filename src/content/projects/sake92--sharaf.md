---
repo: "sake92/sharaf"
name: "sharaf"
description: "Minimalistic Scala 3 web framework"
readmeQualityOk: true
url: "https://github.com/sake92/sharaf"
homepage: "https://sake92.github.io/sharaf/"
language: "Scala"
languages: ["Scala"]
languagePcts: [97]
topics: ["http-server", "scala", "scala3", "http", "webframework", "htmx"]
stars: 68
forks: 3
openIssues: 3
closedIssues: 37
watchers: 4
contributors: 5
recentReleases: 0
createdAt: "2023-04-06T01:38:35Z"
lastCommitAt: "2026-12-08T13:45:44Z"
lastReleaseAt: "2025-11-01T08:17:12Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "funded"]
healthScore: 98
undervaluedScore: 52
maintainers: ["sake92"]
openGraphImageUrl: "https://opengraph.githubassets.com/57b85beb93f7bb7fe12c61745b322922e9ee8a8266aafe42cdd0f3b389043147/sake92/sharaf"
fundingLinks: ["GITHUB:https://github.com/sake92", "KO_FI:https://ko-fi.com/sake92"]
discussionCount: 1
---

# Sharaf :nut_and_bolt: [](https://http-arena.com/#type=experimental&tuned=0)

Your new favorite, simple, intuitive, batteries-included scala3 web framework.

Documentation at https://sake92.github.io/sharaf/

Hello world example:
```scala
//> using scala 3.9.0
//> using dep ba.sake::sharaf-potateh:0.25.0

import ba.sake.sharaf.*
import ba.sake.sharaf.potateh.PotatehSharafServer

val routes = Routes {
  case GET -> Path("hello", name) =>
    Response.withBody(s"Hello $name")
}

PotatehSharafServer(routes, host = "localhost", port = 8181).start()
```
