---
repo: "magicsunday/webtrees-statistics"
name: "webtrees-statistics"
description: "SVG statistics dashboard module for the webtrees genealogy application — six themed tabs of interactive D3.js charts (donut, bar, sankey, population pyramid, world map and more)."
readmeQualityOk: true
url: "https://github.com/magicsunday/webtrees-statistics"
homepage: "https://magicsunday.github.io/"
language: "PHP"
languages: ["PHP"]
languagePcts: [83]
topics: ["webtrees-module", "chart", "d3", "d3js", "dashboard", "data-visualization", "family-tree", "genealogy", "module", "statistics"]
stars: 9
forks: 3
openIssues: 46
closedIssues: 399
watchers: 2
contributors: 4
recentReleases: 0
createdAt: "2023-12-14T09:52:14Z"
lastCommitAt: "2026-12-26T20:44:40Z"
lastReleaseAt: "2026-06-13T19:37:03Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "funded"]
healthScore: 96
undervaluedScore: 79
maintainers: ["magicsunday", "renovate[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/30629c9a1b851bfbeb1dcb8dd08502014105c2b594618c3dab967cdae7e5f546/magicsunday/webtrees-statistics"
fundingLinks: ["CUSTOM:https://paypal.me/magicsunday"]
discussionCount: 0
---

* [Statistics](#statistics)
  * [Installation](#installation)
    * [Manual installation](#manual-installation)
    * [Using Composer](#using-composer)
    * [Using Git](#using-git)
  * [Update](#update)
  * [Configuration](#configuration)
  * [Usage](#usage)
  * [Troubleshooting](#troubleshooting)
  * [Development](#development)

# Statistics
This module provides a six-tab statistics dashboard for the [webtrees](https://www.webtrees.net) genealogy application.
Above the tabs a dark hero strip carries the tree title and six headline metrics; the tabs themselves group cards
thematically per topic (Overview, Names, Life span, Family, Places, Tree health) and render their data through donut /
line / bar / stacked / population-pyramid / chord / sankey / stream / world-map / name-bubbles / month-radial /
mirror-histogram / gauge / box-plot / heatmap / treemap / event-timeline widgets from the shared
[`@magicsunday/webtrees-chart-lib`](https://github.com/magicsunday/webtrees-chart-lib).

## Installation
Requires **webtrees 2.2.7** or a later 2.2 release and **PHP 8.3** or a later PHP 8 release.
