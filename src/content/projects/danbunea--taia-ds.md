---
repo: "DanBunea/taia.ds"
name: "taia.ds"
description: "Datastar + XState-style state machines + Clojure: an opinionated, component-based library for server-side UI."
readmeQualityOk: true
url: "https://github.com/DanBunea/taia.ds"
homepage: "https://cljdoc.org/d/io.github.danbunea/taia.ds"
language: "Clojure"
languages: ["Clojure"]
languagePcts: [89]
stars: 11
forks: 0
openIssues: 0
closedIssues: 0
watchers: 1
contributors: 2
recentReleases: 0
createdAt: "2026-11-09T16:50:19Z"
lastCommitAt: "2026-12-07T10:35:00Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem"]
healthScore: 88
undervaluedScore: 37
maintainers: ["DanBunea"]
openGraphImageUrl: "https://opengraph.githubassets.com/7d30229fef842abaa72b57c2bb4473d37888a08e465eb8bbf58fe034e5c803ae/DanBunea/taia.ds"
---

# taia.ds

Datastar + XState-style state machines + Clojure: an opinionated, component-based library for server-side UI.

```clojure
io.github.danbunea/taia.ds {:mvn/version "0.6.1"}
```

Or start a new application from the [`taia/app` template](https://github.com/DanBunea/taia.ds/blob/HEAD/docs/new-project.md). It sets up a Polylith
workspace with async Jetty, `bb dev` with an nREPL, tests, an uberjar, and the counter and live counter
ready to edit:

```shell
clojure -Tnew create :template io.github.danbunea/taia.ds%template%taia/app :name acme/shop
cd shop && bb dev
```
You may need to do this before, and only once to install deps-new
```shell
clojure -Ttools install-latest :lib io.github.seancorfield/deps-new :as new   # once
```
