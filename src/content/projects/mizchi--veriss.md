---
repo: "mizchi/veriss"
name: "veriss"
description: "verified accessible style sheet and prover"
readmeQualityOk: true
url: "https://github.com/mizchi/veriss"
language: "JavaScript"
languages: ["JavaScript", "TypeScript"]
languagePcts: [72, 24]
stars: 18
forks: 1
openIssues: 3
closedIssues: 44
watchers: 0
contributors: 2
recentReleases: 5
createdAt: "2026-11-19T07:08:45Z"
lastCommitAt: "2026-12-28T13:31:39Z"
lastReleaseAt: "2026-12-20T13:14:58Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 98
undervaluedScore: 52
maintainers: ["mizchi"]
openGraphImageUrl: "https://opengraph.githubassets.com/6242e3ad6d4ebdbf81f158c6395b9158a7e08e01b9f29a70a60a847470948a3b/mizchi/veriss"
---

# veriss

[日本語](https://github.com/mizchi/veriss/blob/HEAD/README.ja.md)

veriss checks CSS against the markup it styles without opening a browser. It reads HTML or a component's source,
expands the states the component can be in, and lays each state out over a whole range of viewport widths at once.
What it reports is the width range where something breaks, not a screenshot at one width.

```
src/broken/ProfileCard.vue:7  error    E_LAYOUT_ITEM_SIZE  .card requires 480px but receives 400px on inline axis at viewport 400px × 690px (also: 1 box inside it reaches past the viewport)
    fix: give the box room (a flexible track, max-width: 100%, min-width: 0) or let it shrink
src/broken/ProductCard.vue:8  error    E_CSS_MODULE_CLASS  $style.titel: the CSS module has no class .titel, so the element gets no class from it
    fix: name a class the module defines (or add the rule to the module)
```
