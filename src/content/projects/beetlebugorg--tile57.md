---
repo: "beetlebugorg/tile57"
name: "tile57"
description: "⚓ A high-performance, low-memory S-57/S-101/raster chart engine: vector tiles, S-101 styles, PNG, PDF, and C API."
readmeQualityOk: true
url: "https://github.com/beetlebugorg/tile57"
homepage: "https://beetlebug.org/tile57/"
language: "Zig"
languages: ["Zig"]
languagePcts: [72]
topics: ["charts", "ecdis", "marine", "nautical", "noaa", "s101", "s52", "s57", "zig", "nautical-charts"]
stars: 21
forks: 3
openIssues: 13
closedIssues: 40
watchers: 3
contributors: 3
recentReleases: 1
createdAt: "2026-06-26T10:47:37Z"
lastCommitAt: "2026-12-25T02:19:03Z"
lastReleaseAt: "2026-12-23T16:43:02Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 85
undervaluedScore: 47
maintainers: ["beetlebug-josephine[bot]", "beetlebug-drew[bot]", "beetlebug-reed[bot]"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1281228208/de14179d-1236-4b91-8374-6f9c0f9928ac"
---

tile57 turns the official charts of NOAA and other hydrographic offices into maps:<br>
  on a web page, in your own program, or on paper.

  &nbsp;·&nbsp;
  &nbsp;·&nbsp;

> **Warning**
>
> tile57 is not a certified navigation product. Do not use it to navigate. Read [Known limitations](https://github.com/beetlebugorg/tile57/blob/HEAD/docs/docs/limitations.md).

## Draw your first chart

NOAA gives its charts away, and one of them is in this repository. These three commands install tile57, get the chart, and draw it:

```sh
brew install beetlebugorg/tap/tile57
curl -LO https://raw.githubusercontent.com/beetlebugorg/tile57/main/bindings/go/testdata/US5MD1MC.000
tile57 png US5MD1MC.000 --view -76.48,38.974,15 --size 800x600 -o chart.png
```

`--view` is the longitude, the latitude, and the zoom. For Linux and Windows, get the program from the [releases](https://github.com/beetlebugorg/tile57/releases).

No terminal? Open the [live demo](https://beetlebug.org/tile57/demo/), and drop a [free chart of NOAA](https://charts.noaa.gov/ENCs/ENCs.shtml) on it. The chart stays in your browser.
