---
repo: "pergolafabio/Hikvision-Addons"
name: "Hikvision-Addons"
description: "Home Assistant: Hikvision Doorbell"
readmeQualityOk: true
url: "https://github.com/pergolafabio/Hikvision-Addons"
language: "Python"
languages: ["Python"]
languagePcts: [100]
stars: 356
forks: 84
openIssues: 0
closedIssues: 351
watchers: 9
contributors: 12
recentReleases: 0
createdAt: "2022-02-07T15:44:50Z"
lastCommitAt: "2026-12-15T09:56:55Z"
lastReleaseAt: "2023-09-01T07:47:31Z"
status: "thriving"
tags: ["solo_builder", "funded"]
healthScore: 97
undervaluedScore: 39
maintainers: ["pergolafabio", "giflydimarik-gif", "PKort"]
openGraphImageUrl: "https://opengraph.githubassets.com/dd210f46911af2bc496505538588a75f6ebe0fbda86efd348a40fd71b6fb1bf3/pergolafabio/Hikvision-Addons"
fundingLinks: ["GITHUB:https://github.com/pergolafabio", "CUSTOM:https://paypal.me/pergolafabio"]
---

# Home Assistant Hikvision Video Intercom (Doorbells & Indoor Panels)

This repository provides both a **Home Assistant App (Add-on, MQTT-based)** and a **native Home Assistant Custom Component (no MQTT, with Two-Way Audio)** for **Hikvision Video Intercom systems** — supporting both **outdoor door stations (doorbells)** and **indoor panels (indoor stations)**, as well as compatible Hikvision access control terminals.

Both integrations are built on Hikvision's official **Device Network SDK (`HCNetSDK`)**, connecting directly to your outdoor door stations and indoor panels locally over SDK port `8000` (no cloud or Hik-Connect account required). Using the native SDK enables instant push events (doorbell rings, unlocks, motion, alarms), full outdoor & indoor panel control (relays, scenes, alarm zones, notices, audio broadcast), and ISAPI commands — even on firmware and models where standard HTTP ISAPI endpoints are limited or unavailable.
