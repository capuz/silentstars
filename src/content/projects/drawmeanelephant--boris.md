---
repo: "drawmeanelephant/boris"
name: "boris"
description: "Boris is a local-first Zig documentation compiler: Markdown → validated content graph → static HTML, JSON IR, RAG, and AI Context Bundles. Built for durable docs, migration experiments, and no JavaScript runtime at publish time."
readmeQualityOk: true
url: "https://github.com/drawmeanelephant/boris"
language: "Zig"
languages: ["Zig"]
languagePcts: [80]
stars: 7
forks: 1
openIssues: 6
closedIssues: 485
watchers: 0
contributors: 4
recentReleases: 3
createdAt: "2026-07-12T13:15:07Z"
lastCommitAt: "2026-12-16T01:00:31Z"
lastReleaseAt: "2026-12-04T14:20:12Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 100
undervaluedScore: 63
maintainers: ["drawmeanelephant"]
openGraphImageUrl: "https://opengraph.githubassets.com/fa2b6080e605c46bd3431283aba7983f81beb3a26d5a42deedbc6029a0c15dbd/drawmeanelephant/boris"
---

# Boris

**The Content Exit Hatch**

Boris is a graph-native publication compiler. It turns Markdown into a
validated content graph, then publishes that graph to one or more contracted
targets. HTML `dist/` is the default target, not the whole product.

Write content locally. Build with one native binary. Inspect the output. Ship
it to a static host, to GitHub Pages, to Standard.site, or to a machine
projection — from the same frozen graph.

[Live docs site](https://drawmeanelephant.github.io/boris/) ·
[Authoring spine](https://github.com/drawmeanelephant/boris/blob/HEAD/docs/authoring-spine.md) ·
[Status](https://github.com/drawmeanelephant/boris/blob/HEAD/docs/STATUS.md) ·
[Contracts](https://github.com/drawmeanelephant/boris/blob/HEAD/docs/contracts/) ·
[GitHub Pages](https://github.com/drawmeanelephant/boris/blob/HEAD/docs/github-pages.md) ·
[Standard.site](https://github.com/drawmeanelephant/boris/blob/HEAD/docs/standard-site.md) ·
[Migration](https://github.com/drawmeanelephant/boris-migration-lab)

## Quick start

Use [Zig 0.17+](https://ziglang.org/) to build Boris and create a docs site
in `my-site/`. Zig fetches the pinned Oliver Markdown library during the build.
