---
repo: "bullitt186/ha-stiebel-control"
name: "ha-stiebel-control"
description: "An ESPhome / Home Assistant configuration to monitor & configure Stiebel Eltron Heating Pumps via a CAN Interface"
readmeQualityOk: true
url: "https://github.com/bullitt186/ha-stiebel-control"
language: "C++"
languages: ["C++", "C"]
languagePcts: [69, 26]
stars: 88
forks: 40
openIssues: 5
closedIssues: 79
watchers: 14
contributors: 11
recentReleases: 7
createdAt: "2023-08-15T07:52:39Z"
lastCommitAt: "2026-12-19T09:35:12Z"
lastReleaseAt: "2026-10-31T05:47:07Z"
status: "thriving"
tags: ["needs_contributors", "release_machine"]
healthScore: 98
undervaluedScore: 55
maintainers: ["bullitt186", "dependabot[bot]", "bastard-GIT"]
openGraphImageUrl: "https://opengraph.githubassets.com/bd568c367a213fe98046c3c29822664da3f29ed5ef534e07f4d1b2fa99910970/bullitt186/ha-stiebel-control"
---

# ha-stiebel-control

Requires ESPHome 2026.9.0 or newer. CI uses the ESPHome version pinned in [`requirements-ci.txt`](https://github.com/bullitt186/ha-stiebel-control/blob/HEAD/requirements-ci.txt).
OTA migration uses a password-compatible stepping-stone before encryption is required.
For installed devices, follow the [release-based migration instructions](https://github.com/bullitt186/ha-stiebel-control/blob/HEAD/docs/INSTALLATION.md#ota-encryption-migration)
before moving to an encryption-required release.

ESPHome firmware for monitoring and controlling Stiebel Eltron heat pumps via CAN bus.
Connects an ESP32 to the heat pump's internal Elster CAN bus and automatically publishes
3800+ signals to Home Assistant via MQTT discovery — no manual entity configuration needed.

Based on the Elster protocol by [Jürg Müller](http://juerg5524.ch/list_data.php) and
community work by [roberreiters](https://community.home-assistant.io/t/configured-my-esphome-with-mcp2515-can-bus-for-stiebel-eltron-heating-pump/366053).

---
