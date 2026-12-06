---
repo: "xability/r-maidr"
name: "r-maidr"
description: "Converts ggplot2 and Base R plots into accessible format with MAIDR (Multimodal Access and Interactive Data Representation) — keyboard navigation, screen reader support, sonification, and braille for RStudio, R Markdown, Quarto, and Shiny"
readmeQualityOk: true
url: "https://github.com/xability/r-maidr"
homepage: "https://r.maidr.ai/"
language: "R"
languages: ["R", "HTML"]
languagePcts: [55, 44]
topics: ["a11y", "accessibility", "assistive-technology", "braille", "cran", "data-science", "data-visualization", "ggplot2", "maidr", "quarto"]
stars: 7
forks: 0
openIssues: 4
closedIssues: 139
watchers: 0
contributors: 5
recentReleases: 1
createdAt: "2025-07-09T18:46:31Z"
lastCommitAt: "2026-12-06T12:01:57Z"
lastReleaseAt: "2026-09-29T22:06:57Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 98
undervaluedScore: 84
maintainers: ["jooyoungseo", "xabilitylab"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1016931535/67dfa841-34e1-4bbf-99e5-950703c843dd"
---

# maidr <img src="https://raw.githubusercontent.com/xability/r-maidr/HEAD/man/figures/logo.svg" align="right" height="139" alt="maidr logo" />

## Overview

maidr (Multimodal Access and Interactive Data Representation) makes data visualizations accessible to users with visual impairments. It converts ggplot2 and Base R plots, and experimentally lattice charts, into interactive, accessible HTML/SVG formats with keyboard navigation, screen reader support, and sonification. maidr for R is the R binding of [MAIDR](https://maidr.ai/), the JavaScript core developed by the (x)Ability Design Lab at the University of Illinois Urbana-Champaign; the same accessibility layer is available for Python as [py-maidr](https://py.maidr.ai/).

The package provides two main functions:

- `show()` displays an interactive accessible plot in RStudio Viewer or browser
- `save_html()` writes a plot to an HTML file, with the MAIDR.js library in a `lib/` folder beside it

## Installation

maidr requires R 4.0.0 or later. Install the stable release from CRAN:

``` r
install.packages("maidr")
```

Or install the development version from GitHub:
