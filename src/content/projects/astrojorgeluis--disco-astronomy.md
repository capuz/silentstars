---
repo: "astrojorgeluis/disco-astronomy"
name: "disco-astronomy"
description: "DISCO: Deprojection Image Software for Circumstellar Objects. Deproject protoplanetary disks and measure their rings, size, flux and dust mass."
readmeQualityOk: true
url: "https://github.com/astrojorgeluis/disco-astronomy"
homepage: "https://astrojorgeluis.github.io/disco-astronomy/"
language: "JavaScript"
languages: ["JavaScript", "Python"]
languagePcts: [52, 36]
topics: ["alma", "astronomy", "protoplanetary-disks", "python"]
stars: 7
forks: 0
openIssues: 0
closedIssues: 0
watchers: 2
contributors: 1
recentReleases: 2
createdAt: "2026-01-15T00:17:39Z"
lastCommitAt: "2026-12-27T16:44:58Z"
lastReleaseAt: "2026-12-27T16:45:03Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 74
undervaluedScore: 40
maintainers: ["astrojorgeluis"]
openGraphImageUrl: "https://opengraph.githubassets.com/3162c0bb4876d3fd509e02124dff7a3017107ce5cd21598a3521a0ab6dcf36df/astrojorgeluis/disco-astronomy"
---

Most disks around young stars are tilted, so their round rings look like ellipses. DISCO takes a continuum image, measures the tilt, removes it, and measures the disk that appears.

## Two ways to use it

| | Interface | Command line |
|---|---|---|
| Start it with | `disco-start gui` | `disco-start image.fits --csv on` |
| Best for | Looking at one disk, checking it, making figures | Measuring many disks in the same way |
| Only here | Deprojected image, polar map, residuals, regions, contours, figures | Whole folders, one table for all, several bands at one common beam |

Both come with the same installation, share the same code and give the same numbers. [See what each one has](https://astrojorgeluis.github.io/disco-astronomy/docs/start/two-ways/).
