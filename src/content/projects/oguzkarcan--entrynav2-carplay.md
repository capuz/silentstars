---
repo: "oguzkarcan/EntryNav2-CarPlay"
name: "EntryNav2-CarPlay"
description: "Apple CarPlay, over USB or wireless, for BMW and MINI iDrive on the EntryNav2 (EntryEvo) head unit"
readmeQualityOk: true
url: "https://github.com/oguzkarcan/EntryNav2-CarPlay"
language: "C++"
languages: ["C++"]
languagePcts: [95]
topics: ["apple-carplay", "bmw", "carplay", "entryevo", "entrynav2", "idrive"]
stars: 40
forks: 5
openIssues: 2
closedIssues: 3
watchers: 1
contributors: 1
recentReleases: 10
createdAt: "2026-11-13T21:58:02Z"
lastCommitAt: "2026-12-12T21:17:57Z"
lastReleaseAt: "2026-11-23T21:36:36Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "funded", "release_machine"]
healthScore: 81
undervaluedScore: 41
maintainers: ["oguzkarcan"]
openGraphImageUrl: "https://opengraph.githubassets.com/a532dbb1ddf026f51ca2ead24f075fa9e89653b064a42b06c6e602b497bcede0/oguzkarcan/EntryNav2-CarPlay"
fundingLinks: ["GITHUB:https://github.com/oguzkarcan", "BUY_ME_A_COFFEE:https://buymeacoffee.com/oguzkarcan"]
---

# EntryNav2 (EntryEvo) Apple CarPlay

**Apple CarPlay in BMW iDrive on the EntryNav2 (`HU_ENTRYNAV2`) head unit, over USB or wireless.**<br>
No MMI box, no extra screen, and runs cleanly alongside OEM BMW / MINI Bluetooth audio and [`EntryNav2-Android-Auto`](https://github.com/Jiraiya43/EntryNav2-Android-Auto).

[Quick start](#quick-start) · [Screenshots](#screenshots) · [Status](#status) · [Installation](#installation) · [Building](#building-from-source) · [Support](#support) · [Acknowledgements](#acknowledgements)

## Features

**🔌 USB & Wireless CarPlay**<br>
Wired USB CarPlay (iAP2 over USB + CDC-NCM TAP IPv6 + shared `/dev/i2c-0` MFi auth) is verified live with zero resets and zero CoreDumps. Wireless CarPlay (Bluetooth ALPS SPP + `wland` AP) is implemented and under vehicle testing.

**🎛️ Native BMW and MINI controls**<br>
F-series 5-key ZBE3 and G-series controller mapping (auto-detected without reading VIN), hard keys, touchscreen switch, and steering wheel voice button (short press starts Siri while keeping long-press vehicle voice).
