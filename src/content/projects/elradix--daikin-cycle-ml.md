---
repo: "elRadix/daikin_cycle_ml"
name: "daikin_cycle_ml"
description: "Home Assistant custom integration that detects, classifies and self-learns Daikin heat pump cycling behaviour. Local ML, no cloud."
readmeQualityOk: true
url: "https://github.com/elRadix/daikin_cycle_ml"
language: "Python"
languages: ["Python"]
languagePcts: [89]
topics: ["custom-component", "daikin", "hacs", "heat-pump", "home-assistant", "integration", "machine-learning", "pendelen", "cycles", "altherma"]
stars: 31
forks: 4
openIssues: 55
closedIssues: 478
watchers: 0
contributors: 6
recentReleases: 10
createdAt: "2026-09-25T18:44:04Z"
lastCommitAt: "2026-12-20T08:39:48Z"
lastReleaseAt: "2026-09-28T17:22:37Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "funded", "release_machine"]
healthScore: 97
undervaluedScore: 47
maintainers: ["elRadix", "Edsol", "benni44"]
openGraphImageUrl: "https://opengraph.githubassets.com/01ddb01f328a7f11dc293bd4798912aed2af73fde3aae36996e0be6a6c839b88/elRadix/daikin_cycle_ml"
fundingLinks: ["GITHUB:https://github.com/elRadix", "BUY_ME_A_COFFEE:https://buymeacoffee.com/elradix"]
discussionCount: 16
---

# Daikin Cycle ML

Home Assistant integration that turns your ESPAltherma sensor or P1/P2 MQTT bridge into a **complete heat pump intelligence platform** — cycle detection, per-mode COP, seasonal SPF, weather-normalized degradation, runtime + energy accounting, installer-grade curve advice, and 19 ML-powered alerts.

> **Data source**, one of:
> - [ESPAltherma](https://github.com/raomin/ESPAltherma) by [@raomin](https://github.com/raomin): reads the Daikin Altherma X10A port with an ESP32;
> - the [P1/P2 MQTT bridge](https://github.com/Arnold-n/P1P2MQTT) by [Arnold Niessen](https://github.com/Arnold-n): reads the Daikin P1/P2 room-thermostat bus. No ESPAltherma needed. See [Data sources](#data-sources).

**Local-only. No cloud. No accounts.** Everything runs inside your Home Assistant box.

**Setup guide:**

---

## Contents

- [Native cards](#native-cards)
- [Blueprints](#blueprints)
- [What it does](#what-it-does)
- [Data sources](#data-sources)
- [Installation](#installation)
- [Setup](#setup)
- [Supported heat pumps](#supported-heat-pumps)
- [Documentation](#documentation)
- [Quality](#quality)
- [Support](#support)
- [Contributing](#contributing)
- [License](#license)

---
