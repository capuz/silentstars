---
repo: "GMOD/ggbandage"
name: "ggbandage"
description: "Pangenome graph figures as ggplot2 layers, laid out by the Bandage engine from @jbrowse/bandage-core"
readmeQualityOk: true
url: "https://github.com/GMOD/ggbandage"
homepage: "https://gmod.org/ggbandage/"
language: "R"
languages: ["R"]
languagePcts: [91]
stars: 8
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 11
recentReleases: 1
createdAt: "2026-10-10T13:44:06Z"
lastCommitAt: "2026-12-04T19:54:34Z"
lastReleaseAt: "2026-12-04T18:28:25Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 80
undervaluedScore: 50
maintainers: ["cmdcolin", "github-actions[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/a0be15f2d87f41a753f0b6b8bdb25cfe0ab4330b9841190576c5778852e39c38/GMOD/ggbandage"
---

# ggbandage

R ggplot2 style plotting of [Bandage](https://github.com/rrwick/Bandage)

Bandage's layouts, from
[`@jbrowse/bandage-core`](https://github.com/GMOD/bandage-core), drawn as
ordinary ggplot2 layers that take scales, themes, `patchwork` and vector output.

The package is not on CRAN yet, so install it from GitHub:

```r
pak::pak("GMOD/ggbandage")
```

## Usage

```r
library(ggbandage)

walks <- "https://jbrowse.org/demos/hprc/hprc-v2.1-mc-grch38-f8.GRCh38.walks.gz"
kiv2 <- "chr6:160,616,004-160,646,753"

g <- bandage_layout(
  walks,
  region = kiv2, haplotypes = "HG00097#1",
  walks = c("GRCh38", "HG00097#1"),
  facet = "walk", ncol = 2
)
autoplot(g)
```

`bandage_layout()` takes a graph and returns its nodes, edges and walks as data
frames, laid out as Bandage lays them out; `autoplot()` draws them. `walks`
lifts the walks it names out of the graph, here coloured along their length, and
`facet` gives each a panel.

## Gallery

More, with code, in
[the gallery](https://github.com/GMOD/ggbandage/blob/main/docs/gallery.md).
