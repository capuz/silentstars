---
repo: "petres/gen-vis"
name: "gen-vis"
description: "A declarative d3 visualisation library: a chart is described by a JSON definition and a data file"
readmeQualityOk: true
url: "https://github.com/petres/gen-vis"
homepage: "https://petres.github.io/gen-vis/"
language: "HTML"
languages: ["HTML"]
languagePcts: [90]
topics: ["charting-library", "charts", "choropleth", "d3", "d3js", "data-visualization", "dataviz", "declarative", "json", "json-schema"]
stars: 5
forks: 0
openIssues: 0
closedIssues: 0
watchers: 1
contributors: 2
recentReleases: 0
createdAt: "2022-08-01T10:35:43Z"
lastCommitAt: "2026-12-29T14:37:10Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 80
undervaluedScore: 75
maintainers: ["petres"]
openGraphImageUrl: "https://opengraph.githubassets.com/54a657a1480a42a829910f194b8c73d5ceba8bd0c18524058da0959fe6c8757c/petres/gen-vis"
---

# gen-vis

**[Examples](https://petres.github.io/gen-vis/)**: ten charts with
different looks. You can edit their definitions and CSS on the page, and
the charts update as you type.

A declarative d3 visualisation library: a JSON definition (the *def*) and a
data file (CSV, TSV, JSON or parquet) describe a chart. It draws line,
point, bar (stacked, dodged), area and heatmap charts, error bars,
histograms and strip plots, polar charts (e.g. radar, rose and pie charts)
and maps, with legends, hover, facets (also grids of them) and controls. A page
draws a chart from a definition file or object and styles it with CSS; the
same definition exports to SVG, PNG or PDF for documents.

## A first chart

Two files in a directory. The definition `chart.json`, with its few rows in
it:
