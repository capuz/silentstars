---
repo: "elRadix/daikin_cycle_ml"
name: "daikin_cycle_ml"
description: "Home Assistant custom integration that detects, classifies and self-learns Daikin heat pump cycling behaviour. Local ML, no cloud."
readmeQualityOk: true
url: "https://github.com/elRadix/daikin_cycle_ml"
language: "Python"
languages: ["Python"]
languagePcts: [90]
topics: ["custom-component", "daikin", "hacs", "heat-pump", "home-assistant", "integration", "machine-learning", "pendelen", "cycles", "altherma"]
stars: 27
forks: 3
openIssues: 31
closedIssues: 294
watchers: 0
contributors: 5
recentReleases: 10
createdAt: "2026-09-25T18:44:04Z"
lastCommitAt: "2026-12-14T08:52:19Z"
lastReleaseAt: "2026-09-28T17:22:37Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "funded", "release_machine"]
healthScore: 97
undervaluedScore: 48
maintainers: ["elRadix", "Edsol"]
openGraphImageUrl: "https://opengraph.githubassets.com/43f4445fbf16aafe5a8b929e3b7334416d89fa5cfbb089a128ca7b41008c55bc/elRadix/daikin_cycle_ml"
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
