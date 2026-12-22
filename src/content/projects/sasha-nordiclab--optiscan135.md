---
repo: "sasha-nordiclab/optiscan135"
name: "optiscan135"
description: "Open-source driver for the Plustek OpticFilm 135 film scanner (USB 07b3:1422) on macOS: Python + pyusb, protocol notes from reverse engineering"
readmeQualityOk: true
url: "https://github.com/sasha-nordiclab/optiscan135"
language: "Python"
languages: ["Python"]
languagePcts: [84]
topics: ["film-photography", "film-scanner", "macos", "opticfilm", "plustek", "pyusb", "reverse-engineering", "scanner-driver", "usb", "genesys-logic"]
stars: 21
forks: 3
openIssues: 10
closedIssues: 4
watchers: 0
contributors: 3
recentReleases: 10
createdAt: "2026-12-07T11:02:01Z"
lastCommitAt: "2026-12-22T08:56:20Z"
lastReleaseAt: "2026-12-18T09:01:52Z"
status: "newborn"
tags: ["hidden_gem", "funded", "release_machine"]
healthScore: 86
undervaluedScore: 43
maintainers: ["sasha-nordiclab", "banenaa"]
openGraphImageUrl: "https://opengraph.githubassets.com/f69c75410d36180b6cc905eda13cb9e23785d9f1af1d8737b0f05058eb21e5d4/sasha-nordiclab/optiscan135"
fundingLinks: ["KO_FI:https://ko-fi.com/nordiclab"]
---

# NordicLab OptiScan 135

An open-source driver and scanning program for the **Plustek OpticFilm 135** film scanner on macOS.
It replaces Plustek's QuickScan Plus: it talks to the scanner itself, scans smarter than the stock
software does, and takes a strip of film from the holder to finished pictures in one window.

> **Community funded.** OptiScan is free and open source. It is made by NordicLab and paid for by the
> people who use it: there is no company behind it and nothing is sold. If it is useful to you,
> [support it on Ko-fi](https://ko-fi.com/nordiclab). That is what pays for the film, the lab scans it is
> compared with and the time.

## Install

With [Homebrew](https://brew.sh):

```bash
brew install --cask sasha-nordiclab/optiscan/optiscan-135
```

Or download `OptiScan-135-…-arm64.dmg` from the
[latest release](https://github.com/sasha-nordiclab/optiscan135/releases/latest), open it and drag
**OptiScan 135** onto Applications. The application is not signed with an Apple Developer ID, so a copy
downloaded by hand has to be let through once:

```bash
xattr -dr com.apple.quarantine "/Applications/OptiScan 135.app"
```
