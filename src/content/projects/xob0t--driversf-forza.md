---
repo: "xob0t/driversf-forza"
name: "driversf-forza"
description: "Forza Series to Driver: San Francisco car conversion pipeline"
readmeQualityOk: true
url: "https://github.com/xob0t/driversf-forza"
language: "Python"
languages: ["Python", "C"]
languagePcts: [65, 21]
topics: ["aislop", "driver-san-francisco"]
stars: 68
forks: 1
openIssues: 43
closedIssues: 442
watchers: 3
contributors: 2
recentReleases: 10
createdAt: "2026-10-21T16:19:52Z"
lastCommitAt: "2026-12-29T17:21:44Z"
lastReleaseAt: "2026-11-05T00:50:48Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "release_machine", "under_pressure"]
healthScore: 98
undervaluedScore: 39
maintainers: ["xob0t"]
openGraphImageUrl: "https://opengraph.githubassets.com/40d6cb8594a9fb3f449582e004bc82ac472a27f371f00a8fe4fea54f973dbae6/xob0t/driversf-forza"
---

# driversf-forza

Adds the cars from your own Forza Horizon and Forza Motorsport 4 discs (Xbox 360)
to Driver: San Francisco on PC. The cars are built on your PC from your discs; this
project ships no game or Forza files.

## What you need

- Windows 10 or 11.
- Driver: San Francisco for PC, version 1.04, with its original game files.
- Your Forza disc images (`.iso`, any file names): Forza Horizon, and Forza
  Motorsport 4 discs 1 and 2, plus any downloaded FM4 car packs (Xbox 360 LIVE
  packages; [details](https://github.com/xob0t/driversf-forza/blob/HEAD/INSTALL.md#forza-motorsport-4-dlc-packages)). A car that
  is only on a disc you don't have is skipped. Forza Horizon 2 isn't used yet
  ([#162](https://github.com/xob0t/driversf-forza/issues/162)).
- For a fresh 721-car desktop build and install, allow about 34 GiB of free
  space across the build and game drives (~2.5 GiB installed with default
  lossless car compression; ~13 GiB with `--car-compression off`). The
  installer checks both drives before it starts. The first full build takes one
  to a few hours at low priority. Picking individual cars in the Web Builder
  only uses space for the cars you install.
