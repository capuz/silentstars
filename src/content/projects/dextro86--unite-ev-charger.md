---
repo: "Dextro86/unite_ev_charger"
name: "unite_ev_charger"
description: "Home Assistant integration for the Webasto Unite (Vestel EVC04) over local Modbus TCP — solar charging, load balancing, 1↔3 phase control, evcc support, web-UI restart."
readmeQualityOk: true
url: "https://github.com/Dextro86/unite_ev_charger"
language: "Python"
languages: ["Python"]
languagePcts: [100]
topics: ["electric-vehicle", "ev-charger", "evcc", "hacs", "home-assistant", "home-assistant-integration", "modbus", "vestel", "webasto"]
stars: 10
forks: 3
openIssues: 1
closedIssues: 5
watchers: 3
contributors: 2
recentReleases: 0
createdAt: "2026-07-09T23:36:14Z"
lastCommitAt: "2026-12-28T14:41:21Z"
lastReleaseAt: "2026-09-24T20:22:33Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 80
undervaluedScore: 28
maintainers: ["Dextro86"]
openGraphImageUrl: "https://opengraph.githubassets.com/dce7f9c7688a99ec872699c9433e67bae1e20818092ec087e01461580ae55ed2/Dextro86/unite_ev_charger"
---

# Unite EV Charger

A Home Assistant integration to monitor and control the **Webasto Unite**
(a rebadged Vestel EVC04) over local **Modbus TCP** — with solar-surplus charging,
fuse guarding, 1↔3 phase control, evcc support and an optional web-UI restart button.

> Built for stability: block reads, one persistent connection, and a
> heartbeat/failsafe watchdog — plus firmware-tolerant handling of optional
> registers, so old wallboxes stay online too.

**What it does:** local monitoring + charge control, solar/fuse guard, phase control,
evcc passthrough, and a web-UI reboot. When the integration leaves, it puts the
charger's registers back the way it found them.

**What it does not do:** cloud and OCPP; it talks only to the charger on your LAN,
and targets the Vestel EVC04 family (Webasto Unite).

Available in **English and Dutch** — Home Assistant picks the user's language.
