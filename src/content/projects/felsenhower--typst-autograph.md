---
repo: "felsenhower/typst-autograph"
name: "typst-autograph"
description: "Automatic graph layout for fletcher"
readmeQualityOk: true
url: "https://github.com/felsenhower/typst-autograph"
homepage: "https://typst.app/universe/package/autograph"
language: "Typst"
languages: ["Typst"]
languagePcts: [95]
stars: 6
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 0
createdAt: "2026-02-19T17:17:39Z"
lastCommitAt: "2026-11-28T12:12:56Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 80
undervaluedScore: 60
maintainers: ["felsenhower"]
openGraphImageUrl: "https://opengraph.githubassets.com/a544f29381863fd06d8ade6a2ae8005453c545c4d026822d455ef4d57f609a03/felsenhower/typst-autograph"
---

# autograph

A [Typst](https://typst.app/) package for drawing graphs with automatic layout, built on top of [fletcher](https://github.com/Jollywatt/typst-fletcher) and [Graphviz](https://graphviz.org/).

## Documentation

See the [manual](https://github.com/felsenhower/typst-autograph/blob/v0.1.3/docs/manual.pdf) for a guide on styling and mixing with fletcher, and a reference of all functions.

## Usage Examples

```typ
#import "@preview/autograph:0.1.3": diagram, node, edge
#diagram(
  node(<foo>),
  node(<bar>),
  node(<baz>),
  edge(<foo>, <bar>),
  edge(<foo>, <baz>),
  edge(<baz>, <bar>),
)
```

## Changelog

### Upcoming

- Decouple graph styles from diagram styles: You can now pass something like `graph-options: (node-shape: "rect")` and it will only apply to autograph nodes.
- Add a manual

### 0.1.3

- Implement strong ordering guarantees: The order of all elements inside a `diagram` is completely preserved, including fletcher elements.
- Re-export dependencies (`fletcher`, `diagraph-layout`, ...)
- Refactor:
  - Restructure source files
  - Add tests and linting (`tytanic`, `tinymist`, `typst-package-check`)
  - Add CI
