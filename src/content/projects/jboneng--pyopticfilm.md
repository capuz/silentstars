---
repo: "jboneng/pyopticfilm"
name: "pyopticfilm"
description: "PyUSB driver for Plustek OpticFilm scanners (Genesys ASIC)."
readmeQualityOk: true
url: "https://github.com/jboneng/pyopticfilm"
language: "Python"
languages: ["Python"]
languagePcts: [100]
topics: ["film-scanner", "genesys", "gpl3", "gplv3", "libusb", "negative-scanning", "photography", "plustek", "python", "pyusb"]
stars: 22
forks: 9
openIssues: 3
closedIssues: 28
watchers: 0
contributors: 9
recentReleases: 1
createdAt: "2026-08-12T06:45:56Z"
lastCommitAt: "2026-12-17T10:20:51Z"
lastReleaseAt: "2026-09-25T19:21:31Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 97
undervaluedScore: 50
maintainers: ["jboneng", "beegus", "TobbyTravel"]
openGraphImageUrl: "https://opengraph.githubassets.com/e1a1bb0fc32ff86d4a520713ecde1c05bce7c6409b0542c1c6b88b3b83b362a9/jboneng/pyopticfilm"
discussionCount: 4
---

# pyopticfilm

Python driver for Plustek OpticFilm USB film scanners, built on [PyUSB](https://github.com/pyusb/pyusb) and reverse-engineered from USB captures and the SANE `genesys` backend.

The library talks directly to the scanner's Genesys ASIC (GL842, GL843, GL845, or GL128) over USB. No vendor driver is needed once the device is bound for libusb access.

## Supported hardware

Support is one of:

- **Hardware tested**: live scan and park on physical hardware
- **Protocol validated**: USB/register traces match a golden setup without hardware; motors stay locked
- **Experimental**: tables and session code exist; scan, home, park and calibrate stay locked
