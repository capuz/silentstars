---
repo: "EOCoreINT/pygeofetch"
name: "pygeofetch"
description: "Fetch any satellite data from 20+ providers with one command. USGS, Copernicus, Planet, Maxar, NASA, and more. One pipeline, any satellite."
readmeQualityOk: true
url: "https://github.com/EOCoreINT/pygeofetch"
language: "Python"
languages: ["Python"]
languagePcts: [100]
stars: 41
forks: 7
openIssues: 30
closedIssues: 24
watchers: 1
contributors: 5
recentReleases: 2
createdAt: "2026-05-22T16:20:44Z"
lastCommitAt: "2026-12-29T13:50:56Z"
lastReleaseAt: "2026-12-11T23:55:45Z"
status: "thriving"
tags: ["solo_builder", "needs_contributors", "hidden_gem", "funded"]
healthScore: 86
undervaluedScore: 41
maintainers: ["appiahkubis14", "NekoCCN", "gravion-ux"]
openGraphImageUrl: "https://opengraph.githubassets.com/ecb6950ecbe1fc06962ba4116a37d113eafc18f51c80c28f75d82628389cd514/EOCoreINT/pygeofetch"
fundingLinks: ["GITHUB:https://github.com/appiahkubis14", "KO_FI:https://ko-fi.com/appiahkubis14"]
---

# pygeofetch

**Search, check, download and process satellite data from many providers, with one Python API and one CLI.**

[Statement of need](#statement-of-need) · [Install](#installation) · [Quick start](#quick-start) · [Case study](#case-study-portuguese-bend-landslide-palos-verdes) · [Documentation](https://pygeofetch.readthedocs.io/en/latest/)

---

## Statement of need

Earth observation data are spread across many archives. Copernicus, USGS, NASA, ASF, OpenTopography and the commercial providers each have their own login, query interface and file format. Before any analysis, a researcher has to learn each of them, and the most expensive mistakes are found only after downloading: a Sentinel-1 stack mixing tracks or missing part of the area, a date with several overlapping slices, an optical scene too cloudy to use. For radar time series these mistakes cost hundreds of gigabytes and days of processing.
