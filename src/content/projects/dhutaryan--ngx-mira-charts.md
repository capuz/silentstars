---
repo: "dhutaryan/ngx-mira-charts"
name: "ngx-mira-charts"
description: "Composable SVG charts for Angular, built on signals. Axes, grid, tooltip, legend and each series are components in your template. No d3, no runtime dependencies."
readmeQualityOk: true
url: "https://github.com/dhutaryan/ngx-mira-charts"
homepage: "https://dhutaryan.github.io/ngx-mira-charts/"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [94]
topics: ["angular", "bar-chart", "charts", "data-visualization", "line-chart", "svg"]
stars: 6
forks: 0
openIssues: 25
closedIssues: 16
watchers: 0
contributors: 1
recentReleases: 10
createdAt: "2026-11-27T13:05:46Z"
lastCommitAt: "2026-12-04T19:57:18Z"
lastReleaseAt: "2026-12-02T19:56:24Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine", "under_pressure"]
healthScore: 88
undervaluedScore: 46
maintainers: ["dhutaryan"]
openGraphImageUrl: "https://opengraph.githubassets.com/493d581f32d1e044319a66c546eee2af0250668dc4dd5e9f267082b1ad4be809/dhutaryan/ngx-mira-charts"
---

# ngx-mira-charts

Composable SVG charts for Angular, built on signals. A chart is put together in your template, from parts: the axes, the grid, the cursor, the tooltip, the legend, and a `<mira-line>` or a `<mira-bar>` for each series. Each part takes its settings as inputs, so there's no options object to fill in.

> Early days: the versions are 0.x, and the API may change between them.

## Why this one

- 🧩 **Composed in the template.** Write the parts you need and leave out the rest. A second `<mira-bar>` makes grouped bars, and a `stackId` on each stacks them, with nothing to set on the chart.
- 📋 **Your rows, in their own shape.** A chart takes an array of plain objects, and each series reads its values by `dataKey`. The values must be numbers: a string, even `'42'`, is left out.
- 🅰️ **Angular all the way down.** Standalone components with signal inputs, OnPush throughout, with zone.js or without it.
- 🪶 **Small.** No d3 and no chart engine, and no runtime dependencies beyond `tslib`.
