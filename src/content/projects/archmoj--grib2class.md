---
repo: "archmoj/grib2class"
name: "grib2class"
description: "JavaScript grib2 reader"
readmeQualityOk: true
url: "https://github.com/archmoj/grib2class"
language: "JavaScript"
languages: ["JavaScript"]
languagePcts: [99]
stars: 15
forks: 4
openIssues: 0
closedIssues: 3
watchers: 0
contributors: 2
recentReleases: 0
createdAt: "2019-07-12T10:22:13Z"
lastCommitAt: "2026-12-27T07:38:41Z"
status: "thriving"
tags: ["solo_builder", "legacy_hero"]
healthScore: 100
undervaluedScore: 72
maintainers: ["archmoj"]
openGraphImageUrl: "https://opengraph.githubassets.com/88951cd26779d17eed9e9b7a5b636700fa307f389e3a6778a10ad8ab47294c01/archmoj/grib2class"
---

# grib2class
grib2 reader for JavaScript and node.js - runs in Node.js and in the
browser. It's a direct port of
[`grib2_solarchvision`](https://github.com/archmoj/grib2_solarchvision)'s
own `GRIB2CLASS` GRIB2 decoder (Processing/Java) to plain JavaScript - see
`grib2class.js`'s own header comment.

**[Live demo](https://archmoj.github.io/grib2class/)** - decodes and
renders a real GRIB2 file entirely client-side, no server or build step;
pick from 20 bundled model domains or upload your own `.grib2` file. On
an ensemble domain (GEPS, REPS), hovering a point shows 9 representative
values alongside every raw member value - a port
(`computeNormals`, in [`postprocess.js`](https://github.com/archmoj/grib2class/blob/HEAD/postprocess.js)) of
[`solarchvision_bim`](https://github.com/archmoj/solarchvision_bim)'s own
`NORMAL()` (`normal.pde`), the same 9-statistic summary that platform
uses to pick a single representative day from a climate ensemble,
including three rank-weighted statistics of its own invention -
"Leaning Low", "Well-tempered", and "Leaning High" - alongside the usual
min/max/average and percentiles.
