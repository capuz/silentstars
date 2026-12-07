---
repo: "Planckus/solar_ai"
name: "solar_ai"
description: "Solar_HA_AI_For_FoxESS"
readmeQualityOk: true
url: "https://github.com/Planckus/solar_ai"
language: "Python"
languages: ["Python"]
languagePcts: [92]
topics: ["hacs", "home-assistant", "homeassistant", "integration"]
stars: 11
forks: 2
openIssues: 0
closedIssues: 8
watchers: 3
contributors: 2
recentReleases: 0
createdAt: "2026-05-12T17:39:50Z"
lastCommitAt: "2026-12-07T12:33:59Z"
lastReleaseAt: "2026-05-15T06:07:32Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 98
undervaluedScore: 48
maintainers: ["Planckus"]
openGraphImageUrl: "https://opengraph.githubassets.com/d20b02109fad18212dd0377438b36c0d2324fa2a064e47c24dc385207726980b/Planckus/solar_ai"
---

# Solar AI

A Home Assistant integration that schedules a FoxESS battery against Nord Pool day-ahead prices, drives an EV charger — OCPP 1.6 or FoxESS Modbus TCP — from solar surplus, and learns from observed production and consumption. Every rule for when it buys, sells and holds back is a setting you can change from the dashboard; see [Customisable](#customisable).

## Supported inverters

Solar AI controls the battery through the [FoxESS Modbus](https://github.com/nathanmarlor/foxess_modbus) integration and needs write access to the inverter. The table is generated from [`supported_inverters.json`](https://github.com/Planckus/solar_ai/blob/HEAD/supported_inverters.json). Growatt support is planned for GEN4 hybrid models only; see the [Growatt support plan](https://github.com/Planckus/solar_ai/blob/HEAD/docs/GROWATT.md) for the scope and dependencies. To report a model, open an issue with the model, connection and firmware versions.
