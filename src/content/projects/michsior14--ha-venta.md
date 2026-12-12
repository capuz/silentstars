---
repo: "Michsior14/ha-venta"
name: "ha-venta"
description: "Home assistant integration for Venta devices"
readmeQualityOk: true
url: "https://github.com/Michsior14/ha-venta"
language: "Python"
languages: ["Python"]
languagePcts: [100]
topics: ["venta"]
stars: 27
forks: 4
openIssues: 2
closedIssues: 28
watchers: 2
contributors: 6
recentReleases: 0
createdAt: "2023-09-14T21:02:49Z"
lastCommitAt: "2026-12-12T21:28:22Z"
lastReleaseAt: "2024-02-25T00:45:32Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 99
undervaluedScore: 39
maintainers: ["Michsior14", "github-actions[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/2fb3ea01d25bb4d244046fbcad32c28eca27838bfdd4472cab33d262cf16deea/Michsior14/ha-venta"
discussionCount: 4
---

# ha-venta: Venta Integration for Home Assistant

This is a custom integration for [Home Assistant](https://www.home-assistant.io/) allowing control over Venta air treatment devices equipped with a Wi-Fi module. It supports devices communicating via Venta protocols v0, v2, and v3.

---

**❗ IMPORTANT: Venta Device Compatibility Notice (Updated April 2025)**

Please be aware that many Venta devices, **especially those manufactured since late 2024** (including potentially older models), are now exclusively using Tuya-based infrastructure.

**These Tuya-based devices are NOT compatible with this `ha-venta` integration.**

It is highly likely that future Venta devices and firmware revisions will continue this trend.

**How to check?** If your device setup relies solely on the "Tuya Smart" / "Smart Life" app and does not involve the older "Venta Control" app or direct local network discovery identifiable by this integration, it's likely Tuya-based.
