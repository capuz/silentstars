---
repo: "Reddimus/spc-cpp"
name: "spc-cpp"
description: "C++23 client for NOAA Storm Prediction Center convective and fire-weather outlooks, mesoscale discussions, watches, and storm reports."
readmeQualityOk: true
url: "https://github.com/Reddimus/spc-cpp"
language: "C++"
languages: ["C++"]
languagePcts: [82]
topics: ["arcgis", "cmake", "cpp", "cpp-library", "cpp23", "fire-weather", "geojson", "meteorology", "noaa", "nws"]
stars: 108
forks: 3
openIssues: 0
closedIssues: 29
watchers: 0
contributors: 1
recentReleases: 6
createdAt: "2026-05-17T08:35:56Z"
lastCommitAt: "2026-12-12T18:53:41Z"
lastReleaseAt: "2026-10-25T22:44:18Z"
status: "thriving"
tags: ["solo_builder", "release_machine"]
healthScore: 97
undervaluedScore: 38
maintainers: ["Reddimus", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/e784be93aa6c599fad41167ffb101dc6307581f049eba2041a77f44cf9ca5ed8/Reddimus/spc-cpp"
---

# spc-cpp

Check a location against a NOAA Storm Prediction Center (SPC) outlook from the terminal or C++23. No API key required. These maps are saved examples, not live warnings. For current forecasts, visit the [Storm Prediction Center](https://www.spc.noaa.gov/).

[Explore four maps without installing](#supported-products) · [Build a C++ app](#install-and-build) · API reference: [v0.4.25](https://reddimus.github.io/spc-cpp/v0.4.25/) / [main](https://reddimus.github.io/spc-cpp/) · [Releases](https://github.com/Reddimus/spc-cpp/releases) · [Report a bug or request a feature](https://github.com/Reddimus/spc-cpp/issues/new/choose)

**What did the map show for Wichita?** Enhanced risk (`ENH`). The orange area sits in a hole in the yellow slight-risk (`SLGT`) area, so the city matches only orange. Here's the result from the saved map:

```text
Saved GeoJSON: expired (2026-05-18 12:00Z to 2026-05-19 12:00Z)
Matches: ENH
```

## Try the map without writing C++

**macOS 13.4+ with Homebrew** (Intel or Apple silicon): paste these commands into Terminal to reproduce the result:
