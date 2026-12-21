---
repo: "Edgar-Mendonca/Datum-Plot"
name: "Datum-Plot"
description: "Analyse data and make publication-ready graphs"
readmeQualityOk: true
url: "https://github.com/Edgar-Mendonca/Datum-Plot"
homepage: "https://edgar-mendonca.github.io/Datum/apps/plot/"
language: "Python"
languages: ["Python", "TypeScript"]
languagePcts: [46, 25]
topics: ["analysis", "graph", "graphical-analysis", "mcp-tools", "scientific-visualization", "anova", "statistics", "t-test", "mcp", "mcp-server"]
stars: 14
forks: 1
openIssues: 18
closedIssues: 126
watchers: 0
contributors: 2
recentReleases: 10
createdAt: "2026-10-24T19:03:11Z"
lastCommitAt: "2026-12-21T19:46:20Z"
lastReleaseAt: "2026-10-27T09:01:42Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine", "under_pressure"]
healthScore: 87
undervaluedScore: 57
maintainers: ["claude"]
openGraphImageUrl: "https://opengraph.githubassets.com/f0111dbae8e75920f67d23d40189fff576631b8235b34bcf65fc19158288f0f7/Edgar-Mendonca/Datum-Plot"
---

# Datum Plot

**Scientific graphs, statistics and curve fitting.**

## What it does

Datum Plot is part of Datum; see its page: https://edgar-mendonca.github.io/Datum/apps/plot

Datum Plot keeps a project as a chain: **data tables → analyses → results → graphs → layouts**. Everything stays linked, so changing a value updates every result and graph that uses it.

### Data
- **Tables for every kind of experiment**: XY, column (one group per column), grouped (two factors), contingency (counts), survival, nested and multiple-variable tables. Replicates or a mean with SD or SEM and N; dates and times in the X column, drawn on date axes. Paste from a spreadsheet, fill series, exclude a value without deleting it.
- **Worksheets** with free columns, units and comments, and **column formulas** such as `log10(A)` or `(B - mean(B)) / sd(B)` that update as the data change.
- **Import** CSV, TXT, .xlsx and .pzfx files, HDF5 and NetCDF variables (.h5, .nc) with their units, 96- and 384-well plates and many runs at once. Large data sets (hundreds of thousands of points) stay quick.
- **Graph digitizer**: read the points of a published graph from its picture into a table.
