---
repo: "ktnbch/FHEM-SMA-Speedwire"
name: "FHEM-SMA-Speedwire"
description: "FHEM-Modules for the SMA Energy Meter and SMA Inverters"
readmeQualityOk: true
url: "https://github.com/ktnbch/FHEM-SMA-Speedwire"
homepage: "https://forum.fhem.de/index.php/topic,51569.0.html"
language: "Perl"
languages: ["Perl"]
languagePcts: [99]
topics: ["fhem", "fhem-sma-speedwire", "sma-em", "multicast", "sma-energy-meter"]
stars: 10
forks: 7
openIssues: 0
closedIssues: 4
watchers: 3
contributors: 4
recentReleases: 0
createdAt: "2016-03-28T08:46:25Z"
lastCommitAt: "2026-12-14T10:04:18Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "legacy_hero", "fork_magnet"]
healthScore: 100
undervaluedScore: 67
maintainers: ["ktnbch", "louperti"]
openGraphImageUrl: "https://opengraph.githubassets.com/5989d95d25a73bdffbffef455e672259f533eb3f457700c6145de9b7a4100258/ktnbch/FHEM-SMA-Speedwire"
---

# FHEM-SMA-Speedwire

Development repository of the FHEM module **77_SMAEM** for SMA energy meters that send their
measurements via the "SMA Speedwire" protocol (UDP multicast).

The module is part of the official FHEM distribution and is installed with every regular
FHEM `update`. This repository is where development, pull requests and tests happen; released
versions are committed to the [FHEM SVN](https://svn.fhem.de/trac/browser/trunk/fhem/FHEM/77_SMAEM.pm).

| Module | Status |
|---|---|
| `77_SMAEM.pm` | SMA Energy Meter / Sunny Home Manager 2.0 / SMA Energy Meter CT, maintained here |
| `76_SMAInverter.pm` | SMA inverters, **maintained by MadMax / DS_Starter directly in the FHEM SVN**, see below |
| `77_SMASTP.pm` | **deprecated**, use 76_SMAInverter instead |

## 77_SMAEM

### Supported devices

| Device | Telegram | Tested with |
|---|---|---|
| SMA Energy Meter (1st generation, EMETER-10) | 600 bytes | firmware 1.02.04.R |
| Sunny Home Manager 2.0, firmware < 2.03.4.R | 600 bytes | |
| Sunny Home Manager 2.0, firmware ≥ 2.03.4.R (adds grid frequency) | 608 bytes | firmware 2.20.04.R |
| SMA Energy Meter CT (EM-3CT63A-21) | 664 bytes | firmware 2.04.00.R (since 4.4.0) |
