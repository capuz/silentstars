---
repo: "Yousa-Mirage/ggtypst"
name: "ggtypst"
description: "Provides a seamless integration of the 'Typst' typesetting engine into 'ggplot2'."
readmeQualityOk: true
url: "https://github.com/Yousa-Mirage/ggtypst"
homepage: "https://ggtypst.yousa-mirage.com/"
language: "Rust"
languages: ["Rust", "R"]
languagePcts: [52, 48]
topics: ["ggplot2", "r", "typst"]
stars: 43
forks: 0
openIssues: 0
closedIssues: 2
watchers: 0
contributors: 1
recentReleases: 2
createdAt: "2026-03-07T08:34:05Z"
lastCommitAt: "2026-12-28T14:42:06Z"
lastReleaseAt: "2026-11-27T15:47:37Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 98
undervaluedScore: 48
maintainers: ["Yousa-Mirage"]
openGraphImageUrl: "https://opengraph.githubassets.com/ce968f76b2152f530c473faf71f664406a58176c2af78ac0ef8ad98c9805fb25/Yousa-Mirage/ggtypst"
---

# ggtypst <img src="https://raw.githubusercontent.com/Yousa-Mirage/ggtypst/HEAD/man/figures/logo.png" align="right" height="175" alt="ggtypst logo" />

stars](https://img.shields.io/github/stars/Yousa-Mirage/ggtypst?style=social)](https://github.com/Yousa-Mirage/ggtypst)
MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
version](https://img.shields.io/cran/v/ggtypst)](https://CRAN.R-project.org/package=ggtypst)
version](https://yousa-mirage.r-universe.dev/ggtypst/badges/version)](https://yousa-mirage.r-universe.dev/ggtypst)

**`ggtypst`** brings Typst-powered high-quality text and math rendering
to `ggplot2`. Without requiring a separate local Typst or LaTeX setup,
you can add rich text and math equations directly to your `ggplot2`
plots through three public API families:

- `annotate_*()` for one-off annotations
- `geom_*()` for data-driven text layers
- `element_*()` for Typst-rendered theme text

The result is drawn with grid, just like the text `ggplot2` draws
itself, so it fits the plot’s size and layout exactly.
