---
repo: "xob0t/driversf-forza"
name: "driversf-forza"
description: "Forza Motorsport 4 to Driver: San Francisco car conversion pipeline"
readmeQualityOk: true
url: "https://github.com/xob0t/driversf-forza"
language: "Python"
languages: ["Python"]
languagePcts: [79]
topics: ["aislop", "driver-san-francisco"]
stars: 62
forks: 1
openIssues: 86
closedIssues: 209
watchers: 3
contributors: 2
recentReleases: 10
createdAt: "2026-10-21T16:19:52Z"
lastCommitAt: "2026-12-17T10:24:11Z"
lastReleaseAt: "2026-11-05T00:50:48Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine", "under_pressure"]
healthScore: 93
undervaluedScore: 37
maintainers: ["xob0t"]
openGraphImageUrl: "https://opengraph.githubassets.com/220a59201d7d05fa000d953dce7794aa09097e80b77f06c829d4ca0702813c32/xob0t/driversf-forza"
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
- The Microsoft Visual C++ 2015-2022 Redistributable, **x86**
  (<https://aka.ms/vs/17/release/vc_redist.x86.exe>). The installer checks for it.
- About 22 GB of free disk space (the installer checks it before it starts). The
  first build takes one to a few hours, depending on the PC; it runs at low
  priority, so the PC stays usable.
