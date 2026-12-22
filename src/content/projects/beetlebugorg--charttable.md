---
repo: "beetlebugorg/charttable"
name: "charttable"
description: "🗺️ A native map renderer for the MapLibre style spec."
readmeQualityOk: true
url: "https://github.com/beetlebugorg/charttable"
homepage: "https://beetlebug.org/charttable/"
language: "Zig"
languages: ["Zig"]
languagePcts: [91]
stars: 5
forks: 0
openIssues: 7
closedIssues: 1
watchers: 1
contributors: 1
recentReleases: 1
createdAt: "2026-08-12T17:28:18Z"
lastCommitAt: "2026-12-22T19:59:15Z"
lastReleaseAt: "2026-11-30T18:09:25Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 66
undervaluedScore: 26
maintainers: ["beetlebugorg"]
openGraphImageUrl: "https://opengraph.githubassets.com/5b8850debafdcf8936c1b27cf04cf390ba212a075174c442916caf2426430fab/beetlebugorg/charttable"
---

charttable draws a style and its tiles on the GPU, in a window of your app,
  through a C API and a Zig API.

  &nbsp;·&nbsp;
  &nbsp;·&nbsp;
  &nbsp;·&nbsp;

---

You give charttable a style JSON document of the [MapLibre Style Specification](https://maplibre.org/maplibre-style-spec/) and a place that gives tiles. It draws the map, and your app keeps its window, its events, and its network code.

> **Note**
>
> charttable draws a part of the style spec. The goal is the full spec. [Style spec support](https://github.com/beetlebugorg/charttable/blob/HEAD/docs/docs/style-support.md) lists the layers and the properties that it draws, and [Known limitations](https://github.com/beetlebugorg/charttable/blob/HEAD/docs/docs/limitations.md) lists the known faults.

charttable drew this picture on macOS with Metal. The tiles come from [tile57](https://beetlebug.org/tile57/) and the NOAA chart US5MD1MC, and the style is `test/assets/chart-day-style.json` of the repository. NOAA [releases its chart products with no restrictions on their use](https://nauticalcharts.noaa.gov/data/data-licensing.html). The picture is not for navigation.
