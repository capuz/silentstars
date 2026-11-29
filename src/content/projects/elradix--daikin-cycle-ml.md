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
stars: 21
forks: 3
openIssues: 9
closedIssues: 182
watchers: 1
contributors: 5
recentReleases: 10
createdAt: "2026-09-25T18:44:04Z"
lastCommitAt: "2026-11-29T12:21:15Z"
lastReleaseAt: "2026-09-28T17:22:37Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "funded", "release_machine"]
healthScore: 99
undervaluedScore: 51
maintainers: ["elRadix"]
openGraphImageUrl: "https://opengraph.githubassets.com/a494dc4733a7cf5247823309a0081687099a03140de401bc24acef466446d989/elRadix/daikin_cycle_ml"
fundingLinks: ["GITHUB:https://github.com/elRadix", "BUY_ME_A_COFFEE:https://buymeacoffee.com/elradix"]
discussionCount: 14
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
