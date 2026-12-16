---
repo: "bontiv/vtherm_quirks"
name: "vtherm_quirks"
description: "Quirks for Versatile Thermostat"
readmeQualityOk: true
url: "https://github.com/bontiv/vtherm_quirks"
language: "Python"
languages: ["Python"]
languagePcts: [100]
topics: ["home-assistant", "versatile-thermostat"]
stars: 8
forks: 0
openIssues: 4
closedIssues: 9
watchers: 2
contributors: 3
recentReleases: 10
createdAt: "2026-11-05T12:11:41Z"
lastCommitAt: "2026-12-16T14:42:08Z"
lastReleaseAt: "2026-12-11T16:15:46Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 90
undervaluedScore: 53
maintainers: ["bontiv", "github-actions[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/9c03919a51cefd3fb6838d58837557e79fe10029dcc5da934ca72441a9628054/bontiv/vtherm_quirks"
---

> **Caution**
>
> This plugin require Versatile Thermostat 10.6.5.beta2 or above

# Versatile Thermostat Quirks

*Lire en français : [README.fr.md](https://github.com/bontiv/vtherm_quirks/blob/HEAD/README.fr.md) · Auf Deutsch lesen: [README.de.md](https://github.com/bontiv/vtherm_quirks/blob/HEAD/README.de.md)*

Some devices do not behave the way a generic thermostat expects. A valve that ignores a new opening while it is idle, a TRV that goes to a fixed position when it is switched off, a setpoint that must be sent again after a mode change. These are **quirks**.

This integration is a collection of quirks for [Versatile Thermostat](https://github.com/jmcollin78/versatile_thermostat) (VTherm). VTherm stays generic. Each particular device has its own quirk here, plugged into VTherm through the underlying hooks of [`vtherm_api`](https://github.com/jmcollin78/vtherm_api).

## How it works

VTherm calls optional hooks around the commands it sends to its underlying entities, and when it computes its regulated temperature:
