---
repo: "narimiran/aoc-utils"
name: "aoc-utils"
description: "Helper functions for Advent of Code"
readmeQualityOk: true
url: "https://github.com/narimiran/aoc-utils"
homepage: "https://narimiran.github.io/aoc-utils/"
language: "Clojure"
languages: ["Clojure"]
languagePcts: [100]
topics: ["advent-of-code", "adventofcode", "aoc", "clojure", "clojure-library", "helper", "utilities", "utility-library", "helper-functions", "helpers"]
stars: 5
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 0
createdAt: "2025-11-06T19:53:52Z"
lastCommitAt: "2026-11-30T14:13:26Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 75
undervaluedScore: 60
maintainers: ["narimiran"]
openGraphImageUrl: "https://opengraph.githubassets.com/2f31f8618d1817dc3887bf6e38b6b311a5e2d16be26a2d0cc0f5d8613b8d326f/narimiran/aoc-utils"
---

# AoC Utils: Helper functions for Advent of Code

These are some helper functions which I have collected
(and changed and, hopefully, improved) over the years of solving
Advent of Code in Clojure.

I usually kept them inside of each AoC repo, but now I have decided
to make a package out of it because of two reasons:
- now I don't have to copy-paste it every year, and due to some modifications
  end up with several slightly different versions of the same thing
- maybe there's somebody else who finds this useful and uses it for
  their AoC solving.
  
  
  
## Installing

Add the following to your `deps.edn` file:

``` clojure
{:deps
  ; other deps
  ,,,
  ; check the latest tag and sha in the releases/tags: 
  ; https://github.com/narimiran/aoc-utils/tags
  com.github.narimiran/aoc-utils {:git/tag "v0.13.2" :git/sha "96707ea"}
}
```

  
## Usage

``` clojure
(ns day01
  (:require [aoc-utils.core :as aoc]))

(->> (aoc/parse-lines (aoc/read-input 1) row-parsing-function)
     (aoc/sum-by row-function)
```
