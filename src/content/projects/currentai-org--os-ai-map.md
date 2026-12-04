---
repo: "currentai-org/os-ai-map"
name: "os-ai-map"
description: "Curated data and models behind the Open Source AI Gap Map"
readmeQualityOk: true
url: "https://github.com/currentai-org/os-ai-map"
homepage: "https://aipotluck.org/map"
language: "Python"
languages: ["Python"]
languagePcts: [100]
stars: 69
forks: 4
openIssues: 47
closedIssues: 190
watchers: 2
contributors: 6
recentReleases: 4
createdAt: "2026-06-09T10:38:34Z"
lastCommitAt: "2026-12-04T04:36:28Z"
lastReleaseAt: "2026-11-12T23:50:22Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 95
undervaluedScore: 40
maintainers: ["ccerv1", "github-actions[bot]", "claude"]
openGraphImageUrl: "https://opengraph.githubassets.com/a20ebfa1cff516db3cc76fed6eb87792b48b992946c182f1fe27137e1d1655f9/currentai-org/os-ai-map"
---

**The public data + scoring behind the [Open Source AI Gap Map](https://map.currentai.org/).**

---

The open source AI stack is already strong, but it's fragmented, duplicative, and hard to
see as a whole. The [Open Source AI Gap Map](https://map.currentai.org/) makes it legible: a
living map of what exists across the stack, how open each piece is, how widely it's used, and
where the gaps are — so the community can see where to build, where to invest, and where to
open things up.

This repo is the data behind that map. Everything is curated YAML in `sources/`; a
deterministic pipeline validates it, serializes it to `build/notebook_data.json`, and renders
the published map.

---

## Contribute

The map is a public, iterative effort, and community curation is the point. There are two ways in:

1. **File an issue** (no code needed):
   [suggest a product](https://github.com/currentai-org/os-ai-map/issues/new?template=suggest-a-product.yml),
   [report an error](https://github.com/currentai-org/os-ai-map/issues/new?template=report-an-error.yml), or
   [propose a category](https://github.com/currentai-org/os-ai-map/issues/new?template=propose-a-category.yml).
