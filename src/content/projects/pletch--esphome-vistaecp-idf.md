---
repo: "pletch/esphome-vistaECP-idf"
name: "esphome-vistaECP-idf"
description: "ESPHome ESP-IDF native external component to interface a Honeywell Resideo Vista series alarm system to Home Assistant via the ECP interface and espressif ESP32 series modules.  Addition of CC1101 module enables capability emulate 5881ENH wireless receiver with both physical wireless sensor and virtual RF sensor support."
readmeQualityOk: true
url: "https://github.com/pletch/esphome-vistaECP-idf"
language: "C++"
languages: ["C++"]
languagePcts: [78]
topics: ["alarm-system", "esphome-external-component", "honeywell-vista"]
stars: 14
forks: 2
openIssues: 0
closedIssues: 3
watchers: 1
contributors: 4
recentReleases: 0
createdAt: "2025-02-02T14:50:06Z"
lastCommitAt: "2026-12-29T15:40:04Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 95
undervaluedScore: 70
maintainers: ["pletch", "lodged78", "zzhang1"]
openGraphImageUrl: "https://opengraph.githubassets.com/0aed7b382d0e161324a2873fb6801ddba5fb3215b96b171c23cd5b75f541d02e/pletch/esphome-vistaECP-idf"
discussionCount: 1
---

# Honeywell / Resideo Vista Alarm Panel — ESPHome IDF External Component

An [ESPHome](https://esphome.io) external component that interfaces directly with a Honeywell / Resideo / Ademco Vista alarm panel via the ECP keypad bus, enabling full monitoring and control through Home Assistant.

## Supported Panels

| Panel | Protocol |
|---|---|
| Vista 15P / 20P / Ademco 4140XMPT2 | Standard (default) |
| Vista 15SE / 20SE | Legacy (`legacy_protocol: true`) |

> Other Vista-series panels that use the ECP keypad bus may work but have not been tested.
