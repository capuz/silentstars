---
repo: "patman15/aiobmsble"
name: "aiobmsble"
description: "Asynchronous library to query battery management systems (BMS) via Bluetooth LE"
readmeQualityOk: true
url: "https://github.com/patman15/aiobmsble"
language: "Python"
languages: ["Python"]
languagePcts: [100]
stars: 34
forks: 47
openIssues: 3
closedIssues: 69
watchers: 3
contributors: 22
recentReleases: 0
createdAt: "2025-04-17T10:22:21Z"
lastCommitAt: "2026-12-17T11:27:25Z"
lastReleaseAt: "2025-10-10T05:40:07Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "funded", "fork_magnet"]
healthScore: 96
undervaluedScore: 68
maintainers: ["patman15", "cgoudie", "cdsgarcia"]
openGraphImageUrl: "https://opengraph.githubassets.com/a841845f847b691a21a6e9325a5ce607b8d17505805c5b92ce1e655f4d1b4414/patman15/aiobmsble"
fundingLinks: ["BUY_ME_A_COFFEE:https://buymeacoffee.com/patman15"]
---

# Aiobmsble
Requires Python 3.12+ and uses [asyncio](https://docs.python.org/3/library/asyncio.html) and [Bleak](https://pypi.org/project/bleak/)

## Asynchronous Library to Query Battery Management Systems via Bluetooth LE
This library is intended to query data from battery management systems that use Bluetooth LE. Stand-alone usage is possible in any Python environment (with necessary dependencies installed). It is developed to support [BMS_BLE-HA integration](https://github.com/patman15/BMS_BLE-HA/) that was written to make BMS data available to Home Assistant, but can be hopefully useful for other use-cases as well.

* [Features](#features)
* [Usage](#usage)
* [Installation](#installation)
* [Troubleshooting](#troubleshooting)
* [Thanks to](#thanks-to)
* [References](#references)

## Features
- Support for autodetecting compatible BLE BMSs
- 50+ different protocol variants
- Automatic detection of compatible BLE write mode
- Asynchronous operation using [asyncio](https://docs.python.org/3/library/asyncio.html)
- Any number of batteries in parallel
- 100% test coverage plus fuzz tests for BLE data
