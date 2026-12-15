---
repo: "openfirenet/open-firenet"
name: "open-firenet"
description: "Local bridge replacing the RIKA Firenet 2.0 dongle — REST API, no cloud."
readmeQualityOk: true
url: "https://github.com/openfirenet/open-firenet"
language: "C++"
languages: ["C++", "C", "HTML"]
languagePcts: [46, 28, 21]
topics: ["esp32", "firenet", "firmware", "home-assistant", "pellet-stove", "rika"]
stars: 49
forks: 10
openIssues: 2
closedIssues: 49
watchers: 4
contributors: 9
recentReleases: 8
createdAt: "2026-05-30T18:55:40Z"
lastCommitAt: "2026-12-15T23:35:03Z"
lastReleaseAt: "2026-10-02T16:13:00Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 98
undervaluedScore: 45
maintainers: ["openfirenet", "eisi484", "blegat"]
openGraphImageUrl: "https://opengraph.githubassets.com/c6fdad8c424893f3ad90954b9d685318cb6edc25753e6c28681106c959b58cf4/openfirenet/open-firenet"
discussionCount: 1
---

# Open Firenet

Local WiFi bridge for RIKA and ANIMO pellet stoves — replaces the proprietary Firenet 2.0 cloud dongle (sold as "Wi-Fire" by ANIMO) with an ESP32-S3 that exposes a local REST API and web interface.

No cloud account. No internet dependency. Works on your LAN.

> **Disclaimer** — This project is not affiliated with or endorsed by RIKA Innovative Ofentechnik GmbH. The protocol was reverse-engineered for interoperability purposes only. Use at your own risk. No warranty of any kind is provided.

---

## What it does

RIKA stoves use a USB CDC dongle (the "Firenet 2.0" stick) to connect to RIKA's cloud. This project replaces that dongle with an ESP32-S3 that:
