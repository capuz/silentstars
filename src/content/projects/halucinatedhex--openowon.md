---
repo: "halucinatedhex/OpenOWON"
name: "OpenOWON"
description: "Open replacement firmware for the OWON XDM1241 and XDM1041 bench multimeters"
readmeQualityOk: true
url: "https://github.com/halucinatedhex/OpenOWON"
language: "C"
languages: ["C"]
languagePcts: [70]
topics: ["esp32", "firmware", "gd32", "multimeter", "owon", "test-equipment", "xdm1041", "xdm1241"]
stars: 16
forks: 3
openIssues: 7
closedIssues: 4
watchers: 2
contributors: 2
recentReleases: 8
createdAt: "2026-11-17T13:12:09Z"
lastCommitAt: "2026-12-16T02:09:57Z"
lastReleaseAt: "2026-12-16T00:44:45Z"
status: "newborn"
tags: ["solo_builder", "needs_contributors", "hidden_gem", "release_machine"]
healthScore: 86
undervaluedScore: 41
maintainers: ["halucinatedhex"]
openGraphImageUrl: "https://opengraph.githubassets.com/f81a2aa5abd2187a4e6b6c86085f8a2caa9bfea64b2a3c742e6b489f0be5c70b/halucinatedhex/OpenOWON"
---

# OpenOWON

Open-source replacement firmware for the OWON XDM1241 and XDM1041 bench
multimeters. It does everything the stock firmware does, faster, and adds
live graphs, a large data log, power measurement and more.

It installs over USB with a desktop app, without opening the case, and you
can go back to OWON's firmware at any time. Your meter's factory
calibration is used as is and never modified.

## Features

- **Fast autoranging:** goes straight to the right range, typically in
  under a second (stock takes several).
- **Up to 16 readings a second** (stock: 1–3), or as calm as one
  averaged reading every two seconds (SPEED VLO and ULO), and a continuity
  beeper that reacts within tens of milliseconds.
- **Graphs and statistics:** a live trend graph and histogram, full screen
  or under the reading; min, max, average and standard deviation.
- **Data logging:** 10,668 readings (stock: 1,000), from every 15 ms to
  every 5 minutes, kept through power cuts, browsable on screen and
  downloadable over USB.
