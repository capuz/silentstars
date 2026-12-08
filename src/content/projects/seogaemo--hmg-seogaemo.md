---
repo: "seogaemo/hmg-seogaemo"
name: "hmg-seogaemo"
description: "HMG Gen5W head-unit app"
readmeQualityOk: true
url: "https://github.com/seogaemo/hmg-seogaemo"
language: "Python"
languages: ["Python", "Java", "Shell"]
languagePcts: [33, 31, 31]
stars: 13
forks: 2
openIssues: 12
closedIssues: 4
watchers: 1
contributors: 6
recentReleases: 10
createdAt: "2026-11-03T01:48:02Z"
lastCommitAt: "2026-12-08T06:22:05Z"
lastReleaseAt: "2026-11-03T16:05:02Z"
status: "newborn"
tags: ["hidden_gem", "release_machine"]
healthScore: 78
undervaluedScore: 46
maintainers: ["suk-6", "jade449", "PleBea"]
openGraphImageUrl: "https://opengraph.githubassets.com/cad17181b83d0214a513dc3c44d8016eb23103888ef3c22acff53593e10fa188/seogaemo/hmg-seogaemo"
---

# HMG-Seogaemo

HMG-Seogaemo is a Gen5W head-unit app and NEMESIS package with toggleable Wi-Fi client, wireless ADB, and wireless CarPlay and Android Auto modules. The app also supports OTA updates from GitHub Releases.

## Install

Download `hmg-seogaemo-<v>-nemesis-usb.zip` from [Releases](https://github.com/seogaemo/hmg-seogaemo/releases), unzip it to an empty FAT32 or exFAT USB stick, and install it through NEMESIS. Requires NEMESIS 1.16.4 or newer; 1.17.3 is recommended for LivePatch coexistence. Remove HMG-API and HMG Leafia Plus before installing.

## Build

```sh
make
make test
make package
```

To map another firmware, follow [Mapping a new Gen5W firmware](https://github.com/seogaemo/hmg-seogaemo/blob/HEAD/docs/mapping-new-firmware.md).

## Screenshots

### Home

### Settings — General

### Module management

### Wi-Fi client

### Wireless ADB

### Wireless CarPlay and Android Auto

### Logs

## License

HMG-Seogaemo is licensed under [GNU AGPL-3.0](https://github.com/seogaemo/hmg-seogaemo/blob/HEAD/LICENSE). See [NOTICE.md](https://github.com/seogaemo/hmg-seogaemo/blob/HEAD/NOTICE.md) for upstream credits.
