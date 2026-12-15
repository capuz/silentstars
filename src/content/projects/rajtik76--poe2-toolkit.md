---
repo: "rajtik76/poe2-toolkit"
name: "poe2-toolkit"
description: "TypeScript toolkit for Path of Exile 2. Extract typed data from the official patch server and render the passive tree and tooltips. No game data or art bundled."
readmeQualityOk: true
url: "https://github.com/rajtik76/poe2-toolkit"
homepage: "https://poe2-toolkit.rajtik.com"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [94]
topics: ["dds", "extractor", "game-data", "ggpk", "passive-tree", "path-of-exile", "poe2", "react", "skill-tree", "typescript"]
stars: 10
forks: 4
openIssues: 11
closedIssues: 36
watchers: 0
contributors: 2
recentReleases: 0
createdAt: "2026-06-22T12:40:51Z"
lastCommitAt: "2026-12-15T23:41:10Z"
lastReleaseAt: "2026-06-25T22:18:38Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "under_pressure"]
healthScore: 95
undervaluedScore: 56
maintainers: ["rajtik76"]
openGraphImageUrl: "https://opengraph.githubassets.com/e60838ffbc9d5cad7d797df3fa618bcbd48d29471531781e06b1067557dd53b2/rajtik76/poe2-toolkit"
---

# poe2-toolkit

A TypeScript toolkit for **Path of Exile 2**. Extract typed data from the
official patch server, then use it to render the passive tree and tooltips.

**Code only.** The repository and the npm packages contain no game data or art,
not even as test fixtures.

  The <b>Explorer</b> shows what the packages produce for the passive tree, classes, gems and tooltips, stage by stage,
  with the code that gets it. Used in production by <a href="#used-by">exile2exile</a>: <a href="https://poe2.rajtik.com/tree">poe2.rajtik.com/tree</a>

## Why this exists

Path of Exile 2's official passive-tree export is leaner than PoE1's - it ships
the nodes and edges but not the orbit, sprite, or zoom constants you need to draw
them, so rendering it faithfully is real work. The tools that do that today are
full applications (planners) that bundle a snapshot of game data and drift out of
date; the one widely-used typed data library, `pathofexile-dat`, extracts data
but does not render.

This toolkit fills that gap as **libraries, not an app**:
