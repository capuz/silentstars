---
repo: "anderain/Plotter-Z"
name: "Plotter-Z"
description: "A 3D function graph plotting tool designed for early handheld devices such as Windows CE 1.0 - 2.1, Palm OS 3, and CASIO fx-9860 series calculators."
readmeQualityOk: true
url: "https://github.com/anderain/Plotter-Z"
language: "C"
languages: ["C"]
languagePcts: [84]
stars: 19
forks: 2
openIssues: 1
closedIssues: 0
watchers: 1
contributors: 1
recentReleases: 0
createdAt: "2026-05-21T11:09:18Z"
lastCommitAt: "2026-11-30T14:15:21Z"
lastReleaseAt: "2026-06-05T13:01:36Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 54
undervaluedScore: 6
maintainers: ["anderain"]
openGraphImageUrl: "https://opengraph.githubassets.com/8746133399747e8cfae665ec1ea61636fd37be4e83f72908df3f3b04d1af7013/anderain/Plotter-Z"
---

# Plotter-Z
A 3D function graph plotting tool designed for early handheld devices such as Windows CE 1.0 - 2.1, Palm OS 3, and CASIO fx-9860 series calculators.

This project is still in progress. Feedback and issues are welcome.

## Installation
### On Windows CE
Copy the `.exe` matching your CPU architecture to the device via Active Sync or external storage (CF, SD card) and run it.

> **Note:** For newer ARM-based devices (Windows CE 5.0, Windows Mobile), use `PlotterZ_hpc211_armdbg.exe`.

### On Palm OS
Install the `.prc` file via HotSync and run it.

> **Note:** MathLib is required. Download and install it from [palmdb.net/app/mathlib](https://palmdb.net/app/mathlib) before running Plotter-Z.

### On CASIO fx-9860G Series
Connect the calculator to your PC via USB and use **FA-124** to transfer the `.g1a` file, or copy it directly through Windows Explorer, or via an SD card to the calculator's storage.

## Supported Functions
Functions are called as `name(arg1, arg2, ...)`. Functions with multiple argument forms, such as `log(x)` and `log(m,n)`, are listed as separate rows.
The following mathematical functions can be used in expressions:
