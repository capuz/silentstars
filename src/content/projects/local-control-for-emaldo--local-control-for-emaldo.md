---
repo: "local-control-for-emaldo/local-control-for-emaldo"
name: "local-control-for-emaldo"
description: "Unofficial community firmware for the Emaldo Power Core: local driver/bridge, price-aware battery planning, EV charging, web UI — runs fully on the device. GPL-3.0-only. Not affiliated with Emaldo."
readmeQualityOk: true
url: "https://github.com/local-control-for-emaldo/local-control-for-emaldo"
homepage: "https://local-control-for-emaldo.github.io/local-control-for-emaldo/"
language: "Rust"
languages: ["Rust"]
languagePcts: [68]
stars: 8
forks: 5
openIssues: 1
closedIssues: 9
watchers: 2
contributors: 7
recentReleases: 10
createdAt: "2026-11-18T06:58:08Z"
lastCommitAt: "2026-12-20T14:51:54Z"
lastReleaseAt: "2026-12-06T21:28:41Z"
status: "newborn"
tags: ["hidden_gem", "release_machine", "fork_magnet"]
healthScore: 97
undervaluedScore: 70
maintainers: ["johanneswilm", "pylenius", "claesico"]
openGraphImageUrl: "https://opengraph.githubassets.com/96b62259960b1ae34a82e10c6cc2d2ebc5095231784498d8997390ff541e5323/local-control-for-emaldo/local-control-for-emaldo"
---

# Local control for Emaldo

**Unofficial community project — not endorsed by or affiliated with Emaldo.
Emaldo is a registered trademark of Dinsafer Innovation Co., Ltd.**

The Emaldo **Power Core** is a home battery (i.MX6 ULL IoT module, Debian 11,
vendor app v2.35.x, ~236 MiB RAM) whose IoT module normally depends on
Emaldo's cloud for everything: telemetry, schedules, price optimisation, OTA.
When the vendor cloud goes away (the company's bankruptcy is the working
assumption), a stock unit becomes an unmanaged battery.

This repository ("Local control for Emaldo") is a community effort to keep
Power Core batteries **fully local**. One Rust binary, `lce`
(`local-control-for-emaldo`), does the work in one of **two
roles** — it either keeps the vendor app and takes over its cloud, or it
replaces the vendor app on the buses (telemetry, cost-optimal planning, Home
Assistant, e-ink display and the **built-in EV charger**) — plus shared
reverse-engineering and test bench tooling. The roles differ in what they keep
and what they give up.
