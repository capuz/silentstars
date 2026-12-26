---
repo: "seancorfield/deps-new"
name: "deps-new"
description: "Create new projects for the Clojure CLI / deps.edn"
readmeQualityOk: true
url: "https://github.com/seancorfield/deps-new"
language: "Clojure"
languages: ["Clojure", "Go Template"]
languagePcts: [77, 23]
stars: 458
forks: 21
openIssues: 2
closedIssues: 58
watchers: 4
contributors: 12
recentReleases: 0
createdAt: "2021-08-05T06:44:14Z"
lastCommitAt: "2026-12-26T20:43:54Z"
lastReleaseAt: "2021-11-13T17:52:35Z"
status: "thriving"
tags: ["solo_builder", "legacy_hero", "funded"]
healthScore: 93
undervaluedScore: 35
maintainers: ["seancorfield", "borkdude"]
openGraphImageUrl: "https://opengraph.githubassets.com/b240b55b3f331b168419d435359621971ffc2ac8c6c3c5e7717a4e45c17fecaf/seancorfield/deps-new"
fundingLinks: ["GITHUB:https://github.com/seancorfield"]
---

# deps-new

Create new projects for use with the Clojure CLI and `deps.edn`.

Discuss on [](https://clojurians.slack.com/app_redirect?channel=deps-new).

> [My AI Usage Statement](https://corfield.org/blog/2026/08/02/ai/)

## Installation

Intended to be installed as a [tool](https://clojure.org/reference/clojure_cli#tools) (Clojure CLI 1.11.1.1149 or later).

```bash
clojure -Ttools install-latest :lib io.github.seancorfield/deps-new :as new
```

> Note: if you get an error about `No known ancestor relationship between git versions` then you probably installed [`clj-new`](https://github.com/seancorfield/clj-new) `:as new` previously, so you will need to remove that first: `clojure -Ttools remove :tool new`. `clj-new` should be installed `:as clj-new` if you want to use both tools.

_`deps-new` only supports `:local/root` and `git`-based coordinates, not Maven/Clojars coordinates. If you want an alternative that supports distributing your templates using Maven/Clojars look at [clj-new](https://github.com/seancorfield/clj-new) but bear in mind I am no longer actively maintaining that._
