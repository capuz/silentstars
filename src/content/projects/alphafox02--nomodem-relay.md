---
repo: "alphafox02/nomodem-relay"
name: "nomodem-relay"
description: "Ethernet-to-LTE sensor relay for the ESP32-S31, built on NoModem"
readmeQualityOk: true
url: "https://github.com/alphafox02/nomodem-relay"
language: "C"
languages: ["C", "CMake"]
languagePcts: [78, 22]
stars: 37
forks: 2
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 0
createdAt: "2026-12-20T21:49:38Z"
lastCommitAt: "2026-12-26T20:00:00Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem"]
healthScore: 80
undervaluedScore: 20
maintainers: ["alphafox02"]
openGraphImageUrl: "https://opengraph.githubassets.com/0f2d5bd9fcb043437ecd3eca014158ecbd880e886d2d059ec1f3a55a10a44ee0/alphafox02/nomodem-relay"
---

# ESP32-S31 Ethernet sensor relay

Choose one firmware image for the ESP32-S31 Function CoreBoard. Both use
the wired UDP service at `192.168.77.1:5000` by default and accept messages
up to 52 bytes. Changing modes requires flashing the other image.

| Image | Project | Operation |
| --- | --- | --- |
| LTE | Repository root | Configurable server, queued delivery and reconnect |
| Experimental UMTS | [umts/](https://github.com/alphafox02/nomodem-relay/blob/HEAD/umts/README.md) | Up to eight requests per lab session. USB control by default or an Ethernet trigger with optional rearming after release |

Use `git submodule update --init` after switching revisions. Both images
build against the pinned [NoModem S31 fork](https://github.com/alphafox02/NoModem/tree/esp32s31).
Keep radio testing on an isolated, attenuated lab setup.
