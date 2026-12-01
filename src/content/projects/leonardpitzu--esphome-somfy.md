---
repo: "leonardpitzu/esphome_somfy"
name: "esphome_somfy"
description: "Somfy RTS cover control for esphome"
readmeQualityOk: true
url: "https://github.com/leonardpitzu/esphome_somfy"
language: "C++"
languages: ["C++", "Python"]
languagePcts: [78, 21]
topics: ["esphome", "esphome-component"]
stars: 12
forks: 10
openIssues: 0
closedIssues: 0
watchers: 2
contributors: 3
recentReleases: 0
createdAt: "2026-02-10T15:01:34Z"
lastCommitAt: "2026-12-01T09:07:44Z"
status: "thriving"
tags: ["hidden_gem", "fork_magnet"]
healthScore: 78
undervaluedScore: 41
maintainers: ["leonardpitzu", "Jordi-14", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/68b03131f347436b1219cd00e7f6b87682b5edfd82a778057896bd6c90ba46fb/leonardpitzu/esphome_somfy"
---

# ESPSomfy

This repository provides an **external ESPHome component** to control Somfy motorised covers (and future device types). It uses a **hub architecture** where radio hardware is configured once in a `somfy:` hub block, and individual devices reference it via `somfy_id`. This makes it easy to add multiple covers sharing a single radio, and to extend with new platforms (switches, lights, etc.) in the future.

Two protocols are supported:

| Type | Protocol | Frequency | Modulation | Use case |
|------|----------|-----------|------------|----------|
| `rts` | Somfy RTS | 433.42 MHz | OOK (Manchester) | Standard Somfy remotes/motors |
| `iohc` 1W | io-homecontrol 1W | 868.95 MHz | 2-FSK, 38.4 kbaud | Newer Somfy motors (one-way control) |
| `iohc` 2W | io-homecontrol 2W | 868.25/868.95/869.85 MHz | 2-FSK, 38.4 kbaud | Bidirectional with status feedback |

## Architecture

```
somfy:              ← Hub (owns radio hardware)
  type: rts/iohc

cover:              ← Device (references hub)
  platform: somfy
  somfy_id: <hub>
```
